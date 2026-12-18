/* Clinical Skills Checklist + On-call Quick Guide */
(function () {
  var E = CM.esc,
    ui = CM.ui;

  /* ---------- Skills ---------- */
  CM.pages.skills = function (r) {
    var id = r.parts[1],
      S = CM.S();
    if (!id) {
      var f = r.q.stase || "",
        all = CM.db.list("skills").filter(function (k) {
          return !f || k.stase === f;
        });
      var comp = all.filter(function (k) {
        return (S.skills[k.id] || {}).status === 5;
      }).length;
      var groups = {};
      all.forEach(function (k) {
        (groups[k.stase] = groups[k.stase] || []).push(k);
      });
      return (
        '<h1>Clinical Skills Checklist</h1><p class="mut">Catat perkembangan keterampilan klinis per stase. Status <b>kompeten</b> hanya sah bila dinilai pembimbing.</p>' +
        '<div class="row"><select class="in" data-chg="skflt">' +
        CM.stOpts(f, true) +
        '</select><span class="mut">' +
        comp +
        "/" +
        all.length +
        " kompeten (" +
        CM.pct(comp, all.length) +
        "%)</span></div>" +
        ui.bar(CM.pct(comp, all.length), "grn") +
        Object.keys(groups)
          .map(function (g) {
            var st = CM.stase(g),
              gc = groups[g].filter(function (k) {
                return (S.skills[k.id] || {}).status === 5;
              }).length;
            return (
              '<section class="card"><h3>' +
              E(st ? st.nama : g) +
              ' <small class="mut">' +
              gc +
              "/" +
              groups[g].length +
              " kompeten</small></h3>" +
              groups[g]
                .map(function (k) {
                  var x = S.skills[k.id] || {},
                    sv = x.status || 1;
                  return (
                    '<a class="li" href="#/skills/' +
                    k.id +
                    '"><b>' +
                    E(k.nama) +
                    '</b><small><span class="pill st' +
                    sv +
                    '">' +
                    CM.SKST[sv - 1] +
                    "</span>" +
                    (x.jumlah ? " · " + x.jumlah + "×" : "") +
                    "</small></a>"
                  );
                })
                .join("") +
              "</section>"
            );
          })
          .join("")
      );
    }
    var k = CM.db.get("skills", id);
    if (!k)
      return ui.empty(
        'Keterampilan tidak ditemukan. <a href="#/skills">Kembali</a>',
      );
    CM.touch("skill", id);
    var key = "skill:" + id,
      x = S.skills[id] || {},
      sv = x.status || 1;
    var rows = function (t, v) {
      return v && v.length
        ? '<section class="card read"><h3>' +
            t +
            "</h3>" +
            ui.body(v) +
            "</section>"
        : "";
    };
    return (
      '<p class="crumb"><a href="#/skills">Keterampilan</a> &rsaquo; ' +
      E((CM.stase(k.stase) || {}).singkat || "") +
      "</p><h1>" +
      E(k.nama) +
      '</h1><div class="row">' +
      ui.bm(key) +
      "</div>" +
      '<section class="card"><h3>Status kompetensi saya</h3><div class="form">' +
      '<label>Status<select id="sk-st" class="in">' +
      CM.SKST.map(function (t, i) {
        return (
          '<option value="' +
          (i + 1) +
          '"' +
          (sv === i + 1 ? " selected" : "") +
          ">" +
          (i + 1) +
          ". " +
          t +
          "</option>"
        );
      }).join("") +
      "</select></label>" +
      '<label>Tanggal pelaksanaan<input id="sk-tgl" type="date" class="in" value="' +
      E(x.tgl || "") +
      '"></label>' +
      '<label>Jumlah pengalaman<input id="sk-jml" type="number" min="0" class="in" value="' +
      E(x.jumlah || 0) +
      '"></label>' +
      '<label>Pembimbing (nama/inisial)<input id="sk-pb" class="in" maxlength="40" value="' +
      E(x.pembimbing || "") +
      '"></label>' +
      '<label class="wide">Catatan pribadi<textarea id="sk-cat" class="note">' +
      E(x.catatan || "") +
      "</textarea></label></div>" +
      '<p class="mut">Status 5 (kompeten) hanya boleh dipilih setelah pembimbing menilai kamu kompeten; nama/inisial pembimbing wajib diisi.</p>' +
      '<button type="button" class="btn pri" data-act="sksave" data-id="' +
      id +
      '">Simpan</button></section>' +
      '<div class="grid2">' +
      rows("Tujuan", k.tujuan) +
      rows("Indikasi", k.indikasi) +
      rows("Kontraindikasi", k.kontra) +
      rows("Alat & bahan", k.alat) +
      "</div>" +
      rows("Langkah-langkah", k.langkah) +
      rows("Catatan & tips", k.catatan)
    );
  };
})();
