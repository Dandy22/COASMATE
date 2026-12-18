/* My Progress, Bookmarks, Settings, Admin */
(function () {
  var E = CM.esc,
    ui = CM.ui,
    A = CM.act;

  /* ---------- My Progress ---------- */
  CM.pages.progress = function () {
    var S = CM.S(),
      tot = CM.prog.calc(),
      acc = CM.prog.acc();
    var stases = CM.db.list("stase");
    var perStase = stases
      .map(function (s) {
        var p = CM.prog.calc(s.id);
        return (
          '<div class="li col"><b>' +
          E(s.nama) +
          "</b><small>" +
          p.pct +
          "% · baca " +
          p.read +
          "/" +
          p.readT +
          " · soal " +
          p.q +
          "/" +
          p.qT +
          " · skill " +
          p.sk +
          "/" +
          p.skT +
          "</small>" +
          ui.bar(p.pct) +
          "</div>"
        );
      })
      .join("");
    var tp = CM.prog.topics().filter(function (x) {
      return x.n >= 1;
    });
    var weak = tp.slice(0, 6);
    var dist = [0, 0, 0, 0, 0];
    CM.db.list("skills").forEach(function (k) {
      dist[((S.skills[k.id] || {}).status || 1) - 1]++;
    });
    var days = [];
    for (var i = 6; i >= 0; i--) days.push(CM.addDays(-i));
    var mx = Math.max.apply(
      null,
      days
        .map(function (d) {
          return S.act[d] || 0;
        })
        .concat([1]),
    );
    var streak = 0;
    for (var j = 0; j < 365; j++) {
      if (S.act[CM.addDays(-j)]) streak++;
      else if (j > 0) break;
      else continue;
    }
    var ex = S.exams.slice(-10);
    var line = "";
    if (ex.length > 1) {
      var W = 300,
        H = 90,
        pts = ex
          .map(function (x, k) {
            return (
              (k * (W / (ex.length - 1))).toFixed(1) +
              "," +
              (H - CM.pct(x.benar, x.n) * (H / 100)).toFixed(1)
            );
          })
          .join(" ");
      line =
        '<svg viewBox="0 0 ' +
        W +
        " " +
        H +
        '" class="line" preserveAspectRatio="none"><polyline points="' +
        pts +
        '" fill="none" stroke="var(--teal)" stroke-width="3"/></svg><small class="mut">Nilai ' +
        ex.length +
        " sesi terakhir (0–100%)</small>";
    } else line = '<p class="mut">Butuh minimal 2 sesi untuk grafik.</p>';
    return (
      '<h1>My Progress</h1><section class="hero"><div><h2>Ringkasan</h2><p>' +
      acc.n +
      " soal dijawab · " +
      (acc.n ? acc.pct + "% benar" : "belum ada") +
      " · " +
      S.cases.length +
      " kasus selesai · " +
      Object.keys(S.mastered).length +
      ' penyakit dikuasai</p><p class="mut">Streak belajar: ' +
      streak +
      " hari</p></div>" +
      ui.donut(tot.pct, "keseluruhan") +
      "</section>" +
      '<div class="grid2"><section class="card"><h3>Progres per stase</h3>' +
      perStase +
      "</section><div>" +
      '<section class="card"><h3>Topik dengan nilai terendah</h3>' +
      (weak.length
        ? weak
            .map(function (x) {
              return (
                '<a class="li" href="#/qbank' +
                CM.qs({ stase: x.stase, topik: x.topik }) +
                '"><b>' +
                E(CM.topikName(x.topik)) +
                "</b><small>" +
                x.pct +
                "% (" +
                x.b +
                "/" +
                x.n +
                ")</small>" +
                ui.bar(x.pct, x.pct < 60 ? "red" : "") +
                "</a>"
              );
            })
            .join("") + '<p class="mut">Tekan topik untuk latihan ulang.</p>'
        : '<p class="mut">Kerjakan soal untuk melihat analisis kelemahan.</p>') +
      "</section>" +
      '<section class="card"><h3>Riwayat ujian/latihan</h3>' +
      line +
      "</section></div></div>" +
      '<div class="grid2"><section class="card"><h3>Aktivitas 7 hari</h3><div class="bars7">' +
      days
        .map(function (d) {
          return (
            '<div><i style="height:' +
            Math.round(((S.act[d] || 0) / mx) * 70) +
            'px"></i><small>' +
            d.slice(8) +
            "</small></div>"
          );
        })
        .join("") +
      "</div></section>" +
      '<section class="card"><h3>Status keterampilan</h3>' +
      CM.SKST.map(function (t, i) {
        return (
          '<div class="li"><b>' + t + "</b><small>" + dist[i] + "</small></div>"
        );
      }).join("") +
      "</section></div>" +
      '<section class="card"><h3>Riwayat clinical case</h3>' +
      (S.cases
        .slice(-6)
        .reverse()
        .map(function (c) {
          var cc = CM.db.get("cases", c.id);
          return (
            '<div class="li"><b>' +
            E(cc ? cc.nama : c.id) +
            " · " +
            CM.dt(c.tgl) +
            "</b><small>" +
            c.skor +
            "/" +
            c.maks +
            "</small></div>"
          );
        })
        .join("") || '<p class="mut">Belum ada.</p>') +
      "</section>"
    );
  };
})();
