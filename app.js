/* CoasMate app: shell (sidebar/topbar), router hash, pencarian global, event delegation */
(function () {
  var NAV = [
    ["dashboard", "Dashboard", "dashboard"],
    ["rotation", "My Rotation", "rotation"],
    ["stase", "Stase & Disease Library", "library"],
    ["skills", "Clinical Skills Checklist", "skills"],
    ["oncall", "On-call Quick Guide", "oncall"],
    ["drugs", "Drug Reference", "drug"],
    ["qbank", "Question Bank", "qbank"],
    ["cases", "Clinical Case Simulation", "case"],
    ["review", "Quick Review & Flashcards", "review"],
    ["progress", "My Progress", "progress"],
    ["bookmarks", "Bookmarks", "bookmark"],
    ["settings", "Settings", "settings"],
  ];
  var NAV_OF = {
    "": "dashboard",
    penyakit: "stase",
    search: "",
    admin: "settings",
  };
  var view;

  function shell() {
    var nav = NAV.map(function (n) {
      return (
        '<a class="nv" data-nav="' +
        n[0] +
        '" href="#/' +
        (n[0] === "dashboard" ? "" : n[0]) +
        '" title="' +
        n[1] +
        '">' +
        CM.icon(n[2]) +
        '<span class="lbl">' +
        n[1] +
        "</span></a>"
      );
    }).join("");
    document.getElementById("root").innerHTML =
      '<div class="app" id="app">' +
      '<aside class="sb" id="sb"><a class="brand" href="#/">' +
      CM.logo +
      "<span><b>CoasMate</b><small>Your Clinical Learning Companion</small></span></a>" +
      '<nav class="nvs">' +
      nav +
      "</nav>" +
      '<button type="button" class="nv colbtn" data-act="collapse" title="Ciutkan sidebar">' +
      CM.icon("left") +
      '<span class="lbl">Ciutkan</span></button></aside>' +
      '<div class="scrim" data-act="menu"></div>' +
      '<div class="main"><header class="top"><button type="button" class="icon mbtn" data-act="menu" aria-label="Menu">' +
      CM.icon("menu") +
      "</button>" +
      '<div class="search">' +
      CM.icon("search", 18) +
      '<input id="gs" type="search" autocomplete="off" placeholder="Cari penyakit, obat, gejala, keterampilan, panduan jaga..." data-inp="gs"><div id="gsr" class="sr" hidden></div></div>' +
      '<button type="button" class="icon" data-act="theme" aria-label="Mode gelap">' +
      CM.icon("moon") +
      "</button></header>" +
      '<main id="view"></main>' +
      '<nav class="bnav"><a data-nav="dashboard" href="#/">' +
      CM.icon("dashboard") +
      "<span>Home</span></a>" +
      '<a data-nav="oncall" href="#/oncall">' +
      CM.icon("oncall") +
      "<span>Jaga</span></a>" +
      '<a data-nav="drugs" href="#/drugs">' +
      CM.icon("drug") +
      "<span>Obat</span></a>" +
      '<a data-nav="qbank" href="#/qbank">' +
      CM.icon("qbank") +
      "<span>Soal</span></a>" +
      '<button type="button" data-act="menu">' +
      CM.icon("menu") +
      "<span>Menu</span></button></nav></div></div>";
    view = document.getElementById("view");
    if (CM.S().user.collapsed)
      document.getElementById("app").classList.add("col");
  }

  function applyTheme() {
    var t = CM.S().user.theme;
    var dark =
      t === "auto"
        ? window.matchMedia &&
          matchMedia("(prefers-color-scheme: dark)").matches
        : t === "dark";
    document.documentElement.setAttribute(
      "data-theme",
      dark ? "dark" : "light",
    );
  }
  CM.applyTheme = applyTheme;

  function parse() {
    var h = location.hash.slice(1) || "/",
      i = h.indexOf("?"),
      p = i < 0 ? h : h.slice(0, i),
      q = {};
    if (i > -1)
      h.slice(i + 1)
        .split("&")
        .forEach(function (kv) {
          var a = kv.split("=");
          if (a[0])
            q[a[0]] = decodeURIComponent((a[1] || "").replace(/\+/g, " "));
        });
    return { parts: p.split("/").filter(Boolean), q: q };
  }

  function render(keep) {
    clearInterval(CM.timer);
    CM.after = null;
    var r = parse(),
      key = r.parts[0] || "dashboard",
      pg = CM.pages[key],
      html;
    if (!pg) {
      if (key === "penyakit") pg = CM.pages.stase;
      else if (key === "search") pg = CM.pages.search;
      else if (key === "admin") pg = CM.pages.admin;
      else pg = CM.pages.notfound;
    }
    html = pg(r);
    if (!keep) view.scrollTop = 0;
    view.innerHTML = html;
    document.querySelectorAll("[data-chg]").forEach(function (el) {
      el.addEventListener("change", function () {
        var act = el.getAttribute("data-chg");
        if (CM.act[act]) CM.act[act](el);
      });
    });
    document.querySelectorAll("[data-act]").forEach(function (el) {
      el.addEventListener("click", function () {
        var act = el.getAttribute("data-act");
        if (CM.act[act]) CM.act[act](el);
      });
    });
    document.querySelectorAll("[data-inp]").forEach(function (el) {
      el.addEventListener("input", function () {
        var act = el.getAttribute("data-inp");
        if (CM.act[act]) CM.act[act](el);
      });
    });
    document.querySelectorAll("[data-nav]").forEach(function (el) {
      el.addEventListener("click", function () {
        var nav = el.getAttribute("data-nav");
        if (nav) CM.nav(nav);
      });
    });
    document.querySelectorAll("[data-href]").forEach(function (el) {
      el.addEventListener("click", function () {
        var href = el.getAttribute("data-href");
        if (href) location.hash = href;
      });
    });
    document.querySelectorAll("[data-copy]").forEach(function (el) {
      el.addEventListener("click", function () {
        var txt = el.getAttribute("data-copy");
        if (txt) CM.copy(txt);
      });
    });
    document.querySelectorAll("[data-clip]").forEach(function (el) {
      el.addEventListener("click", function () {
        var sel = el.getAttribute("data-clip");
        if (sel) CM.clip(sel);
      });
    });
    document.querySelectorAll("[data-toggle]").forEach(function (el) {
      el.addEventListener("click", function () {
        var sel = el.getAttribute("data-toggle");
        if (sel)
          document.querySelectorAll(sel).forEach(function (x) {
            x.hidden = !x.hidden;
          });
      });
    });
    document.querySelectorAll("[data-focus]").forEach(function (el) {
      el.addEventListener("click", function () {
        var sel = el.getAttribute("data-focus");
        if (sel) {
          var x = document.querySelector(sel);
          if (x) x.focus();
        }
      });
    });
    document.querySelectorAll("[data-scroll]").forEach(function (el) {
      el.addEventListener("click", function () {
        var sel = el.getAttribute("data-scroll");
        if (sel) {
          var x = document.querySelector(sel);
          if (x) x.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
    CM.nav(key);
  }

  window.addEventListener("hashchange", function () {
    render();
  });
  window.addEventListener("load", function () {
    shell();
    applyTheme();
    render();
  });
})();
