/* Quick Review: ringkasan 1 halaman, flashcards + spaced repetition, high-yield, dosis penting */
(function () {
  var E = CM.esc, ui = CM.ui, A = CM.act;
  var TABS = [["ringkas", "Ringkasan 1 halaman"], ["cards", "Flashcards"], ["hy", "High-yield"], ["dosis", "Dosis penting"]];
  var rv = null; // sesi flashcard di memori: {ids, i, show, filter}

  // Spaced repetition (varian SM-2 sederhana). rating: 0 lupa, 1 sulit, 2 bagus, 3 mudah
  CM.srs = function (c, rating) {
    c = c || { ease: 2.5, int: 0, reps: 0 };
    if (rating === 0) { c.reps = 0; c.int = 0; c.ease = Math.max(1.3, c.ease - 0.2); }
    else if (rating === 1) { c.int = Math.max(1, Math.round((c.int || 1) * 1.2)); c.ease = Math.max(1.3, c.ease - 0.15); c.reps++; }
    else if (rating === 2) { c.int = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.int * c.ease); c.reps++; }
    else { c.int = c.reps === 0 ? 3 : Math.round(c.int * c.ease * 1.3); c.ease += 0.15; c.reps++; }
    c.due = CM.addDays(c.int);
    return c;
  };

  function cardQueue(f) {
    var S = CM.S(), today = CM.ymd();
    var all = CM.db.list("cards").filter(function (c) { return (!f.stase || c.stase === f.stase) && (!f.topik || c.topik === f.topik); });
    var due = all.filter(function (c) { var x = S.cards[c.id]; return x && x.due <= today; }).sort(function (a, b) { return S.cards[a.id].due < S.cards[b.id].due ? -1 : 1; });
    var fresh = all.filter(function (c) { return !S.cards[c.id]; }).slice(0, 20);
    return { due: due, fresh: fresh, total: all.length };
  }

  CM.pages.review = function (r) {
    var tab = r.q.tab || "ringkas", S = CM.S();
    var head = "<h1>Quick Review &amp; Flashcards</h1>" + ui.tabs(TABS, tab, "#/review" + CM.qs({ topik: r.q.topik, stase: r.q.stase }));
    var ds = CM.db.list("diseases");

    if (tab === "ringkas") {
      var d = CM.db.get("diseases", r.q.topik);
      var picker = '<select class="in" data-chg="rvtopik" id="rv-tp"><option value="">— pilih penyakit —</option>' + ds.map(function (x) { return '<option value="' + x.id + '"' + (d && d.id === x.id ? " selected" : "") + ">" + E(x.nama) + "</option>"; }).join("") + "</select>";
      if (!d) return head + '<div class="row">' + picker + '</div><p class="mut">Pilih penyakit untuk melihat ringkasan satu halaman: definisi, kriteria diagnosis, diagnosis banding, algoritma, tatalaksana, dan pearls.</p>';
      var s = d.sec;
      return head + '<div class="row">' + picker + '<a class="btn" href="#/penyakit/' + d.id + '">Materi lengkap</a></div><section class="card read onepage"><h2>' + E(d.nama) + "</h2>" +
        "<h4>Definisi</h4>" + ui.body(s.definisi) + "<h4>Kriteria diagnosis</h4>" + ui.body(s.diagnosis) + (d.dd ? "<h4>Diagnosis banding</h4>" + ui.table(["DD", "Pembeda"], d.dd) : "") +
        (d.algo ? "<h4>Algoritma tatalaksana</h4>" + ui.flow(d.algo) : "") + "<h4>Tatalaksana</h4>" + ui.body(s.tatalaksana) + "<h4>Red flags / emergensi</h4>" + ui.body(s.klinis) + "<h4>Poin ujian lisan &amp; pearls</h4>" + ui.body(s.pearls) + "</section>";
    }

    if (tab === "hy") {
      return head + ds.map(function (x) { return '<section class="card read"><h3><a href="#/penyakit/' + x.id + '">' + E(x.nama) + "</a> " + ui.stasePill(x.stase) + "</h3>" + ui.body(x.sec.pearls || "-") + "</section>"; }).join("");
    }

    if (tab === "dosis") {
        return head + ds.map(function (x) { return '<section class="card read"><h3><a href="#/penyakit/' + x.id + '">' + E(x.nama) + "</a> " + ui.stasePill(x.stase) + "</h3>" + ui.body(x.sec.dosis || "-") + "</section>"; }).join("");
    }
    
    if (tab === "cards") {
      var f = { stase: r.q.stase, topik: r.q.topik };
      var q = cardQueue(f);
      var due = q.due.length, fresh = q.fresh.length, total = q.total;
      var msg = due + " kartu siap diulang" + (fresh ? ", " + fresh + " kartu baru" : "") + " (total " + total + ")";
      return head + '<div class="row"><div class="grid2"><section class="card"><h3>Flashcards</h3><p class="mut">' + msg + '</p><a class="btn" href="#/review/cards/play' + CM.qs(f) + '">Mulai</a></section></div></div>';
    };
  }
})();