/* Question Bank: mode latihan & ujian. Sesi disimpan di localStorage (S.session) sehingga aman saat refresh. */
(function () {
  var E = CM.esc,
    ui = CM.ui,
    A = CM.act,
    L = ["A", "B", "C", "D", "E"],
    TK = ["", "Mudah", "Sedang", "Sulit"];
  var JENIS = [
    "MCQ",
    "Vignette",
    "Diagnosis",
    "Diagnosis banding",
    "Lab",
    "EKG",
    "Radiologi",
    "Tatalaksana",
    "Emergency",
  ];
  var nl = function (t) {
    return E(t).replace(/\n/g, "<br>");
  };
  var qOf = function (id) {
    return CM.db.get("questions", id);
  };

  function filt(f) {
    return CM.db.list("questions").filter(function (q) {
      return (
        (!f.stase || q.stase === f.stase) &&
        (!f.topik || q.topik === f.topik) &&
        (!f.tk || String(q.tingkat) === String(f.tk)) &&
        (!f.jns || q.jenis === f.jns)
      );
    });
  }
  function record(q, ok) {
    var S = CM.S(),
      st = S.q[q.id] || { b: 0, s: 0 };
    if (ok) st.b++;
    else st.s++;
    st.last = ok;
    st.t = Date.now();
    S.q[q.id] = st;
    CM.log();
  }
  function reviewHtml(q, c) {
    return (
      '<div class="opts">' +
      q.opsi
        .map(function (o, i) {
          return (
            '<div class="opt ' +
            (i === q.kunci ? "ok" : i === c ? "bad" : "") +
            '"><b>' +
            L[i] +
            "</b><div>" +
            E(o) +
            '<small class="ex">' +
            (i === q.kunci
              ? "&#10004; Benar. "
              : i === c
                ? "&#10008; Pilihanmu. "
                : "") +
            E((q.jelas || [])[i] || "") +
            "</small></div></div>"
          );
        })
        .join("") +
      "</div>" +
      (q.ref ? '<p class="mut">Referensi: ' + E(q.ref) + "</p>" : "")
    );
  }
  function badges(q) {
    return (
      '<div class="chips"><span class="pill">' +
      E((CM.stase(q.stase) || {}).singkat || "") +
      '</span><span class="pill">' +
      E(q.jenis) +
      '</span><span class="pill">' +
      TK[q.tingkat] +
      '</span><span class="pill">' +
      E(CM.topikName(q.topik)) +
      "</span></div>"
    );
  }

  CM.pages.qbank = function (r) {
    var S = CM.S(),
      s = S.session;
    if (s && s.done) return resultPage(s);
    if (s) return s.mode === "ujian" ? examPage(s) : practicePage(s);
    return setupPage(r);
  };

  /* ---------- setup ---------- */
  function setupPage(r) {
    var f = {
        stase: r.q.stase || "",
        topik: r.q.topik || "",
        tk: r.q.tk || "",
        jns: r.q.jns || "",
      },
      S = CM.S();
    var base = CM.db.list("questions").filter(function (q) {
      return !f.stase || q.stase === f.stase;
    });
    var tps = [];
    base.forEach(function (q) {
      if (tps.indexOf(q.topik) < 0) tps.push(q.topik);
    });
    var n = filt(f).length;
    var hist = S.exams.slice(-5).reverse();
    return (
      '<h1>Question Bank</h1><p class="mut">Latihan: feedback &amp; pembahasan langsung. Ujian: timer, navigasi nomor, tandai review, nilai di akhir.</p>' +
      '<section class="card"><div class="form">' +
      '<label>Stase<select id="qb-st" class="in" data-chg="qflt">' +
      CM.stOpts(f.stase, true) +
      "</select></label>" +
      '<label>Topik<select id="qb-tp" class="in" data-chg="qflt"><option value="">Semua topik</option>' +
      tps
        .map(function (t) {
          return (
            '<option value="' +
            E(t) +
            '"' +
            (t === f.topik ? " selected" : "") +
            ">" +
            E(CM.topikName(t)) +
            "</option>"
          );
        })
        .join("") +
      "</select></label>" +
      '<label>Tingkat kesulitan<select id="qb-tk" class="in" data-chg="qflt"><option value="">Semua</option>' +
      [1, 2, 3]
        .map(function (i) {
          return (
            '<option value="' +
            i +
            '"' +
            (String(i) === f.tk ? " selected" : "") +
            ">" +
            TK[i] +
            "</option>"
          );
        })
        .join("") +
      "</select></label>" +
      '<label>Jenis soal<select id="qb-jn" class="in" data-chg="qflt"><option value="">Semua</option>' +
      JENIS.map(function (j) {
        return (
          "<option" + (j === f.jns ? " selected" : "") + ">" + j + "</option>"
        );
      }).join("") +
      "</select></label>" +
      '</div><p class="mut">Jumlah soal: ' +
      n +
      "</p>" +
      '<div class="grid2"><section class="card"><h3>Mulai latihan</h3><p class="mut">Feedback &amp; pembahasan langsung.</p>' +
      (n
        ? '<a class="btn" href="#/qbank' + CM.qs(f) + '&mode=latihan">Mulai</a>'
        : '<p class="mut">Tidak ada soal dengan filter ini.</p>') +
      '</section><section class="card"><h3>Mulai ujian</h3><p class="mut">Timer, navigasi nomor, tandai review, nilai di akhir.</p>' +
      (n
        ? '<a class="btn" href="#/qbank' + CM.qs(f) + '&mode=ujian">Mulai</a>'
        : '<p class="mut">Tidak ada soal dengan filter ini.</p>') +
      "</section></div></section>" +
      '<section class="card"><h3>Riwayat ujian/latihan</h3>' +
      (hist.length
        ? hist
            .map(function (x) {
              return (
                '<div class="li"><b>' +
                E(x.mode === "ujian" ? "Ujian" : "Latihan") +
                "</b><small>" +
                CM.ymd(x.t) +
                " · " +
                x.n +
                " soal · Skor " +
                x.pct +
                "%</small></div>"
              );
            })
            .join("")
        : '<p class="mut">Belum ada riwayat ujian/latihan.</p>') +
      "</section>"
    );
  }
})();
