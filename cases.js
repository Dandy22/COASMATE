/* Clinical Case Simulation: kasus bertahap (anamnesis -> penunjang -> diagnosis -> tatalaksana) */
(function () {
  var E = CM.esc,
    ui = CM.ui,
    A = CM.act,
    LV = ["", "Mudah", "Sedang", "Sulit"];
  // shortcut: sesi kasus hanya di memori (hilang saat refresh); hasil akhir disimpan ke riwayat.
  var cs = null;

  CM.pages.cases = function (r) {
    var id = r.parts[1],
      S = CM.S();
    if (!id) {
      cs = null;
      return (
        '<h1>Clinical Case Simulation</h1><p class="mut">Latih clinical reasoning langkah demi langkah. Pilih semua opsi yang tepat; opsi salah mengurangi skor.</p>' +
        '<div class="grid2">' +
        CM.db
          .list("cases")
          .map(function (c) {
            var h = S.cases.filter(function (x) {
                return x.id === c.id;
              }),
              best = h.length
                ? Math.max.apply(
                    null,
                    h.map(function (x) {
                      return CM.pct(x.skor, x.maks);
                    }),
                  )
                : null;
            return (
              '<a class="card sc" href="#/cases/' +
              c.id +
              '">' +
              ui.stasePill(c.stase) +
              ' <span class="pill">' +
              LV[c.tingkat] +
              "</span><h3>" +
              E(c.nama) +
              '</h3><p class="mut">' +
              E(c.ringkas) +
              "</p><small>" +
              (best == null ? "Belum dicoba" : "Skor terbaik " + best + "%") +
              "</small></a>"
            );
          })
          .join("") +
        "</div>"
      );
    }
    var c = CM.db.get("cases", id);
    if (!c)
      return ui.empty('Kasus tidak ditemukan. <a href="#/cases">Kembali</a>');
    if (!cs || cs.id !== id)
      cs = { id: id, st: 0, sel: [], sub: false, scores: [], log: [] };
    var done = cs.st >= c.tahap.length;
    var logHtml = cs.log
      .map(function (l) {
        return (
          '<div class="callout grn"><b>' +
          E(l.judul) +
          " (" +
          l.skor +
          "/" +
          l.maks +
          ")</b><br>" +
          l.hasil +
          "</div>"
        );
      })
      .join("");
    var head =
      '<p class="crumb"><a href="#/cases">Kasus</a> &rsaquo; ' +
      E(c.nama) +
      "</p><h1>" +
      E(c.nama) +
      "</h1>";
    var intro =
      '<section class="card read"><h3>Skenario</h3><p>' +
      c.skenario +
      "</p></section>";
    if (done) {
      var tot = cs.scores.reduce(function (a, b) {
          return a + b;
        }, 0),
        mx = c.tahap.reduce(function (a, t) {
          return (
            a +
            t.opsi.filter(function (o) {
              return o.ok;
            }).length
          );
        }, 0);
      return (
        head +
        intro +
        logHtml +
        '<section class="card read"><h3>Skor akhir: ' +
        tot +
        "/" +
        mx +
        " (" +
        CM.pct(tot, mx) +
        "%)</h3><h4>Diagnosis &amp; clinical reasoning</h4>" +
        ui.body(c.pembahasan) +
        "<h4>Referensi</h4>" +
        ui.ul((c.ref || []).map(E)) +
        '<div class="row"><button type="button" class="btn pri" data-act="cretry">Ulangi kasus</button><a class="btn" href="#/cases">Kasus lain</a>' +
        (c.topik
          ? '<a class="btn" href="#/penyakit/' +
            c.topik +
            '">Buka materi penyakit</a>'
          : "") +
        "</div></section>"
      );
    }
    var t = c.tahap[cs.st];
    var opts = t.opsi
      .map(function (o, i) {
        var picked = cs.sel.indexOf(i) > -1,
          cls = "";
        if (cs.sub) cls = o.ok ? (picked ? "ok" : "miss") : picked ? "bad" : "";
        return (
          '<button type="button" class="opt ' +
          (picked && !cs.sub ? "sel " : "") +
          cls +
          '" ' +
          (cs.sub ? "disabled" : 'data-act="cpick" data-i="' + i + '"') +
          "><b>" +
          (picked ? "&#9745;" : "&#9744;") +
          "</b><div>" +
          E(o.t) +
          (cs.sub
            ? '<small class="ex">' +
              (o.ok
                ? picked
                  ? "&#10004; Tepat. "
                  : "Seharusnya dipilih. "
                : picked
                  ? "&#10008; Kurang tepat. "
                  : "") +
              E(o.fb || "") +
              "</small>"
            : "") +
          "</div></button>"
        );
      })
      .join("");
    return (
      head +
      intro +
      logHtml +
      '<section class="card"><p class="mut">Tahap ' +
      (cs.st + 1) +
      " dari " +
      c.tahap.length +
      "</p><h3>" +
      E(t.judul) +
      '</h3><p class="read">' +
      (t.info || "") +
      "</p><p><b>" +
      E(t.tanya) +
      '</b></p><div class="opts">' +
      opts +
      "</div>" +
      (cs.sub
        ? '<p class="mut">Skor tahap ini: ' +
          cs.scores[cs.st] +
          "/" +
          t.opsi.filter(function (o) {
            return o.ok;
          }).length +
          "</p>"
        : '<button type="button" class="btn pri" data-act="csub">Kirim jawaban</button>') +
      "</section>"
    );
  };
})();
