/* Dashboard + My Rotation */
(function () {
  var E = CM.esc,
    ui = CM.ui;

  function link(href, name, sub) {
    return (
      '<a class="li" href="' +
      href +
      '"><b>' +
      E(name) +
      "</b>" +
      (sub ? "<small>" + E(sub) + "</small>" : "") +
      "</a>"
    );
  }

  CM.pages.dashboard = function () {
    var S = CM.S(),
      u = S.user,
      act = u.stase && CM.stase(u.stase);
    var tot = CM.prog.calc(),
      acc = CM.prog.acc(),
      h = new Date().getHours();
    var sal =
      h < 11
        ? "Selamat pagi"
        : h < 15
          ? "Selamat siang"
          : h < 18
            ? "Selamat sore"
            : "Selamat malam";

    var setup = u.nama
      ? ""
      : '<section class="card"><h3>Mulai di sini</h3><p class="mut">Isi nama dan stase yang sedang kamu jalani agar dashboard menyesuaikan.</p>' +
        '<div class="row"><input id="su-nama" class="in" placeholder="Nama kamu" maxlength="40"><select id="su-stase" class="in">' +
        CM.stOpts(u.stase) +
        '</select><button type="button" class="btn pri" data-act="setup">Simpan</button></div></section>';

    var last = u.last && CM.keyInfo(u.last.t + ":" + u.last.id);
    var pool = CM.db.list("diseases").filter(function (d) {
      return !S.read[d.id];
    });
    var recs = pool
      .filter(function (d) {
        return d.stase === u.stase;
      })
      .concat(
        pool.filter(function (d) {
          return d.stase !== u.stase;
        }),
      )
      .slice(0, 4);
    var weak = CM.prog.topics().filter(function (x) {
      return x.n >= 2 && x.pct < 70;
    })[0];

    var stases = CM.db
      .list("stase")
      .slice()
      .sort(function (a, b) {
        return (b.id === u.stase) - (a.id === u.stase);
      });
    var perStase = stases
      .map(function (s) {
        var p = CM.prog.calc(s.id);
        return (
          '<a class="li" href="#/stase/' +
          s.id +
          '"><b>' +
          E(s.nama) +
          (s.id === u.stase ? ' <span class="pill on">aktif</span>' : "") +
          "</b><small>" +
          p.pct +
          "%</small>" +
          ui.bar(p.pct) +
          "</a>"
        );
      })
      .join("");

    var pending = CM.db
      .list("skills")
      .filter(function (k) {
        return (
          (!u.stase || k.stase === u.stase) &&
          (S.skills[k.id] || {}).status !== 5
        );
      })
      .slice(0, 6);
    var exams = S.exams.slice(-5).reverse();
    var favs = Object.keys(S.bm)
      .filter(function (k) {
        return S.bm[k].fav;
      })
      .map(CM.keyInfo)
      .filter(Boolean)
      .slice(0, 6);
    var jaga = CM.db
      .list("oncall")
      .filter(function (o) {
        return o.stase === "umum" || o.stase === u.stase;
      })
      .slice(0, 8);

    return (
      '<section class="hero"><div><p class="eyebrow">' +
      sal +
      "</p><h1>Halo" +
      (u.nama ? ", " + E(u.nama) : "") +
      "</h1>" +
      "<p>" +
      (act
        ? "Stase aktif: <b>" +
          E(act.nama) +
          "</b>. Materi, checklist, soal, dan panduan jaga stase ini diprioritaskan."
        : 'Belum memilih stase. Pilih di <a href="#/rotation">My Rotation</a> agar rekomendasi lebih relevan.') +
      "</p>" +
      '<div class="row">' +
      (last
        ? '<a class="btn pri" href="' +
          last.href +
          '">Lanjutkan: ' +
          E(last.name) +
          "</a>"
        : '<a class="btn pri" href="#/stase">Mulai belajar</a>') +
      '<a class="btn" href="#/oncall">Panduan jaga</a></div></div>' +
      ui.donut(tot.pct, "progres belajar") +
      "</section>" +
      setup +
      '<section class="grid4"><div class="stat"><b>' +
      acc.n +
      "</b><small>Soal dikerjakan</small></div>" +
      '<div class="stat"><b>' +
      (acc.n ? acc.pct + "%" : "–") +
      "</b><small>Jawaban benar</small></div>" +
      '<div class="stat"><b>' +
      tot.read +
      "/" +
      tot.readT +
      "</b><small>Penyakit dibaca</small></div>" +
      '<div class="stat"><b>' +
      tot.sk +
      "/" +
      tot.skT +
      "</b><small>Keterampilan kompeten</small></div></section>" +
      '<div class="grid2"><section class="card"><h3>Continue learning</h3>' +
      (last
        ? link(last.href, last.name, last.label)
        : '<p class="mut">Belum ada materi yang dibuka.</p>') +
      "</section><section class='card'><h3>Materi direkomendasikan</h3>" +
      (recs.length
        ? recs.map(dCard).join("")
        : '<p class="mut">Semua materi sudah dibaca.</p>') +
      "</section></div>" +
      '<div class="grid2"><section class="card"><h3>Materi per stase</h3>' +
      perStase +
      "</section><section class='card'><h3>Keterampilan pending</h3>" +
      (pending.length
        ? pending
            .map(function (k) {
              return link("#/skills/" + k.id, k.nama, CM.stase(k.stase).nama);
            })
            .join("")
        : '<p class="mut">Semua keterampilan sudah kompeten.</p>') +
      "</section></div>" +
      '<div class="grid2"><section class="card"><h3>Soal terakhir</h3>' +
      (exams.length
        ? exams
            .map(function (e) {
              return link("#/exam/" + e.id, e.name, e.date);
            })
            .join("")
        : '<p class="mut">Belum ada soal dikerjakan.</p>') +
      "</section><section class='card'><h3>Materi favorit</h3>" +
      (favs.length
        ? favs
            .map(function (x) {
              return link("#/" + x.type + "/" + x.id, x.name, x.label);
            })
            .join("")
        : '<p class="mut">Belum ada materi favorit.</p>') +
      "</section></div>" +
      '<section class="card"><h3>Panduan jaga</h3>' +
      (jaga.length
        ? jaga
            .map(function (o) {
              return link("#/oncall/" + o.id, o.nama, CM.stase(o.stase).nama);
            })
            .join("")
        : '<p class="mut">Belum ada panduan jaga.</p>') +
      "</section>"
    );
  };
})();
