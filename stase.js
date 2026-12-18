/* Stase Learning Center + Disease Library + halaman detail penyakit */
(function () {
  var E = CM.esc,
    ui = CM.ui;
  var TABS = [
    ["overview", "Overview"],
    ["penyakit", "Penyakit"],
    ["pemeriksaan", "Anamnesis & Fisik"],
    ["dxdd", "Diagnosis & DD"],
    ["tata", "Tatalaksana"],
    ["algo", "Algoritma"],
    ["skills", "Keterampilan"],
    ["soal", "Bank Soal"],
    ["jaga", "Panduan Jaga"],
    ["ref", "Referensi"],
  ];

  function dCard(d) {
    var S = CM.S();
    return (
      '<a class="card dc" href="#/penyakit/' +
      d.id +
      '"><b>' +
      E(d.nama) +
      "</b><small>" +
      E((d.alias || []).join(", ")) +
      "</small><div>" +
      (S.read[d.id]
        ? '<span class="pill on">dibaca</span>'
        : '<span class="pill">belum dibaca</span>') +
      (S.mastered[d.id] ? ' <span class="pill grn">dikuasai</span>' : "") +
      (S.bm["disease:" + d.id] ? ' <span class="pill">&#9733;</span>' : "") +
      "</div></a>"
    );
  }

  CM.pages.stase = function (r) {
    var id = r.parts[1];
    if (!id) {
      return (
        '<h1>Stase & Disease Library</h1><p class="mut">13 stase kepaniteraan klinik. Pilih stase untuk membuka materi, keterampilan, soal, dan panduan jaga.</p>' +
        '<div class="grid3">' +
        CM.db
          .list("stase")
          .map(function (s) {
            var p = CM.prog.calc(s.id),
              nd = CM.db.list("diseases").filter(function (d) {
                return d.stase === s.id;
              }).length;
            return (
              '<a class="card sc" href="#/stase/' +
              s.id +
              '"><span class="pill">' +
              E(s.singkat) +
              "</span><h3>" +
              E(s.nama) +
              "</h3><small>" +
              nd +
              " materi lengkap · " +
              (s.rencana || []).length +
              " topik direncanakan</small>" +
              ui.bar(p.pct) +
              "<small>" +
              p.pct +
              "% progres</small></a>"
            );
          })
          .join("") +
        "</div>"
      );
    }
    var s = CM.stase(id);
    if (!s)
      return ui.empty('Stase tidak ditemukan. <a href="#/stase">Kembali</a>');
    var tab = r.q.tab || "overview",
      S = CM.S();
    var ds = CM.db.list("diseases").filter(function (d) {
      return d.stase === id;
    });
    var body = "";
    var det = function (d, inner) {
      return (
        '<details class="card" ' +
        (ds[0] === d ? "open" : "") +
        "><summary>" +
        E(d.nama) +
        '</summary><div class="read">' +
        inner +
        '<p><a href="#/penyakit/' +
        d.id +
        '">Buka materi lengkap &rarr;</a></p></div></details>'
      );
    };
    var nodata = ui.empty(
      'Belum ada materi lengkap untuk stase ini. Tambahkan lewat <a href="#/admin">Admin</a>.',
    );

    if (tab === "overview") {
      var have = ds
        .map(function (d) {
          return d.nama.toLowerCase();
        })
        .join("|");
      body =
        '<section class="card read"><h3>Overview</h3><p>' +
        s.overview +
        "</p><h3>Kompetensi yang harus dicapai</h3>" +
        ui.ul(s.kompetensi || []) +
        '<h3>Daftar penyakit penting</h3><div class="chips">' +
        (s.rencana || [])
          .map(function (n) {
            var m = ds.find(function (d) {
              return (
                d.nama.toLowerCase().indexOf(n.toLowerCase().split(" ")[0]) ===
                  0 ||
                n.toLowerCase().indexOf(d.nama.toLowerCase().split(" ")[0]) ===
                  0
              );
            });
            return m
              ? '<a class="chip on" href="#/penyakit/' +
                  m.id +
                  '">' +
                  E(n) +
                  "</a>"
              : '<span class="chip off" title="Materi belum ditulis — tambahkan lewat Admin">' +
                  E(n) +
                  "</span>";
          })
          .join("") +
        '</div><p class="mut">Chip biru = materi lengkap tersedia. Chip pudar = rencana pengembangan.</p></section>';
      void have;
    } else if (tab === "penyakit") {
      body = ds.length
        ? '<div class="grid2">' + ds.map(dCard).join("") + "</div>"
        : nodata;
    } else if (tab === "pemeriksaan") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(
                d,
                "<h4>Anamnesis</h4>" +
                  ui.body(x.anamnesis || "-") +
                  "<h4>Pemeriksaan fisik</h4>" +
                  ui.body(x.fisik || "-") +
                  "<h4>Pemeriksaan penunjang</h4>" +
                  ui.body(x.penunjang || "-"),
              );
            })
            .join("")
        : nodata;
    } else if (tab === "dxdd") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(
                d,
                "<h4>Diagnosis</h4>" +
                  ui.body(x.diagnosis || "-") +
                  "<h4>Diagnosis banding</h4>" +
                  ui.table(["DD", "Pembeda"], x.dd || []),
              );
            })
            .join("")
        : nodata;
    } else if (tab === "tata") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(
                d,
                "<h4>Tatalaksana</h4>" + ui.body(x.tatalaksana || "-"),
              );
            })
            .join("")
        : nodata;
    } else if (tab === "algo") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(
                d,
                "<h4>Algoritma tatalaksana</h4>" + ui.flow(x.algo || []),
              );
            })
            .join("")
        : nodata;
    } else if (tab === "skills") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(d, "<h4>Keterampilan</h4>" + ui.body(x.skills || "-"));
            })
            .join("")
        : nodata;
    } else if (tab === "soal") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(d, "<h4>Bank soal</h4>" + ui.body(x.soal || "-"));
            })
            .join("")
        : nodata;
    } else if (tab === "jaga") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(d, "<h4>Panduan jaga</h4>" + ui.body(x.jaga || "-"));
            })
            .join("")
        : nodata;
    } else if (tab === "ref") {
      body = ds.length
        ? ds
            .map(function (d) {
              var x = d.sec;
              return det(d, "<h4>Referensi</h4>" + ui.body(x.ref || "-"));
            })
            .join("")
        : nodata;
    }

    return (
      '<p class="crumb"><a href="#/stase">Stase & Disease Library</a> &rsaquo; ' +
      E(s.nama) +
      "</p><h1>" +
      E(s.nama) +
      '</h1><div class="row">' +
      ui.tabs(TABS, tab, "#/stase/" + s.id) +
      "</div>" +
      body
    );
  };
})();
