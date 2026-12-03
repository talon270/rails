/* ============================================================================
   RAILS · QUIZ
   ----------------------------------------------------------------------------
   Slice 7. Self-check cards drawn from Rails.data.signs, and since
   PLAN-round2.md B5 from Rails.data.drill (the reference drawings), weighted
   toward the ones you got wrong.

     · CARDS     a sign card: a drawing (or the name, when the entry has none)
                 and four candidate actions, one the entry's own `action`.
                 A drawing card: a reference drawing, lettered or not, a
                 question and its choices; its reveal shows the drawing whole
     · WEIGHTS   unseen cards and cards with a wrong-answer history come up
                 more often; a card you always get right settles at weight 1
     · STORAGE   Rails.state().quiz[id] = { right, wrong }, inside rails.v1.
                 Ids the catalogue no longer has are kept, never dropped
     · FILE      export, import and reset; import and reset both replace the
                 whole record, so both are undone from the same inline toast

   Public namespace: window.Rails.quiz
   ========================================================================== */
(function () {
  "use strict";

  var CHOICES = 4;              // one right answer and three distractors
  // A wrong answer is worth up to four extra draws over a card you always get
  // right: enough that a weak card returns within a session, not so much that
  // one slip makes it the only card you see.
  var WRONG_BOOST = 4;
  // A card you have never seen sits between "always right" (1) and "always
  // wrong" (5), so a fresh deck is explored before it is drilled.
  var UNSEEN_WEIGHT = 2;
  var FILE_KIND = "rails.quiz";

  function count(n) {
    return typeof n === "number" && isFinite(n) && n >= 0 && Math.floor(n) === n;
  }

  function record(id) {
    var q = Rails.state().quiz;
    var r = q[id];
    return r && count(r.right) && count(r.wrong) ? r : { right: 0, wrong: 0 };
  }

  function weight(id) {
    var r = record(id), n = r.right + r.wrong;
    return n === 0 ? UNSEEN_WEIGHT : 1 + WRONG_BOOST * r.wrong / n;
  }

  // Weighted draw. `skip` is the card just shown, so the same card never
  // appears twice running.
  // One deck: every catalogue sign, then every drawing card.
  function deck() { return (Rails.data.signs || []).concat(Rails.data.drill || []); }
  function byId(id) { return deck().filter(function (c) { return c.id === id; })[0]; }

  function draw(skip) {
    var pool = deck().filter(function (s) { return s.id !== skip; });
    var total = pool.reduce(function (t, s) { return t + weight(s.id); }, 0);
    var x = Math.random() * total;
    for (var i = 0; i < pool.length; i++) {
      x -= weight(pool[i].id);
      if (x < 0) return pool[i];
    }
    return pool[pool.length - 1];
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Distractors come from the same category first, since those are the ones
  // that actually get confused, and never repeat the right answer's wording.
  /* ---- drawing cards ---------------------------------------------------- */
  function figRow(card) { return Rails.data.figures[card.fig].params.rows[card.row || 0]; }
  // The letters a lettered drawing prints, in order along the track.
  function lettersOf(card) {
    var row = figRow(card), out = [];
    row.items.forEach(function (it) {
      var l = it.text && Rails.draw.letterOf(row, it.text, card.letterSkip);
      if (l && out.indexOf(l) < 0) out.push(l);
    });
    return out.sort();
  }
  function answerOf(card) {
    if (!card.fig) return card.action;
    return card.show === "letters" && card.target ? Rails.draw.letterOf(figRow(card), card.target, card.letterSkip) : card.answer;
  }
  // The drawing as the page draws it, with its kind read from the page's own figure.
  function figSpec(card, asked, width) {
    var f = Rails.data.figures[card.fig];
    var host = document.querySelector("figure[data-draw*='\"fig\":\"" + card.fig + "\"']");
    var spec = Object.assign({}, f.params, { kind: host ? JSON.parse(host.getAttribute("data-draw")).kind : "strip", narrow: width - 32 < 840 });
    if (card.row !== undefined) spec.rows = [f.params.rows[card.row]];
    if (asked && card.show === "letters") { spec.letters = true; spec.letterSkip = card.letterSkip; if (card.unlit) spec.unlit = true; }
    return spec;
  }

  function options(card) {
    if (card.fig) {
      var right = answerOf(card);
      var others = card.show === "letters" && card.target
        ? shuffle(lettersOf(card).filter(function (l) { return l !== right; })).slice(0, CHOICES - 1)
        : card.others.slice(0, CHOICES - 1);
      return shuffle([right].concat(others));
    }
    var seen = {}; seen[card.action] = true;
    var others = shuffle(Rails.data.signs.filter(function (s) { return s.id !== card.id; }));
    others.sort(function (a, b) { return (b.category === card.category) - (a.category === card.category); });
    var picked = [card.action];
    others.forEach(function (s) {
      if (picked.length < CHOICES && !seen[s.action]) { seen[s.action] = true; picked.push(s.action); }
    });
    return shuffle(picked);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function totals() {
    var seen = 0, right = 0, wrong = 0;
    deck().forEach(function (s) {
      var r = record(s.id);
      if (r.right + r.wrong) seen++;
      right += r.right; wrong += r.wrong;
    });
    return { seen: seen, right: right, wrong: wrong };
  }

  // The whole file is checked before anything is touched: a half-valid import
  // that overwrote your record would be the worst outcome here.
  function parseImport(text) {
    var o;
    try { o = JSON.parse(text); } catch (e) { return { error: "That file is not valid JSON." }; }
    if (!o || o.kind !== FILE_KIND || typeof o.quiz !== "object" || !o.quiz) return { error: "That file is not a Rails quiz export." };
    if (o.version !== Rails.SCHEMA_VERSION) return { error: "That export is from schema version " + o.version + "; this page reads version " + Rails.SCHEMA_VERSION + "." };
    var out = {};
    for (var id in o.quiz) {
      var r = o.quiz[id];
      if (!r || !count(r.right) || !count(r.wrong)) return { error: "Card " + id + " has a count that is not a whole number of 0 or more." };
      out[id] = { right: r.right, wrong: r.wrong };
    }
    return { quiz: out };
  }

  Rails.module("quiz", function (root) {
    var signs = Rails.data.signs || [];
    root.textContent = "";
    if (!signs.length) { root.append(el("p", "todo", "The quiz has no cards: data/signs.js did not load.")); return; }

    var stats = el("p", "count");
    stats.setAttribute("aria-live", "polite");
    var stage = el("div", "card");
    stage.setAttribute("data-quiz-card", "");
    stage.style.padding = "16px";
    var toast = el("div");
    toast.setAttribute("role", "status");
    var tools = el("div", "chips");
    var current = null;

    function showStats() {
      var t = totals(), n = t.right + t.wrong;
      stats.textContent = n
        ? "Accuracy " + Math.round(100 * t.right / n) + "% over " + n + (n === 1 ? " answer" : " answers") +
          " (" + t.right + " right, " + t.wrong + " wrong), across " + t.seen + " of " + deck().length + " cards."
        : "No answers yet. " + deck().length + " cards, none seen.";
    }

    function say(text, undo) {
      toast.textContent = "";
      if (!text) return;
      var n = el("div", "notice");
      n.append(el("p", "", text));
      if (undo) {
        var u = el("button", "btn small", "Undo");
        u.type = "button";
        u.addEventListener("click", function () { undo(); toast.textContent = ""; });
        n.append(u);
      }
      var d = el("button", "btn small", "Dismiss");
      d.type = "button";
      d.addEventListener("click", function () { toast.textContent = ""; });
      n.append(d);
      toast.append(n);
    }

    // Undo adds the snapshot to whatever was answered since, rather than
    // overwriting it, so answering after a reset and then undoing loses nothing.
    function restore(snapshot) {
      var q = Rails.state().quiz;
      Object.keys(snapshot).forEach(function (id) {
        var now = q[id] && count(q[id].right) && count(q[id].wrong) ? q[id] : { right: 0, wrong: 0 };
        q[id] = { right: snapshot[id].right + now.right, wrong: snapshot[id].wrong + now.wrong };
      });
      Rails.save();
      showStats();
    }

    function replaceAll(next, message) {
      var st = Rails.state();
      var before = st.quiz;
      st.quiz = next;
      Rails.save();
      showStats();
      say(message, function () { restore(before); });
    }

    function answer(card, picked, buttons) {
      var ok = picked.textContent === answerOf(card);
      var q = Rails.state().quiz;
      var r = record(card.id);
      q[card.id] = { right: r.right + (ok ? 1 : 0), wrong: r.wrong + (ok ? 0 : 1) };
      Rails.save();
      showStats();

      buttons.forEach(function (b) {
        b.disabled = true;
        if (b.textContent === answerOf(card)) b.setAttribute("data-correct", "true");
        else if (b === picked) b.setAttribute("data-wrong", "true");
      });
      var res = el("div", "reveal");
      res.append(el("p", "", ok ? "Right." : "Wrong. The answer is the one marked below."));
      var dl = el("dl", "fields");
      var pairs = card.fig
        ? [["Question", card.q], ["Answer", answerOf(card)], ["Why", card.why], ["research.md", card.rows.join(", ")]]
        : [["Signal", card.name], ["Meaning", card.meaning], ["Driver's action", card.action], ["Rule", card.rule]];
      pairs.forEach(function (p) {
        var row = el("div", "kv");
        var dd = el("dd", "", p[1]);
        if (p[0] === "Why" && card.conf === "secondary") { var g = el("span", "tag gold", "secondary"); dd.append(" ", g); }
        row.append(el("dt", "", p[0]), dd);
        dl.append(row);
      });
      res.append(dl);
      // A drawing card's reveal shows the drawing whole: the picture is the explanation.
      if (card.fig) {
        var whole = el("figure", "fig");
        try { whole.append(Rails.draw.render(figSpec(card, false, stage.clientWidth))); } catch (e) { whole.append(el("p", "fig-error", "This drawing failed: " + e.message)); }
        res.append(whole);
      }
      var next = el("button", "btn", "Next card");
      next.type = "button";
      next.addEventListener("click", function () { show(draw(card.id)); });
      res.append(next);
      stage.append(res);
      next.focus();
    }

    function show(card) {
      current = card;
      stage.textContent = "";
      stage.setAttribute("data-card-id", card.id);

      var r = record(card.id), n = r.right + r.wrong;
      var head = el("p", "count", "Card history: " + (n ? r.right + " right, " + r.wrong + " wrong." : "not seen before."));
      stage.append(head);

      // A drawing card: the lettered drawing, if it asks about one, then the question.
      if (card.fig) {
        if (card.show === "letters") {
          var lf = el("figure", "fig");
          try { lf.append(Rails.draw.render(figSpec(card, true, stage.clientWidth))); } catch (e) { lf.append(el("p", "fig-error", "This drawing failed: " + e.message)); }
          stage.append(lf);
        }
        stage.append(el("p", "", card.q));
      // The drawing is the question. An entry with none (a board with no
      // renderer, a whistle code) shows its name, and its pattern if it has one.
      } else if (card.draw.length) {
        var figs = el("div", "figs");
        card.draw.forEach(function (spec) {
          var fig = el("figure", "fig");
          try { fig.append(Rails.draw.render(spec)); } catch (e) { fig.append(el("p", "fig-error", "This drawing failed: " + e.message)); }
          figs.append(fig);
        });
        stage.append(figs);
        stage.append(el("p", "", "What does this tell the driver to do?"));
      } else {
        stage.append(el("p", "", card.name));
        if (card.pattern) { var code = el("code", "pattern", card.pattern); stage.append(code); }
        stage.append(el("p", "", "What does this tell the driver to do?"));
      }

      var list = el("div");
      list.setAttribute("role", "group");
      list.setAttribute("aria-label", "Choices");
      list.style.display = "grid"; list.style.gap = "8px";
      var buttons = options(card).map(function (text) {
        var b = el("button", "btn", text);
        b.type = "button";
        b.style.textAlign = "left";
        b.addEventListener("click", function () { answer(card, b, buttons); });
        list.append(b);
        return b;
      });
      stage.append(list);
    }

    function button(label, fn) {
      var b = el("button", "chip", label);
      b.type = "button";
      b.addEventListener("click", fn);
      tools.append(b);
      return b;
    }

    button("Export progress", function () {
      var payload = { kind: FILE_KIND, version: Rails.SCHEMA_VERSION, exportedAt: new Date().toISOString(), quiz: Rails.state().quiz };
      var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
      var a = el("a"); a.href = url; a.download = "rails-quiz-progress.json";
      document.body.append(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      say("Exported " + Object.keys(payload.quiz).length + " card records.");
    });

    var file = el("input");
    file.type = "file"; file.accept = ".json,application/json"; file.hidden = true;
    file.setAttribute("data-quiz-import", "");
    file.addEventListener("change", function () {
      var f = file.files[0];
      if (!f) return;
      f.text().then(function (text) {
        var res = parseImport(text);
        if (res.error) say("Import refused, and nothing was changed. " + res.error);
        else replaceAll(res.quiz, "Imported " + Object.keys(res.quiz).length + " card records in place of your current ones.");
        file.value = "";
        if (current) show(current);
      });
    });
    button("Import progress", function () { file.click(); });

    button("Reset progress", function () {
      var had = Object.keys(Rails.state().quiz).length;
      replaceAll({}, "Progress reset: " + had + " card records cleared.");
      show(draw(current && current.id));
    });

    root.append(stats, tools, file, toast, stage);
    showStats();
    show(draw());

    // The honesty clause: what a score here does and does not measure.
    root.append(el("p", "count", "Distractors are the actions of other entries, mostly from the same category, so a wrong option is a real rule that applies elsewhere. Accuracy is over every answer you have given, not over the deck, and it is stored only in this browser."));

    Rails.quiz = {
      // Weight of every card, for the page to be checked against; changes nothing.
      weights: function () { var w = {}; deck().forEach(function (s) { w[s.id] = weight(s.id); }); return w; },
      draw: function (skip) { return draw(skip).id; },
      deck: function () { return deck().map(function (c) { return c.id; }); },
      // The right choice's text for a card id, and a way to put one card up, both for
      // verify_rails.py, which then answers it by clicking like anyone else.
      answerOf: function (id) { return answerOf(byId(id)); },
      show: function (id) { show(byId(id)); }
    };
  });
})();
