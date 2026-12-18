/* Drug Reference + Drug Dose Calculator */
(function () {
  var E = CM.esc,
    ui = CM.ui;
  var KAT = [
    "Antibiotik",
    "Analgesik & antipiretik",
    "Antihipertensi",
    "Antidiabetik",
    "Kardiovaskular",
    "Saluran cerna",
    "Respirasi",
    "Kortikosteroid",
    "Antikoagulan & antiplatelet",
    "Neurologi",
    "Psikiatri",
    "Anestesi",
    "Obstetri & ginekologi",
    "Pediatri",
    "Cairan & elektrolit",
    "Emergensi",
  ];
  CM.DRUG_KAT = KAT;

  function field(t, v) {
    return v ? "<tr><th>" + t + "</th><td>" + v + "</td></tr>" : "";
  }

  CM.pages.drugs = function (r) {
    var id = r.parts[1];
    if (id === "calc") return calcPage(r.q.obat);
    if (!id) {
      var kat = r.q.kat || "",
        st = r.q.stase || "";
      var list = CM.db
        .list("drugs")
        .filter(function (d) {
          return (
            (!kat || d.kategori === kat) &&
            (!st || (d.stase || []).indexOf(st) > -1)
          );
        })
        .sort(function (a, b) {
          return a.nama.localeCompare(b.nama);
        });
      return (
        '<h1>Drug Reference</h1><div class="callout amb">Rujukan belajar. Selalu verifikasi dosis, sediaan, indikasi, kontraindikasi, dan instruksi dokter sebelum memberi obat.</div>' +
        '<div class="row"><input class="in grow" placeholder="Cari nama generik, golongan, indikasi..." data-inp="drf"><select class="in" data-chg="drnav" id="dr-kat"><option value="">Semua golongan</option>' +
        KAT.map(function (k) {
          return (
            "<option" + (k === kat ? " selected" : "") + ">" + k + "</option>"
          );
        }).join("") +
        '</select><select class="in" data-chg="drnav" id="dr-st">' +
        CM.stOpts(st, true) +
        '</select><a class="btn pri" href="#/drugs/calc">Kalkulator dosis</a></div>' +
        '<section class="card" id="drlist">' +
        (list
          .map(function (d) {
            return (
              '<a class="li dr" data-s="' +
              E(
                (
                  d.nama +
                  " " +
                  d.golongan +
                  " " +
                  d.kategori +
                  " " +
                  CM.strip(d.indikasi || "")
                ).toLowerCase(),
              ) +
              '" href="#/drugs/' +
              d.id +
              '"><b>' +
              E(d.nama) +
              "</b><small>" +
              E(d.golongan) +
              " · " +
              E(d.kategori) +
              "</small></a>"
            );
          })
          .join("") || '<p class="mut">Tidak ada obat dengan filter ini.</p>') +
        "</section>"
      );
    }
    var d = CM.db.get("drugs", id);
    if (!d)
      return ui.empty('Obat tidak ditemukan. <a href="#/drugs">Kembali</a>');
    CM.touch("drug", id);
    var key = "drug:" + id;
    return (
      '<p class="crumb"><a href="#/drugs">Drug reference</a> &rsaquo; ' +
      E(d.kategori) +
      "</p><h1>" +
      E(d.nama) +
      '</h1><div class="row">' +
      ui.bm(key) +
      (d.calc
        ? '<a class="btn pri" href="#/drugs/calc' +
          CM.qs({ obat: id }) +
          '">Hitung dosis</a>'
        : "") +
      "</div>" +
      '<div class="callout amb">Verifikasi dosis dengan sumber terbaru &amp; instruksi dokter. ' +
      (d.verifikasi ? E(d.verifikasi) : "") +
      "</div>" +
      '<section class="card read"><table class="kv"><tbody>' +
      field("Nama generik", E(d.nama)) +
      field("Golongan", E(d.golongan)) +
      field("Mekanisme kerja", d.mekanisme) +
      field("Indikasi", d.indikasi) +
      field("Dosis dewasa", d.dewasa) +
      field("Dosis anak", d.anak) +
      field("Rute", d.rute) +
      field("Frekuensi", d.frekuensi) +
      field("Durasi terapi", d.durasi) +
      field("Dosis maksimum", d.maks) +
      field("Kontraindikasi", d.kontra) +
      field("Efek samping", d.efek) +
      field("Interaksi obat", d.interaksi) +
      field("Gangguan ginjal/hati", d.organ) +
      field("Kehamilan & menyusui", d.hamil) +
      field("Monitoring", d.monitoring) +
      field("Referensi", d.ref) +
      "</tbody></table></section>" +
      '<section class="card"><h3>Terkait</h3><div class="chips">' +
      CM.db
        .list("diseases")
        .filter(function (x) {
          return (d.rel || []).indexOf(x.id) > -1;
        })
        .map(function (x) {
          return (
            '<a class="chip" href="#/penyakit/' +
            x.id +
            '">' +
            E(x.nama) +
            "</a>"
          );
        })
        .join("") +
      "</div></section>"
    );
  };

  function calcPage(obat) {
    var d = obat ? CM.db.get("drugs", obat) : null;
    var head =
      '<h1>Kalkulator dosis obat</h1><div class="callout amb">Hitung dosis berdasarkan berat badan, luas permukaan tubuh, atau fungsi ginjal. Selalu verifikasi dosis dengan sumber terbaru &amp; instruksi dokter.</div>';
    var picker =
      '<section class="card"><label>Obat<select class="in" data-chg="drcalc" id="dc-obat"><option value="">— pilih obat —</option>' +
      CM.db
        .list("drugs")
        .filter(function (x) {
          return x.calc;
        })
        .map(function (x) {
          return (
            '<option value="' +
            x.id +
            '"' +
            (d && d.id === x.id ? " selected" : "") +
            ">" +
            E(x.nama) +
            "</option>"
          );
        })
        .join("") +
      "</select></label></section>";
    if (!d)
      return (
        head + picker + '<p class="mut">Pilih obat untuk menghitung dosis.</p>'
      );
    var body =
      '<section class="card"><h3>' +
      E(d.nama) +
      "</h3><p>" +
      E(d.golongan) +
      " · " +
      E(d.kategori) +
      "</p>" +
      (d.calc.deskripsi ? "<p>" + E(d.calc.deskripsi) + "</p>" : "") +
      '<div class="row"><label>Berat badan (kg)<input type="number" class="in" data-inp="drcalc" id="dc-bb" value="' +
      (d.calc.bb || "") +
      '"></label>' +
      '<label>Luas permukaan tubuh (m²)<input type="number" step="0.01" class="in" data-inp="drcalc" id="dc-lpt" value="' +
      (d.calc.lpt || "") +
      '"></label>' +
      '<label>Fungsi ginjal (ml/menit)<input type="number" class="in" data-inp="drcalc" id="dc-gfr" value="' +
      (d.calc.gfr || "") +
      '"></label></div>' +
      '<div class="row"><label>Dosis per kg (mg/kg)<input type="number" class="in" data-inp="drcalc" id="dc-dosis" value="' +
      (d.calc.dosis || "") +
      '"></label>' +
      '<label>Dosis per m² (mg/m²)<input type="number" class="in" data-inp="drcalc" id="dc-dosislpt" value="' +
      (d.calc.dosislpt || "") +
      '"></label>' +
      '<label>Dosis total (mg)<input type="number" class="in" data-inp="drcalc" id="dc-total" value="' +
      (d.calc.total || "") +
      '"></label></div>' +
      '<div class="row"><label>Frekuensi (x/hari)<input type="number" class="in" data-inp="drcalc" id="dc-freq" value="' +
      (d.calc.freq || "") +
      '"></label>' +
      '<label>Durasi terapi (hari)<input type="number" class="in" data-inp="drcalc" id="dc-durasi" value="' +
      (d.calc.durasi || "") +
      '"></label>' +
      '<label>Dosis maksimum (mg)<input type="number" class="in" data-inp="drcalc" id="dc-maks" value="' +
      (d.calc.maks || "") +
      '"></label></div>' +
      '<div class="row"><button type="button" class="btn pri" data-act="drcalc">Hitung dosis</button><button type="button" class="btn" data-act="drcalcreset">Reset</button></div>' +
      '<div class="callout amb" id="dc-hasil"></div></section>';
    return head + picker + body;
  }
})();
