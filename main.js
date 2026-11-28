/* Adila Shofia Ramadhana — Portofolio · motion & interaksi */
(function () {
  'use strict';

  var doc = document.documentElement;
  var page = document.getElementById('page');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var isReduced = function () { return reduce.matches; };

  var PROJECTS = [
    {
      kind: '01 — Publikasi Jurnal', title: 'Analisis Usahatani Sayuran Organik',
      role: 'Penulis Utama · Mimbar Agribisnis (Sinta 3) · 2026',
      img: 'assets/img/jurnal.jpg', alt: 'Halaman artikel jurnal Analisis Usahatani Sayuran Organik di PT Orgo Organic Farm Indonesia',
      desc: 'Artikel ilmiah yang menganalisis usahatani sayuran organik di PT Orgo Organic Farm Indonesia, berangkat langsung dari pengalaman lapangan saya di perusahaan tersebut.',
      points: [
        'Terbit di Mimbar Agribisnis (Sinta 3), Vol. 12 No. 2, 2026',
        'Menganalisis biaya, penerimaan, dan kelayakan usaha melalui R/C ratio, B/C ratio, dan BEP',
        'Data primer dari observasi, wawancara, dan kuesioner; data sekunder dari catatan penjualan dan biaya'
      ],
      link: 'https://dx.doi.org/10.25157/ma.v12i2.24276', linkText: 'Baca Artikel (DOI)'
    },
    {
      kind: '02 — PKM-K', title: 'EcoFert: POC dari Residu Sayur',
      role: 'Ketua Tim · Program Kreativitas Mahasiswa · 2026',
      img: 'assets/img/pkm.jpg', alt: 'Sertifikat Pengusul Program Kreativitas Mahasiswa Universitas Muhammadiyah Malang atas nama Adila Shofia Ramadhana',
      desc: 'Proposal kewirausahaan tentang produksi dan komersialisasi pupuk organik cair dari residu sayur sebagai usaha mandiri berbasis ekonomi sirkular.',
      points: [
        'Memimpin tim hingga proposal lolos tahap evaluasi dan seleksi tingkat universitas',
        'Mengoordinasikan pembagian tugas anggota, penyusunan RAB, dan metodologi pelaksanaan',
        'Tersertifikasi sebagai Pengusul PKM 2025–2026, Universitas Muhammadiyah Malang'
      ]
    },
    {
      kind: '03 — Proyek Excel', title: 'Hospital Financial Dashboard',
      role: 'Perancang Dasbor · Microsoft Excel',
      img: 'assets/img/dashboard.jpg', alt: 'Dasbor keuangan rumah sakit di Microsoft Excel dengan slicer, grafik pasien, dan ringkasan pendapatan',
      desc: 'Dasbor interaktif untuk memantau total pendapatan, jumlah pasien, dan klaim tertunda dalam satu layar.',
      points: [
        'Slicer interaktif untuk kasir, status pembayaran, layanan, penjamin, dan poliklinik',
        'Grafik pasien per jenis layanan dan sebaran pasien per penjamin',
        'Ringkasan KPI: total pendapatan, total pasien, dan pending klaim'
      ]
    },
    {
      kind: '04 — Sertifikasi', title: 'Excel Basic to Advance',
      role: 'Peserta · MySkill Intensive Bootcamp · 2025',
      img: 'assets/img/excel.jpg', alt: 'Sertifikat MySkill Fullstack Microsoft Excel Basic to Advance atas nama Adila Shofia Ramadhana',
      desc: 'Bootcamp intensif Fullstack Microsoft Excel Basic to Advance, Batch 25, 16 Januari – 22 Februari 2025.',
      points: [
        'Pengolahan data, rumus, dan pelaporan dari dasar hingga lanjut',
        'Mendukung rekapitulasi dan pelaporan di pekerjaan operasional saya'
      ]
    },
    {
      kind: '05 — Pengabdian Masyarakat', title: 'Pengelolaan Anggaran PMM',
      role: 'Bendahara · Program Pengabdian Masyarakat · 2024',
      img: 'assets/img/pmm.jpg', alt: 'Foto bersama tim Program Pengabdian Masyarakat',
      desc: 'Mengelola total anggaran program Rp3.000.000 secara presisi dengan penyerapan dana 100% sesuai alokasi.',
      points: [
        'RAB dan LPJ selesai tiga hari sebelum tenggat waktu',
        'Arsip fisik dan digital untuk 50+ bukti transaksi, rekap kas harian 50% lebih cepat',
        'Memantau pengeluaran harian bersama seluruh koordinator divisi'
      ]
    }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Hero entrance ---------- */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { page.classList.add('is-loaded'); });
  });

  /* ---------- Reveal on scroll ---------- */
  var fmt = function (el, v) {
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    return v.toFixed(dec).replace('.', ',') + (el.getAttribute('data-suffix') || '');
  };
  var counters = $$('[data-count]');

  if ('IntersectionObserver' in window) {
    // Elemen ber-clip-path tertutup penuh dianggap tidak terlihat oleh browser,
    // jadi yang diamati adalah induknya, lalu kelasnya diteruskan ke elemen tersebut.
    var proxies = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var targets = proxies.get(e.target) || [e.target];
        targets.forEach(function (t) { t.classList.add('is-in'); });
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal]').forEach(function (el) {
      var watch = el.classList.contains('clip') ? el.parentElement : el;
      if (watch !== el) {
        if (!proxies.has(watch)) proxies.set(watch, []);
        proxies.get(watch).push(el);
      }
      io.observe(watch);
    });

    if (!isReduced()) {
      counters.forEach(function (el) { el.textContent = fmt(el, 0); });
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          countUp(e.target);
          cio.unobserve(e.target);
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  } else {
    $$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
  }

  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count'));
    var t0 = performance.now();
    var dur = 1700;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(el, to * e);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Scroll-driven: progress, chapter, parallax, timeline ---------- */
  var bar = $('.progress i');
  var chapEl = $('[data-chapter-label]');
  var chapters = $$('[data-chapter]');
  var par = $$('[data-speed]');
  var tl = $('[data-tl]');
  var tlFill = $('.tl-fill');
  var dots = $$('.tl-dot');
  var ticking = false;

  function frame() {
    ticking = false;
    var vh = window.innerHeight;
    var max = doc.scrollHeight - vh;
    var y = window.scrollY || doc.scrollTop;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    page.classList.toggle('scrolled', y > 40);

    var cur = chapters[0];
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].getBoundingClientRect().top < vh * 0.45) cur = chapters[i];
    }
    var label = cur.getAttribute('data-chapter');
    if (chapEl && chapEl.textContent !== label) chapEl.textContent = label;

    if (!isReduced()) {
      for (var j = 0; j < par.length; j++) {
        var el = par[j];
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        var d = r.top + r.height / 2 - vh / 2;
        el.style.transform = 'translate3d(0,' + (-d * parseFloat(el.getAttribute('data-speed'))).toFixed(1) + 'px,0)';
      }
    }

    if (tl) {
      var t = tl.getBoundingClientRect();
      var line = vh * 0.62;
      var tp = Math.min(1, Math.max(0, (line - t.top) / t.height));
      tlFill.style.transform = 'scaleY(' + tp.toFixed(4) + ')';
      for (var k = 0; k < dots.length; k++) {
        dots[k].classList.toggle('on', dots[k].getBoundingClientRect().top < line);
      }
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();

  reduce.addEventListener && reduce.addEventListener('change', function () {
    if (isReduced()) {
      par.forEach(function (el) { el.style.transform = ''; });
      counters.forEach(function (el) { el.textContent = fmt(el, parseFloat(el.getAttribute('data-count'))); });
      $$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
    }
  });

  /* ---------- Project rail ---------- */
  var rail = $('.rail');
  var railBar = $('.rail-progress i');
  function onRail() {
    var max = rail.scrollWidth - rail.clientWidth;
    var p = max > 0 ? rail.scrollLeft / max : 1;
    railBar.style.transform = 'scaleX(' + (0.2 + p * 0.8).toFixed(3) + ')';
  }
  rail.addEventListener('scroll', onRail, { passive: true });
  onRail();

  $$('[data-rail]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = $('.pcard', rail);
      var w = card ? card.getBoundingClientRect().width + 40 : 400;
      rail.scrollBy({ left: parseInt(btn.getAttribute('data-rail'), 10) * w, behavior: isReduced() ? 'auto' : 'smooth' });
    });
  });

  rail.addEventListener('keydown', function (e) {
    if (e.target !== rail) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      var card = $('.pcard', rail);
      var w = card ? card.getBoundingClientRect().width + 40 : 400;
      rail.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * w, behavior: isReduced() ? 'auto' : 'smooth' });
    }
  });

  // Drag-to-scroll dengan mouse (desktop)
  var drag = null;
  var dragMoved = false;
  rail.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: rail.scrollLeft };
    dragMoved = false;
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (!dragMoved && Math.abs(dx) > 6) { dragMoved = true; rail.classList.add('dragging'); }
    if (dragMoved) rail.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', function () {
    if (!drag) return;
    drag = null;
    if (dragMoved) {
      rail.classList.remove('dragging');
      var card = $('.pcard', rail);
      var w = card ? card.getBoundingClientRect().width + 40 : 400;
      rail.scrollTo({ left: Math.round(rail.scrollLeft / w) * w, behavior: isReduced() ? 'auto' : 'smooth' });
    }
  });
  rail.addEventListener('click', function (e) {
    if (dragMoved) { e.preventDefault(); e.stopPropagation(); dragMoved = false; }
  }, true);

  /* ---------- Project modal ---------- */
  var modal = $('#modal');
  var mImg = $('#modal-img');
  var lastFocus = null;
  var closing = false;

  function openProject(i) {
    var p = PROJECTS[i];
    if (!p) return;
    lastFocus = document.activeElement;
    $('#modal-kind').textContent = p.kind;
    $('#modal-title').textContent = p.title;
    $('#modal-role').textContent = p.role;
    $('#modal-desc').textContent = p.desc;
    mImg.src = p.img;
    mImg.alt = p.alt;
    var list = $('#modal-list');
    list.textContent = '';
    p.points.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      list.appendChild(li);
    });
    var link = $('#modal-link');
    if (p.link) {
      link.href = p.link;
      $('#modal-link-text').textContent = p.linkText;
      link.hidden = false;
    } else {
      link.hidden = true;
    }
    modal.classList.remove('is-closing');
    modal.hidden = false;
    document.body.classList.add('locked');
    $('#modal-close').focus({ preventScroll: true });
  }

  function closeProject() {
    if (modal.hidden || closing) return;
    var done = function () {
      closing = false;
      modal.hidden = true;
      modal.classList.remove('is-closing');
      document.body.classList.remove('locked');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    if (isReduced()) { done(); return; }
    closing = true;
    modal.classList.add('is-closing');
    setTimeout(done, 560);
  }

  $$('[data-project]').forEach(function (card) {
    card.addEventListener('click', function () { openProject(parseInt(card.getAttribute('data-project'), 10)); });
  });
  $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeProject); });
  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeProject(); return; }
    if (e.key === 'Tab') {
      var f = $$('a[href]:not([hidden]), button:not([tabindex="-1"])', modal).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Cursor & magnetic buttons (desktop only) ---------- */
  if (fine.matches && !isReduced()) {
    var cur = $('.cursor');
    var lbl = $('.cursor .lbl');
    var mx = -200, my = -200, cx = -200, cy = -200;
    var mag = null;
    var idle = true;
    page.classList.add('has-cursor');

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (idle) { cx = mx; cy = my; idle = false; cur.classList.remove('hide'); }
      var t = e.target instanceof Element ? e.target : null;
      var c = t && t.closest('[data-cursor]');
      var m = t && t.closest('[data-magnetic]');
      cur.classList.toggle('big', !!c);
      cur.classList.toggle('mag', !c && !!m);
      cur.classList.toggle('dark', !!(t && t.closest('[data-dark]')) && !c);
      if (c) lbl.textContent = c.getAttribute('data-cursor');
      if (mag && mag !== m) { mag.style.transform = ''; mag = null; }
      if (m && !isReduced()) {
        var b = m.getBoundingClientRect();
        var dx = (e.clientX - (b.left + b.width / 2)) * 0.22;
        var dy = (e.clientY - (b.top + b.height / 2)) * 0.3;
        m.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
        mag = m;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      cur.classList.add('hide');
      idle = true;
      if (mag) { mag.style.transform = ''; mag = null; }
    });

    (function loop() {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }
})();
