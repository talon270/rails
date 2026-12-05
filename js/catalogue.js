/* ============================================================================
   RAILS · CATALOGUE
   ----------------------------------------------------------------------------
   Renders Rails.data.signs into the #catalogue mount as an accordion and feeds
   the command-menu search index.

     · CHIPS    one button per category, with its count; All clears the filter
     · CARDS    <details id="sign-<id>">, so a #deep-link opens its card
     · FIGURES  drawings come from Rails.draw.render(spec); an entry stores
                parameters, never SVG, and a spec the renderer refuses is
                reported on its own card instead of taking the section down
     · SOURCE   each card names its rulebook from Rails.data.sources and says
                whose rule it is: a General Rule binds every zone, a Subsidiary
                Rule only the zone that wrote it

   Public namespace: window.Rails
   ========================================================================== */
(function () {
  "use strict";

  var ALL = "All";

  // Whose rule an entry is. A Subsidiary Rule must never read as a rule of the
  // whole network, so every scope but GR gets a visible tag.
  var SCOPE = {
    GR: "General Rule, every zone",
    SR: "Southern Railway only",
    WR: "Western Railway only",
    SCR: "South Central Railway only",
    CR: "Central Railway only",
    DFC: "Freight corridor rulebook, not open lines"
  };

  function tag(text, cls) {
    var t = document.createElement("span");
    t.className = "tag" + (cls ? " " + cls : "");
    t.textContent = text;
    return t;
  }

  function field(label, content) {
    var row = document.createElement("div");
    row.className = "kv";
    var k = document.createElement("dt");
    k.textContent = label;
    var v = document.createElement("dd");
    if (typeof content === "string") v.textContent = content;
    else v.append.apply(v, content);
    row.append(k, v);
    return row;
  }

  // A card is narrow on every screen, so a strip in it always takes the
  // narrow layout: track top to bottom, labels to its right.
  function figure(spec) {
    var fig = document.createElement("figure");
    fig.className = "fig";
    try {
      if (spec.kind === "strip") spec = Object.assign({}, spec, { narrow: true });
      fig.append(Rails.draw.render(spec));
    } catch (e) {
      var err = document.createElement("p");
      err.className = "fig-error";
      err.textContent = "This drawing failed: " + e.message;
      fig.append(err);
    }
    if (spec.cap) {
      var c = document.createElement("figcaption");
      c.textContent = spec.cap;
      fig.append(c);
    }
    return fig;
  }

  function sourceLine(s) {
    var src = (Rails.data.sources || {})[s.src];
    return [
      document.createTextNode((src ? src.title : s.src) + ". "),
      tag(s.conf === "primary" ? "primary" : "secondary", s.conf === "primary" ? "" : "gold")
    ];
  }

  function card(s) {
    var d = document.createElement("details");
    d.className = "card";
    d.id = "sign-" + s.id;
    d.setAttribute("data-category", s.category);

    var sum = document.createElement("summary");
    var name = document.createElement("span");
    name.className = "card-name";
    name.textContent = s.name;
    sum.append(name, tag(s.category));
    if (s.scope !== "GR") sum.append(tag(SCOPE[s.scope] || s.scope, "scope"));
    if (s.conf === "secondary") sum.append(tag("secondary source", "gold"));
    if (s.unconfirmed) sum.append(tag("unconfirmed detail", "hazard"));

    d.append(sum);

    if (s.draw.length) {
      var figs = document.createElement("div");
      figs.className = "figs";
      s.draw.forEach(function (spec) { figs.append(figure(spec)); });
      d.append(figs);
    } else {
      var nd = document.createElement("p");
      nd.className = "nodraw";
      nd.textContent = "No drawing. " + s.nodraw;
      d.append(nd);
    }

    var dl = document.createElement("dl");
    dl.className = "fields";
    if (s.pattern) {
      var code = document.createElement("code");
      code.className = "pattern";
      code.textContent = s.pattern;
      dl.append(field("Pattern", [code]));
    }
    dl.append(
      field("Meaning", s.meaning),
      field("Driver's action", s.action),
      field("Where you see it", s.where),
      field("Rule", s.rule + " (ledger " + s.ledger.join(", ") + ")"),
      field("Source", sourceLine(s))
    );
    // A signal explained in section 3's walk-through links to its block there.
    // A block heading lists every entry it explains in data-signs.
    var block = document.querySelector('[data-signs~="' + s.id + '"]');
    if (block) {
      var a = document.createElement("a");
      a.href = "#" + block.id;
      a.textContent = "Explained in section 3: " + block.textContent.trim();
      dl.append(field("Explained", [a]));
    }
    if (s.note) dl.append(field("Note", s.note));
    if (s.unconfirmed) dl.append(field("Unconfirmed", [tag("unconfirmed", "hazard"), document.createTextNode(" " + s.unconfirmed)]));
    d.append(dl);
    return d;
  }

  Rails.module("catalogue", function (el) {
    var signs = Rails.data.signs || [];
    el.textContent = "";

    var cats = [];
    signs.forEach(function (s) { if (cats.indexOf(s.category) < 0) cats.push(s.category); });

    var count = document.createElement("p");
    count.className = "count";
    count.setAttribute("aria-live", "polite");

    var chips = document.createElement("div");
    chips.className = "chips";
    chips.setAttribute("role", "group");
    chips.setAttribute("aria-label", "Filter by category");

    var cards = signs.map(card);
    var active = ALL;

    function apply(cat) {
      active = cat;
      var shown = 0;
      cards.forEach(function (c) {
        var show = cat === ALL || c.getAttribute("data-category") === cat;
        c.hidden = !show;
        if (show) shown++;
      });
      Array.prototype.forEach.call(chips.children, function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-cat") === cat ? "true" : "false");
      });
      count.textContent = shown + (shown === 1 ? " entry" : " entries") + " shown of " + signs.length + ".";
    }

    [ALL].concat(cats).forEach(function (cat) {
      var n = cat === ALL ? signs.length : signs.filter(function (s) { return s.category === cat; }).length;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("data-cat", cat);
      b.textContent = cat + " (" + n + ")";
      b.addEventListener("click", function () { apply(cat); });
      chips.append(b);
    });

    el.append(chips, count);
    cards.forEach(function (c) { el.append(c); });
    apply(ALL);

    // A #deep-link to a card the filter is hiding clears the filter first; core
    // opens the card and scrolls to it afterwards, and a hidden card cannot scroll.
    function reveal() {
      var id = Rails.hashId();
      var target = id && document.getElementById(id);
      if (target && target.hidden && cards.indexOf(target) >= 0) apply(ALL);
    }
    window.addEventListener("hashchange", reveal);
    reveal();

    Rails.search.add(signs.map(function (s) {
      return { label: s.name, hint: s.category, hash: "sign-" + s.id };
    }));
  });
})();
