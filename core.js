/* CoasMate core: namespace, penyimpanan (localStorage), util, db (data + override admin), helper UI */
window.CM = {
  data: {},
  pages: {},
  act: {},
  chg: {},
  inp: {},
  ui: {},
  after: null,
  timer: null,
};

(function () {
  var KEY = "coasmate.v1";
  var U0 = function () {
    return { nama: "", stase: "", theme: "auto", collapsed: false, last: null };
  };
  var def = function () {
    return {
      user: U0(),
      read: {},
      mastered: {},
      bm: {},
      notes: {},
      skills: {},
      q: {},
      exams: [],
      cases: [],
      cards: {},
      act: {},
      custom: {},
      session: null,
    };
  };
  var merge = function (o) {
    return Object.assign(def(), o, {
      user: Object.assign(U0(), (o && o.user) || {}),
    });
  };
  var s = def();
  try {
    var o = JSON.parse(localStorage.getItem(KEY) || "null");
    if (o) s = merge(o);
  } catch (e) {
    /* data rusak: mulai baru */
  }

  CM.S = function () {
    return s;
  };
  CM.save = function () {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {
      /* storage penuh/diblokir */
    }
  };
  CM.load = function (o) {
    s = merge(o);
    CM.save();
  };
  CM.reset = function () {
    s = def();
    CM.save();
  };

  var ESC = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  CM.esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return ESC[c];
    });
  };
  CM.ymd = function (d) {
    d = d || new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 6e4)
      .toISOString()
      .slice(0, 10);
  };
  CM.addDays = function (n) {
    var d = new Date();
    d.setDate(d.getDate() + n);
    return CM.ymd(d);
  };
  CM.log = function (n) {
    var k = CM.ymd();
    s.act[k] = (s.act[k] || 0) + (n || 1);
  };
  CM.strip = function (h) {
    return String(h).replace(/<[^>]+>/g, " ");
  };
  CM.pct = function (a, b) {
    return b ? Math.round((a * 100) / b) : 0;
  };
  CM.dt = function (ts) {
    return new Date(ts).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };
  CM.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  };
  CM.go = function (h) {
    location.hash = h;
  };
  CM.qs = function (o) {
    var p = Object.keys(o)
      .filter(function (k) {
        return o[k] !== "" && o[k] != null;
      })
      .map(function (k) {
        return k + "=" + encodeURIComponent(o[k]);
      });
    return p.length ? "?" + p.join("&") : "";
  };

  /* ---------- db: data dasar + override dari Admin (disimpan di s.custom) ---------- */
  CM.db = {
    list: function (t) {
      var c = s.custom[t] || {},
        base = CM.data[t] || [];
      var out = base
        .filter(function (x) {
          return !(c[x.id] && c[x.id]._del);
        })
        .map(function (x) {
          return c[x.id] && !c[x.id]._del ? c[x.id] : x;
        });
      Object.keys(c).forEach(function (id) {
        if (
          !c[id]._del &&
          !base.some(function (b) {
            return b.id === id;
          })
        )
          out.push(c[id]);
      });
      return out;
    },
    get: function (t, id) {
      return this.list(t).find(function (x) {
        return x.id === id;
      });
    },
  };
  CM.stase = function (id) {
    return CM.db.get("stase", id);
  };
  CM.stOpts = function (sel, all) {
    return (
      (all
        ? '<option value="">Semua stase</option>'
        : '<option value="">— pilih stase —</option>') +
      CM.db
        .list("stase")
        .map(function (x) {
          return (
            '<option value="' +
            x.id +
            '"' +
            (x.id === sel ? " selected" : "") +
            ">" +
            CM.esc(x.nama) +
            "</option>"
          );
        })
        .join("")
    );
  };
  CM.topikName = function (t) {
    var d = CM.db.get("diseases", t);
    return d ? d.nama : t;
  };
})();
