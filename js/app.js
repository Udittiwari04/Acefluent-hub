(function () {
  "use strict";
  var KEY = "acefluent-hub-links-v1";
  var $ = function (id) { return document.getElementById(id); };
  var local = {};
  try { local = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { local = {}; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(local)); } catch (e) { /* storage blocked */ } }
  function urlOf(l) { return l.url || local[l.id] || ""; }
  function safe(u) { return /^(https?:\/\/|\.\.?\/|#)/i.test(u); }
  function host(u) {
    if (!/^https?:/i.test(u)) return "on this computer";
    try { return new URL(u).host.replace(/^www\./, ""); } catch (e) { return u; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function card(l) {
    var u = urlOf(l), c = el("div", "card");
    c.dataset.search = (l.name + " " + l.desc + " " + u).toLowerCase();
    if (u && safe(u)) {
      var a = el("a", "open");
      a.href = u;
      if (/^https?:/i.test(u)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      a.appendChild(el("span", "name", l.name));
      a.appendChild(el("span", "desc", l.desc));
      a.appendChild(el("span", "host", host(u) + (l.url ? "" : " (saved in this browser)")));
      c.appendChild(a);
      var row = el("div", "acts");
      var cp = el("button", "act", "Copy link");
      cp.type = "button";
      cp.addEventListener("click", function () {
        var full = new URL(u, location.href).href;
        (navigator.clipboard ? navigator.clipboard.writeText(full) : Promise.reject())
          .then(function () { cp.textContent = "Copied"; }, function () { cp.textContent = "Copy failed"; })
          .then(function () { setTimeout(function () { cp.textContent = "Copy link"; }, 1500); });
      });
      row.appendChild(cp);
      if (!l.url) {
        var rm = el("button", "act", "Remove");
        rm.type = "button";
        rm.addEventListener("click", function () { delete local[l.id]; save(); render(); });
        row.appendChild(rm);
      }
      c.appendChild(row);
    } else {
      c.classList.add("missing");
      c.appendChild(el("span", "name", l.name));
      c.appendChild(el("span", "desc", l.desc));
      var f = el("form", "add");
      var inp = el("input");
      inp.type = "url"; inp.required = true; inp.placeholder = "https://...";
      inp.setAttribute("aria-label", "Link for " + l.name);
      var b = el("button", "act", "Add link");
      b.type = "submit";
      f.appendChild(inp); f.appendChild(b);
      f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = inp.value.trim();
        if (!/^https?:\/\//i.test(v)) { inp.setCustomValidity("Start the link with https://"); inp.reportValidity(); return; }
        local[l.id] = v; save(); render();
      });
      inp.addEventListener("input", function () { inp.setCustomValidity(""); });
      c.appendChild(f);
    }
    return c;
  }

  function render() {
    var box = $("groups"), nav = $("jump");
    box.textContent = ""; nav.textContent = "";
    HUB.groups.forEach(function (g) {
      var s = el("section", "group");
      s.id = g.id;
      s.appendChild(el("h2", null, g.title));
      var grid = el("div", "grid");
      g.links.forEach(function (l) { grid.appendChild(card(l)); });
      s.appendChild(grid);
      box.appendChild(s);
      var a = el("a", null, g.title);
      a.href = "#" + g.id;
      nav.appendChild(a);
    });
    filter();
  }

  function filter() {
    var q = $("q").value.trim().toLowerCase(), shown = 0, total = 0, missing = 0;
    document.querySelectorAll(".group").forEach(function (s) {
      var any = false;
      s.querySelectorAll(".card").forEach(function (c) {
        var hit = !q || c.dataset.search.indexOf(q) !== -1;
        c.hidden = !hit; total++;
        if (c.classList.contains("missing")) missing++;
        if (hit) { any = true; shown++; }
      });
      s.hidden = !any;
    });
    $("empty").hidden = shown > 0;
    $("count").textContent = q
      ? shown + " of " + total + " tools match"
      : total + " tools" + (missing ? ", " + missing + " still need a link" : "");
  }

  $("q").addEventListener("input", filter);
  document.addEventListener("keydown", function (e) {
    var t = e.target.tagName;
    if (e.key === "/" && t !== "INPUT" && t !== "TEXTAREA") { e.preventDefault(); $("q").focus(); }
    if (e.key === "Escape" && e.target === $("q")) { $("q").value = ""; filter(); }
  });
  $("clearLocal").addEventListener("click", function () {
    if (confirm("Remove the links saved in this browser? Links in links.js stay.")) { local = {}; save(); render(); }
  });
  render();
})();
