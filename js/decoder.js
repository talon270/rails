/* ============================================================================
   RAILS · DECODER
   ----------------------------------------------------------------------------
   Loco class-code decoder, filling the #decoder mount:

     · PARSE     a class code read left to right into gauge, traction, duty,
                 series and variant, stopping at the first character that does
                 not fit and saying what it expected there
     · RENDER    the split, what the digit means for that class, spec lines
                 from Rails.data.locos with a gold tag on each (all secondary),
                 and the class's row in the every-class table, linked to it
     · STEAM     a steam code (WP, YG, XA) does not fit the scheme, so it is
                 looked up in the steam list before the parse error is shown
     · CHIPS     the 15 known classes as buttons that fill the field

   Malformed input is shown inline under the field. Nothing here opens a
   dialog, and nothing is written to storage.

   Public namespace: window.Rails
   ========================================================================== */
(function () {
  "use strict";

  var MAX_INPUT = 16;       // longest real code is "WCAM-3" plus a suffix; this is generous
  var MAX_SERIES_DIGITS = 2; // WAG-12 is the longest series on the page's table
  var MAX_TAIL = 3;          // WAG-9HH, WAP-7HS: a variant tail is at most a few letters
  var HP_PER_LETTER = 100;   // IRFCA: on post-2002 diesels each subtype letter adds 100 hp
  var HP_BAND = 1000;        // IRFCA: on post-2002 WDM/WDG/WDP the digit is a 1000 hp band
  var BAND_RULE_DUTIES = "MPG"; // the band rule is stated for WDM, WDG and WDP only

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

  function listKeys(obj) { return Object.keys(obj); }

  function oneOf(keys) {
    if (keys.length < 2) return keys.join("");
    return keys.slice(0, -1).join(", ") + " or " + keys[keys.length - 1];
  }

  /* ======================================================================
     1. PARSE
     ====================================================================== */
  // Returns { ok: true, gauge, traction, duty, series, tail } or
  // { ok: false, message }. Each message names what was read, what was expected
  // there, and which letters are allowed, so the fix is in the message.
  function parse(rawText) {
    var scheme = Rails.data.locos.scheme;
    var text = rawText.toUpperCase().replace(/[\s\-_]+/g, "");
    if (!text) return { ok: false, empty: true };

    var bad = text.match(/[^A-Z0-9]/);
    if (bad) return { ok: false, message: "“" + bad[0] + "” is not used in class codes. Type letters and digits only; a hyphen or space is fine." };
    // Separators are dropped before reading, so one inside the digits would merge
    // them: WAP-7-7 would silently become WAP-77.
    if (/\d[\s\-_]+\d/.test(rawText)) return { ok: false, message: "A space or hyphen splits the digits in “" + rawText.trim() + "”. The series is one number, such as 7 or 12, so write its digits together." };
    if (rawText.length > MAX_INPUT) return { ok: false, message: "That is " + rawText.length + " characters; a class code is at most " + MAX_INPUT + "." };

    var i = 0;
    var gauge = text[i];
    if (!scheme.gauge[gauge]) {
      return { ok: false, message: "“" + gauge + "” cannot start a class code. The first letter is the gauge: " + oneOf(listKeys(scheme.gauge)) + "." };
    }
    i += 1;

    if (i >= text.length) return { ok: false, message: "The code stops after the gauge letter " + gauge + ". The next letter is the traction: " + oneOf(listKeys(scheme.traction)) + "." };
    var traction = null;
    // Longest first, so CA is read as dual-system and not as C then a duty "A".
    listKeys(scheme.traction).sort(function (a, b) { return b.length - a.length; }).some(function (k) {
      if (text.substr(i, k.length) === k) { traction = k; return true; }
      return false;
    });
    if (!traction) {
      return { ok: false, message: "After the gauge " + gauge + ", the traction letter comes next. “" + text[i] + "” is not one: use " + oneOf(listKeys(scheme.traction)) + "." };
    }
    i += traction.length;

    if (i >= text.length) return { ok: false, message: "The code stops after " + gauge + traction + ". The next letter is the duty: " + oneOf(listKeys(scheme.duty)) + "." };
    var duty = text[i];
    if (!scheme.duty[duty]) {
      return { ok: false, message: "After " + gauge + traction + ", the duty letter comes next. “" + duty + "” is not one: use " + oneOf(listKeys(scheme.duty)) + "." };
    }
    i += 1;

    var digits = text.slice(i).match(/^\d*/)[0];
    if (!digits) {
      if (i < text.length) return { ok: false, message: "After " + gauge + traction + duty + ", the series number comes next. “" + text[i] + "” is a letter; a class code has three letters, then digits, as in " + gauge + traction + duty + "-7." };
      return { ok: false, message: "The series number is missing. Write 1 or 2 digits after " + gauge + traction + duty + ", as in " + gauge + traction + duty + "-7." };
    }
    if (digits.length > MAX_SERIES_DIGITS) {
      return { ok: false, message: "The series is 1 or 2 digits; “" + digits + "” is " + digits.length + "." };
    }
    i += digits.length;

    var tail = text.slice(i);
    if (tail && !/^[A-Z]+$/.test(tail)) {
      var stray = tail.match(/\d/)[0];
      return { ok: false, message: "Unexpected “" + stray + "” after the series. Only letters may follow the series digits." };
    }
    if (tail.length > MAX_TAIL) {
      return { ok: false, message: "The variant “" + tail + "” is " + tail.length + " letters long; real ones run to " + MAX_TAIL + " at most (WAG-9HH)." };
    }

    return { ok: true, gauge: gauge, traction: traction, duty: duty, series: digits, tail: tail };
  }

  function canonical(p) {
    return p.gauge + p.traction + p.duty + "-" + p.series + p.tail;
  }

  function findKnown(p) {
    var code = canonical(p);
    var list = Rails.data.locos.classes;
    for (var k = 0; k < list.length; k++) if (list[k].code === code) return list[k];
    return null;
  }

  // Rows of the every-class table that print this code, alone or as one of a
  // pair such as WAG-6B/C. WAG-9 matches two rows, because the table prints the
  // 12,000 bhp twin as "WAG-9/EF12K".
  function findRoster(p) {
    var code = canonical(p);
    return (Rails.data.locos.roster || []).filter(function (r) { return r.codes.indexOf(code) >= 0; });
  }

  function findSteam(rawText) {
    var text = rawText.toUpperCase().replace(/[\s\-_]+/g, "");
    return (Rails.data.locos.steam || []).filter(function (r) {
      return r.code.toUpperCase().replace(/\s*\(.*\)$/, "").replace(/[\s\-_]+/g, "") === text;
    });
  }

  /* ======================================================================
     2. WHAT THE DIGIT AND THE VARIANT MEAN
     ====================================================================== */
  function bandApplies(p) {
    return p.traction === "D" && BAND_RULE_DUTIES.indexOf(p.duty) >= 0 && p.series.length === 1;
  }

  function digitNote(p, known) {
    if (p.traction !== "D" && p.traction !== "DA") {
      return "A series number: which model in its family, not a power rating. The same digit on a WAP and a WAG says nothing about horsepower.";
    }
    if (!bandApplies(p)) {
      return "A series number. The horsepower-band reading of the digit is stated for WDM, WDG and WDP only, so it is not applied to " + p.gauge + p.traction + p.duty + ".";
    }
    var lo = Number(p.series) * HP_BAND;
    var band = fmt(lo) + "–" + fmt(lo + HP_BAND - 1) + " hp";
    var head = "On diesels classed from 2002 the digit is a horsepower band: " + p.series + " means " + band + ". Older classes use it as a plain series number. ";
    if (!known) return head + "This class is not in the table, so the page cannot say which reading applies.";
    if (known.hp >= lo && known.hp < lo + HP_BAND) return head + "The table gives " + fmt(known.hp) + " hp for " + known.code + ", inside that band.";
    return head + "The table gives " + fmt(known.hp) + " hp for " + known.code + ", outside that band, so here it is a series number.";
  }

  function variantNote(p, known) {
    if (!p.tail) return null;
    if (p.tail.length > 1) {
      return "A tail of several letters is a suffix for a special feature such as gearing, brakes or higher power (WAG-9HH is the 9,000 hp version). Each is defined class by class, so it is shown as written and not decoded.";
    }
    if (!bandApplies(p)) return "A letter marks a minor variation within the series.";
    var step = p.tail.charCodeAt(0) - 64; // A = 1
    var predicted = Number(p.series) * HP_BAND + step * HP_PER_LETTER;
    var head = "A letter marks a minor variation. On diesels classed from 2002 each letter from A adds about " + HP_PER_LETTER + " hp, which predicts " + fmt(predicted) + " hp here. ";
    if (!known) return head + "This class is not in the table, so that is a prediction, not a rating.";
    if (known.hp === predicted) return head + "The table gives " + fmt(known.hp) + " hp: the rule holds for this class.";
    return head + "The table gives " + fmt(known.hp) + " hp, so the rule is only approximate.";
  }

  /* ======================================================================
     3. RENDER
     ====================================================================== */
  function kv(label, text, tagText) {
    var row = el("div", "kv");
    var dt = el("dt", null, label);
    var dd = el("dd", null, text);
    if (tagText) {
      dd.append(" ");
      dd.append(el("span", "tag gold", tagText));
    }
    row.append(dt, dd);
    return row;
  }

  function renderSplit(p, known) {
    var scheme = Rails.data.locos.scheme;
    var card = el("div", "card");
    var head = el("div", null);
    head.style.cssText = "padding:12px 16px;font-weight:800;font-size:1.4rem;font-variant-numeric:tabular-nums;letter-spacing:.02em";
    head.textContent = canonical(p);
    head.setAttribute("data-role", "code");
    card.append(head);

    var dl = el("dl", "fields");
    dl.append(
      kv("Gauge", p.gauge + " — " + scheme.gauge[p.gauge]),
      kv("Traction", p.traction + " — " + scheme.traction[p.traction]),
      kv("Duty", p.duty + " — " + scheme.duty[p.duty]),
      kv("Series", p.series),
      kv("What the digit means", digitNote(p, known)),
      kv("Variant", p.tail ? p.tail : "None")
    );
    var vn = variantNote(p, known);
    if (vn) dl.append(kv("What the variant means", vn));
    dl.append(kv("Source for the letters", scheme.src, "secondary source"));
    card.append(dl);
    return card;
  }

  function renderSpecs(known) {
    var wrap = el("div", "card");
    var head = el("div", null, known.code + " — specifications");
    head.style.cssText = "padding:12px 16px;font-weight:700";
    wrap.append(head);
    var dl = el("dl", "fields");
    var used = {};
    known.specs.forEach(function (s) {
      used[s.src] = true;
      dl.append(kv(s.k, s.v, s.conf === "primary" ? "" : "secondary · " + s.src));
    });
    wrap.append(dl);
    var src = el("p", "count");
    src.style.cssText = "padding:0 16px 12px;margin:0";
    var shared = Rails.data.locos.sources;
    src.textContent = "Sources: " + listKeys(used).map(function (id) { return shared[id].title; }).join(" ");
    wrap.append(src);
    return wrap;
  }

  function renderNoSpecs(p, inRoster) {
    var withSpecs = Rails.data.locos.classes.length;
    return el("p", "count", canonical(p) + " is not one of the " + withSpecs + " classes with spec lines" +
      (inRoster ? ", but Wikipedia’s every-class table has its row, below." : ", and Wikipedia’s every-class table has no row printed this way either. The letters above still decode."));
  }

  function rosterCard(r, what) {
    var wrap = el("div", "card");
    wrap.setAttribute("data-role", "roster");
    var head = el("div", null, what);
    head.style.cssText = "padding:12px 16px 4px;font-weight:700";
    wrap.append(head);
    var p = el("p", null);
    p.style.cssText = "margin:0;padding:0 16px 12px";
    var a = el("a", null, r.code);
    a.href = "#" + (r.type ? "loco-steam-" : "loco-") + r.code.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    p.append(a, document.createTextNode(": " + r.line + " (research.md " + r.row + ") "), el("span", "tag gold", "secondary"));
    wrap.append(p);
    return wrap;
  }

  function rosterLine(r) {
    return r.traction + ", " + r.duty.toLowerCase() + "; " + r.built + " built, " + r.years + "; " + r.power + "; status “" + r.status + "”" +
      (r.codes.length > 1 ? "; the table prints the code as " + r.code : "");
  }

  function warning(text) {
    var n = el("div", "notice warn");
    n.append(el("p", null, text));
    n.setAttribute("data-role", "decoder-error");
    return n;
  }

  /* ======================================================================
     MOUNT
     ====================================================================== */
  Rails.module("decoder", function (mount) {
    var locos = Rails.data.locos;
    mount.textContent = "";

    var intro = el("p", null, "Type a class code such as WAG-12B, or pick one below. The split into gauge, traction, duty and series follows the IRFCA scheme; spec lines come from each class’s Wikipedia article. Both are secondary sources, so every line carries the gold tag.");
    mount.append(intro);

    var form = el("form");
    form.setAttribute("novalidate", "");
    form.style.cssText = "display:grid;gap:8px;margin:0 0 16px";
    var label = el("label", null, "Loco class code");
    label.setAttribute("for", "decoder-input");
    label.style.fontWeight = "700";
    var input = el("input");
    input.type = "text";
    input.id = "decoder-input";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("autocapitalize", "characters");
    input.setAttribute("aria-describedby", "decoder-result");
    input.placeholder = "WAP-7";
    input.style.cssText = "width:100%;max-width:24rem;font:inherit;font-size:1.2rem;padding:10px 12px;color:var(--ink);background:var(--paper);border:3px solid var(--line);text-transform:uppercase";
    form.append(label, input);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    mount.append(form);

    var chips = el("div");
    chips.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px";
    locos.classes.forEach(function (c) {
      var b = el("button", "btn small", c.code);
      b.type = "button";
      b.setAttribute("data-class", c.code);
      b.addEventListener("click", function () { input.value = c.code; draw(); input.focus(); });
      chips.append(b);
    });
    mount.append(chips);

    var result = el("div");
    result.id = "decoder-result";
    result.setAttribute("aria-live", "polite");
    result.style.cssText = "display:grid;gap:12px;margin:0 0 16px";
    mount.append(result);

    var clause = el("p", "count", "Why the digit is explained per class: on a WAP or WAG it is only a model number, on a diesel classed from 2002 it is a horsepower band, and on older diesels it is a series number again. A code alone cannot tell which, so the table is consulted before the page says anything about power.");
    mount.append(clause);

    function draw() {
      result.textContent = "";
      var p = parse(input.value);
      if (p.empty) {
        result.append(el("p", "count", "Nothing typed yet."));
        return;
      }
      if (!p.ok) {
        var steam = findSteam(input.value);
        if (steam.length) {
          result.append(el("p", "count", "A steam class. Steam codes are older than the gauge, traction and duty scheme above and do not decode by it."));
          steam.forEach(function (r) {
            result.append(rosterCard({ code: r.code, row: r.row, type: "steam", line: "steam, " + r.gauge + ", " + r.type + "; " + r.built + "; " + r.note },
              "In the steam list of Wikipedia’s “Locomotives of India”"));
          });
          return;
        }
        result.append(warning(p.message));
        return;
      }
      var known = findKnown(p);
      var listed = findRoster(p);
      result.append(renderSplit(p, known));
      result.append(known ? renderSpecs(known) : renderNoSpecs(p, listed.length > 0));
      listed.forEach(function (r) {
        result.append(rosterCard({ code: r.code, row: r.row, line: rosterLine(r) }, "In Wikipedia’s every-class table"));
      });
    }

    input.addEventListener("input", draw);
    draw();

    Rails.search.add(locos.classes.map(function (c) {
      return { label: c.code + " locomotive", hint: "Loco class", hash: "decoder" };
    }));
  });
})();
