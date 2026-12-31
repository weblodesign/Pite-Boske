/* Sarajevske pite Boske: demo. Čist JavaScript, bez biblioteka.
   Podaci iz forme se nigde ne šalju i ne čuvaju. */

/* ---------- Podešavanja koja se lako menjaju ---------- */
const BESPLATNA_DOSTAVA_KG = 3;   // od koliko kg pita je dostava besplatna
const POPUST_KG = 5;              // od koliko kg pita važi popust
const POPUST_PROCENAT = 10;       // popust u procentima, samo na pite koje se mere na kg
const OTVARA_H = 6;               // početak radnog vremena
const ZATVARA_H = 14;             // kraj radnog vremena
const KORAK_KG = 0.5;             // korak za pite u porudžbini
const KORAK_TERMINA_MIN = 30;     // razmak između ponuđenih termina
const TELEFON = '+381611331155';
const ZONA = 'Europe/Belgrade';

(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mirno = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Formatiranje ---------- */
  const rsd = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' RSD';
  const broj = n => String(n).replace('.', ',');
  const kolicina = (n, jedinica) => broj(n) + (jedinica === 'kg' ? ' kg' : ' kom.');
  const dvoc = n => String(n).padStart(2, '0');

  /* ---------- Vreme u Kragujevcu, bez obzira na zonu posetioca ---------- */
  function sada() {
    const d = {};
    new Intl.DateTimeFormat('en-CA', {
      timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date()).forEach(p => { d[p.type] = p.value; });
    const datum = `${d.year}-${d.month}-${d.day}`;
    return { datum, dan: danUNedelji(datum), minuti: Number(d.hour) * 60 + Number(d.minute) };
  }
  function danUNedelji(iso) {           // 0 = nedelja, 6 = subota
    return new Date(iso + 'T12:00:00Z').getUTCDay();
  }

  /* ---------- Placeholder kada slika ne postoji ---------- */
  function placeholder(okvir) {
    if (okvir.classList.contains('nema-sliku')) return;
    okvir.classList.add('nema-sliku');
    const p = document.createElement('div');
    p.className = 'zamena';
    p.innerHTML = '<svg aria-hidden="true"><use href="#spirala"/></svg><p><strong></strong><span></span></p>';
    $('strong', p).textContent = (okvir.dataset.folder || 'img') + '/' + okvir.dataset.fajl;
    $('span', p).textContent = okvir.dataset.dim + ' px';
    okvir.append(p);
  }
  $$('.slika').forEach(okvir => {
    const img = $('img', okvir);
    img.addEventListener('error', () => placeholder(okvir));
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) placeholder(okvir);
  });

  /* ---------- Snimci: pušta ih posetilac, jedan po jedan ---------- */
  const snimci = $$('.snimak video');
  snimci.forEach(v => {
    const okvir = v.parentElement;
    const dugme = document.createElement('button');
    dugme.type = 'button';
    dugme.className = 'snimak__pusti';
    dugme.setAttribute('aria-label', 'Pusti snimak: ' + v.getAttribute('aria-label'));
    dugme.innerHTML = '<svg aria-hidden="true"><use href="#pusti"/></svg>';
    v.controls = false;
    okvir.append(dugme);
    dugme.addEventListener('click', () => { v.controls = true; dugme.hidden = true; v.currentTime = 0; v.play(); v.focus(); });
    v.addEventListener('play', () => snimci.forEach(d => { if (d !== v) d.pause(); }));

    const nema = () => {                // fajl još nije dodat: placeholder sa linkom ka Reelsu
      if (okvir.classList.contains('nema-sliku')) return;
      placeholder(okvir);
      v.hidden = true;
      dugme.remove();
      const a = document.createElement('a');
      a.className = 'dugme dugme--svetlo snimak__reel';
      a.href = okvir.dataset.reel; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'Pogledajte na Instagramu';
      okvir.append(a);
    };
    v.addEventListener('error', nema);
    if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) nema();
  });

  /* ---------- Header i meni ---------- */
  const zaglavlje = $('#zaglavlje');
  const hamburger = $('.hamburger');
  const meni = $('#meni');
  const ostatak = [$('main'), $('.podnozje'), $('.donja-traka')];

  function postaviMeni(otvoren) {
    hamburger.setAttribute('aria-expanded', String(otvoren));
    document.documentElement.classList.toggle('meni-otvoren', otvoren);
    ostatak.forEach(el => { el.inert = otvoren; });
  }
  hamburger.addEventListener('click', () => postaviMeni(hamburger.getAttribute('aria-expanded') !== 'true'));
  meni.addEventListener('click', e => { if (e.target.closest('a')) postaviMeni(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
      postaviMeni(false);
      hamburger.focus();
    }
  });
  matchMedia('(min-width: 1000px)').addEventListener('change', () => postaviMeni(false));

  /* ---------- Strana „u izradi“ ---------- */
  const naslovIzrade = $('#izrada-naslov');
  if (naslovIzrade) {
    const naslovi = {
      'cenovnik': 'Cenovnik je u izradi',
      'o-nama': 'Stranica O\u00A0nama je u izradi',
      'galerija': 'Galerija je u izradi',
      'za-slavlja': 'Stranica Za\u00A0slavlja je u izradi',
      'kontakt': 'Stranica Kontakt je u izradi'
    };
    const strana = new URLSearchParams(location.search).get('strana');
    if (Object.hasOwn(naslovi, strana)) {
      naslovIzrade.textContent = naslovi[strana];
      document.title = naslovi[strana] + ' | Sarajevske pite Boske';
      $(`[data-strana="${strana}"]`).setAttribute('aria-current', 'page');
    }
  }

  /* ---------- Skrol: header, parallax ---------- */
  const paralaksa = $('[data-paralaksa]');
  const hero = $('#hero');

  let zakazano = false;
  function naSkrol() {
    zakazano = false;
    const y = scrollY;
    zaglavlje.classList.toggle('je-manji', y > 40);
    if (mirno.matches) {
      if (paralaksa) paralaksa.style.transform = '';
      return;
    }
    if (paralaksa && y < hero.offsetHeight + 100) {
      paralaksa.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
    }
  }
  const zakaziSkrol = () => { if (!zakazano) { zakazano = true; requestAnimationFrame(naSkrol); } };
  addEventListener('scroll', zakaziSkrol, { passive: true });
  addEventListener('resize', zakaziSkrol, { passive: true });
  mirno.addEventListener('change', zakaziSkrol);
  naSkrol();

  /* ---------- Ulazak elemenata ---------- */
  function kadUdje(elementi, radnja, prag = 0.15) {
    const io = new IntersectionObserver(unosi => unosi.forEach(u => {
      if (u.isIntersecting) { io.unobserve(u.target); radnja(u.target); }
    }), { threshold: prag });
    elementi.forEach(el => io.observe(el));
  }
  kadUdje($$('.stavke'), el => el.classList.add('je-usao'));

  /* ---------- Brojač ---------- */
  if (!mirno.matches) {
    const brojevi = $$('[data-broj]');
    brojevi.forEach(el => {
      const cilj = document.createElement('span');
      cilj.className = 'samo-citac';
      cilj.textContent = el.textContent;
      const vidljivo = document.createElement('span');
      vidljivo.setAttribute('aria-hidden', 'true');
      vidljivo.textContent = '0' + (el.dataset.sufiks || '');
      el.replaceChildren(cilj, vidljivo);
    });
    kadUdje(brojevi, el => {
      const cilj = Number(el.dataset.broj), sufiks = el.dataset.sufiks || '', izlaz = el.lastElementChild;
      const pocetak = performance.now(), trajanje = 800;
      (function korak(t) {
        const p = Math.min(1, Math.max(0, (t - pocetak) / trajanje));
        izlaz.textContent = Math.round(cilj * (1 - Math.pow(1 - p, 3))) + sufiks;
        if (p < 1) requestAnimationFrame(korak);
      })(pocetak);
    }, 0.6);
  }

  /* ---------- Sve ispod postoji samo na početnoj ---------- */
  if (!hero) return;

  /* ---------- Otvoreno / zatvoreno ---------- */
  const status = $('#status');
  function osveziStatus() {
    const { dan, minuti } = sada();
    const od = OTVARA_H * 60, doo = ZATVARA_H * 60;
    const otvoreno = dan !== 0 && minuti >= od && minuti < doo;
    let tekst;
    if (otvoreno) tekst = `Otvoreno do ${ZATVARA_H} h`;
    else if (dan === 0 || (dan === 6 && minuti >= doo)) tekst = `Zatvoreno, otvaramo u ponedeljak u ${dvoc(OTVARA_H)} h`;
    else tekst = `Zatvoreno, otvaramo u ${dvoc(OTVARA_H)} h`;
    if (status.textContent !== tekst) status.textContent = tekst;
    status.dataset.stanje = otvoreno ? 'otvoreno' : 'zatvoreno';
  }
  osveziStatus();
  setInterval(osveziStatus, 30000);

  /* ---------- Brašno u hero delu ---------- */
  (() => {
    const platno = $('#brasno'), c = platno.getContext('2d');
    let cestice = [], w = 0, h = 0, okvir = 0, uEkranu = false, prosli = 0;

    function meri() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = platno.clientWidth; h = platno.clientHeight;
      platno.width = w * dpr; platno.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const koliko = innerWidth < 700 ? 20 : 40;
      cestice = Array.from({ length: koliko }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 0.6 + Math.random() * 1.7, v: 9 + Math.random() * 20,
        faza: Math.random() * 6.28, a: 0.2 + Math.random() * 0.5
      }));
    }
    function crtaj(t) {
      const dt = Math.min(0.05, (t - prosli) / 1000); prosli = t;
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#FBF1DC';
      for (const p of cestice) {
        p.y += p.v * dt;
        p.x += Math.sin(t / 1800 + p.faza) * 6 * dt;
        if (p.y > h + 4) { p.y = -4; p.x = Math.random() * w; }
        c.globalAlpha = p.a;
        c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill();
      }
      okvir = requestAnimationFrame(crtaj);
    }
    function uskladi() {
      cancelAnimationFrame(okvir); okvir = 0;
      if (mirno.matches) { c.clearRect(0, 0, w, h); return; }
      if (uEkranu) { prosli = performance.now(); okvir = requestAnimationFrame(crtaj); }
    }
    meri();
    let sirina = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== sirina) { sirina = innerWidth; meri(); } });
    new IntersectionObserver(([u]) => { uEkranu = u.isIntersecting; uskladi(); }).observe(hero);
    mirno.addEventListener('change', uskladi);
  })();

  /* ---------- Tabovi ---------- */
  const tabovi = $$('.tab');
  function izaberiTab(tab, fokus) {
    tabovi.forEach(t => {
      const da = t === tab;
      t.setAttribute('aria-selected', String(da));
      t.tabIndex = da ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.classList.toggle('je-aktivan', da);
    });
    if (fokus) tab.focus();
  }
  tabovi.forEach((t, i) => {
    t.addEventListener('click', () => izaberiTab(t));
    t.addEventListener('keydown', e => {
      const n = tabovi.length;
      const cilj = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (cilj === undefined) return;
      e.preventDefault();
      izaberiTab(tabovi[cilj], true);
    });
  });

  /* ---------- Porudžbina ---------- */
  // Proizvodi i cene se čitaju sa dugmadi za filove u HTML-u.
  const proizvodi = new Map($$('.fil').map(el => [el.dataset.id, {
    id: el.dataset.id, naziv: el.dataset.naziv, jedinica: el.dataset.jedinica, boja: el.dataset.boja,
    cena: Number($('data', el).value), el
  }]));
  const korpa = new Map();              // id -> količina
  const redovi = new Map();             // id -> <li> u računu
  const korak = p => (p.jedinica === 'kg' ? KORAK_KG : 1);
  const najvise = p => (p.jedinica === 'kg' ? 100 : 999);

  function obracun() {
    let kg = 0, pite = 0, ostalo = 0;
    korpa.forEach((kol, id) => {
      const p = proizvodi.get(id);
      if (p.jedinica === 'kg') { kg += kol; pite += kol * p.cena; } else ostalo += kol * p.cena;
    });
    const popust = kg >= POPUST_KG ? Math.round(pite * POPUST_PROCENAT / 100) : 0;
    return { kg, medju: pite + ostalo, popust, ukupno: pite + ostalo - popust };
  }

  const forma = $('#forma');
  const nacin = () => forma.elements.nacin.value;
  function tekstDostave(o) {
    if (nacin() === 'preuzimanje') return 'Preuzimate u pekari';
    return o.kg >= BESPLATNA_DOSTAVA_KG ? 'Besplatna' : 'Cenu dostave potvrđujemo telefonom';
  }

  function napraviRed(p) {
    const li = document.createElement('li');
    li.className = 'red';
    li.innerHTML = `<span class="red__naziv"></span><span class="red__iznos"></span>
      <span class="red__brojac"><button type="button">−</button><output></output><button type="button">+</button></span>`;
    $('.red__naziv', li).textContent = p.naziv;
    const [manje, vise] = $$('button', li);
    manje.setAttribute('aria-label', 'Smanji: ' + p.naziv);
    vise.setAttribute('aria-label', 'Povećaj: ' + p.naziv);
    manje.addEventListener('click', () => promeni(p.id, -korak(p)));
    vise.addEventListener('click', () => promeni(p.id, korak(p)));
    return li;
  }

  function promeni(id, za) {
    const p = proizvodi.get(id);
    const nova = Math.min(najvise(p), Math.max(0, (korpa.get(id) || 0) + za));
    if (nova) korpa.set(id, nova); else korpa.delete(id);
    prikazi();
    const o = obracun();
    $('#najava').textContent = (nova ? `${p.naziv}: ${kolicina(nova, p.jedinica)}.` : `${p.naziv}: uklonjeno.`) + ` Ukupno ${rsd(o.ukupno)}.`;
    if (za > 0) poskoci();
  }

  function poskoci() {
    if (mirno.matches) return;
    [$('#zbir-ukupno'), $('[data-zbir-mini]')].forEach(el => el.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }],
      { duration: 400, easing: 'cubic-bezier(.22,1,.36,1)' }));
  }

  /* ---------- Tepsija: spirala koja raste sa porudžbinom ----------
     Puna tepsija je POPUST_KG. Svaki fil je jedan deo iste spirale, dug koliko i njegova kilaža. */
  const SVG = 'http://www.w3.org/2000/svg';
  const DUZINA = 1000;                  // pathLength spirale, da se računa u promilima
  const put = $('#put');
  const kore = new Map();               // id -> <g>
  const MOZE_NAJVISE_KOMADA = 12;       // toliko se crta, ostatak je broj

  function svg(tag, atributi) {
    const e = document.createElementNS(SVG, tag);
    Object.entries(atributi).forEach(([k, v]) => e.setAttribute(k, v));
    return e;
  }
  function napraviKoru(p) {
    const g = svg('g', { class: 'kora' });
    [['#5E2B10', 28], ['#C98534', 25], ['#E9B663', 17], [p.boja, 9]].forEach(([stroke, w]) =>
      g.append(svg('path', { d: put.getAttribute('d'), pathLength: DUZINA, stroke, 'stroke-width': w })));
    return g;
  }
  function postaviKoru(g, od, duzina) {
    [...g.children].forEach(x => {
      x.style.strokeDasharray = `${duzina} ${DUZINA * 2}`;
      x.style.strokeDashoffset = -od;
    });
  }
  [[BESPLATNA_DOSTAVA_KG, 'prag3'], [POPUST_KG, 'prag5']].forEach(([kg, id]) => {
    const t = put.getPointAtLength(put.getTotalLength() * kg / POPUST_KG);
    const g = svg('g', { class: 'oznaka', id, transform: `translate(${t.x} ${t.y})` });
    const tekst = svg('text', { 'text-anchor': 'middle', y: 6 });
    tekst.textContent = kg + ' kg';
    g.append(svg('rect', { x: -25, y: -14, width: 50, height: 28, rx: 14 }), tekst);
    $('#oznake').append(g);
  });

  function nacrtajTepsiju(kg) {
    const naKilo = DUZINA / Math.max(kg, POPUST_KG);
    let od = 0;
    kore.forEach((g, id) => { if (!korpa.has(id)) { g.remove(); kore.delete(id); } });
    korpa.forEach((kol, id) => {
      const p = proizvodi.get(id);
      if (p.jedinica !== 'kg') return;
      if (!kore.has(id)) {
        const g = napraviKoru(p);
        kore.set(id, g);
        postaviKoru(g, od, 0);
        $('#kore').append(g);
        g.getBoundingClientRect();      // da pregledač zapamti početak animacije
      }
      postaviKoru(kore.get(id), od, kol * naKilo);
      od += kol * naKilo;
    });
    $('#prag3').classList.toggle('je-dostignut', kg >= BESPLATNA_DOSTAVA_KG);
    $('#prag5').classList.toggle('je-dostignut', kg >= POPUST_KG);
    // Preko pune tepsije spirala se sabija, pa oznake više nisu na svom mestu.
    $('#oznake').style.opacity = kg > POPUST_KG ? 0 : 1;

    // Kiflice i pita sa makom ređaju se pored tepsije.
    const pored = $('#komadi'), znakovi = [];
    let ukupno = 0;
    korpa.forEach((kol, id) => {
      const p = proizvodi.get(id);
      if (p.jedinica === 'kg') return;
      ukupno += kol;
      for (let i = 0; i < kol && znakovi.length < MOZE_NAJVISE_KOMADA; i++) znakovi.push(p.jedinica === 'parče' ? 'parce' : 'kiflica');
    });
    while (pored.querySelectorAll('svg').length > znakovi.length) pored.querySelector('svg:last-of-type').remove();
    znakovi.forEach((z, i) => {
      let s = pored.querySelectorAll('svg')[i];
      if (!s) {
        s = svg('svg', { viewBox: '0 0 40 40' });
        s.append(svg('use', {}));
        pored.insertBefore(s, pored.querySelector('span'));
      }
      s.firstChild.setAttribute('href', '#' + z);
    });
    pored.querySelector('span')?.remove();
    if (ukupno > MOZE_NAJVISE_KOMADA) {
      const s = document.createElement('span');
      s.textContent = '+' + (ukupno - MOZE_NAJVISE_KOMADA);
      pored.append(s);
    }
  }

  function prikazi() {
    const lista = $('#racun-stavke'), o = obracun();

    redovi.forEach((li, id) => {
      if (korpa.has(id)) return;
      const imaoFokus = li.contains(document.activeElement);
      li.remove(); redovi.delete(id);
      if (imaoFokus) $('#racun-naslov').focus({ preventScroll: true });
    });
    korpa.forEach((kol, id) => {
      const p = proizvodi.get(id);
      if (!redovi.has(id)) { redovi.set(id, napraviRed(p)); lista.append(redovi.get(id)); }
      const li = redovi.get(id);
      $('output', li).textContent = kolicina(kol, p.jedinica);
      $('.red__iznos', li).textContent = rsd(kol * p.cena);
    });
    proizvodi.forEach((p, id) => {
      $('[data-kolicina]', p.el).textContent = korpa.has(id) ? kolicina(korpa.get(id), p.jedinica) : '';
    });

    const ima = korpa.size > 0;
    $('#racun-prazno').hidden = ima;
    if (ima) greska('korpa', '');
    $('[data-zbir-mini]').textContent = ima ? rsd(o.ukupno) : '';
    // Kad u tepsiji nečega ima, „Poruči“ vodi pravo na račun i formu.
    $('[data-zbir-mini]').parentElement.setAttribute('href', ima ? '#porudzbina-list' : '#porudzbina');

    $('#prag-poruka').textContent =
      o.kg >= POPUST_KG ? `Uračunato ${POPUST_PROCENAT}% popusta`
      : o.kg >= BESPLATNA_DOSTAVA_KG ? 'Dostava je besplatna'
      : `Još ${broj(BESPLATNA_DOSTAVA_KG - o.kg)} kg do besplatne dostave`;
    nacrtajTepsiju(o.kg);

    $('#zbir-kg').textContent = broj(o.kg) + ' kg';
    $('#zbir-medju').textContent = rsd(o.medju);
    $('#red-popust').hidden = !o.popust;
    $('#popust-naziv').textContent = `Popust na pite (${POPUST_PROCENAT}%)`;
    $('#zbir-popust').textContent = '−' + rsd(o.popust);
    const preuzima = nacin() === 'preuzimanje';
    $('#dostava-naziv').textContent = preuzima ? 'Preuzimanje' : 'Dostava';
    $('#zbir-dostava').textContent = preuzima ? 'U pekari' : tekstDostave(o);
    $('#zbir-ukupno').textContent = rsd(o.ukupno);
  }

  // Jedan dodir na fil: još 0,5 kg pite ili još jedan komad.
  proizvodi.forEach((p, id) => p.el.addEventListener('click', () => promeni(id, korak(p))));

  /* ---------- Forma ---------- */
  const polja = forma.elements;

  function greska(ime, tekst) {
    const p = $('#greska-' + ime);
    p.textContent = tekst;
    p.hidden = !tekst;
    const polje = polja[ime];
    if (polje) polje.setAttribute('aria-invalid', String(Boolean(tekst)));
    return !tekst;
  }

  for (let m = OTVARA_H * 60; m <= ZATVARA_H * 60; m += KORAK_TERMINA_MIN) {
    polja.vreme.add(new Option(`${dvoc(Math.floor(m / 60))}:${dvoc(m % 60)}`));
  }
  const uMinute = v => { const [a, b] = v.split(':').map(Number); return a * 60 + b; };

  function uskladiTermine() {
    const t = sada();
    polja.datum.min = t.datum;
    [...polja.vreme.options].forEach(o => {
      if (o.value) o.disabled = polja.datum.value === t.datum && uMinute(o.value) <= t.minuti;
    });
    if (polja.vreme.selectedOptions[0]?.disabled) polja.vreme.value = '';
  }

  const provere = {
    ime: () => (polja.ime.value.trim() ? '' : 'Upišite ime.'),
    telefon: () => {
      const v = polja.telefon.value.trim(), cifre = v.replace(/\D/g, '');
      if (!v) return 'Upišite broj telefona.';
      return /^[+\d\s()/.-]+$/.test(v) && cifre.length >= 8 && cifre.length <= 15 ? '' : 'Proverite broj, na primer 061 234 5678.';
    },
    adresa: () => (nacin() === 'dostava' && !polja.adresa.value.trim() ? 'Upišite ulicu i broj za dostavu.' : ''),
    datum: () => {
      const v = polja.datum.value, t = sada();
      if (!v) return 'Izaberite datum.';
      if (v < t.datum) return 'Taj datum je prošao. Izaberite današnji ili neki naredni dan.';
      if (danUNedelji(v) === 0) return 'Nedeljom ne radimo. Izaberite drugi dan.';
      if (v === t.datum && t.minuti >= ZATVARA_H * 60) return 'Danas smo završili sa radom. Izaberite drugi dan.';
      return '';
    },
    vreme: () => {
      const v = polja.vreme.value, t = sada();
      if (!v) return 'Izaberite vreme.';
      const m = uMinute(v);
      if (m < OTVARA_H * 60 || m > ZATVARA_H * 60) return 'Radimo od 06 do 14 h.';
      if (polja.datum.value === t.datum && m <= t.minuti) return 'To vreme je danas prošlo. Izaberite kasnije.';
      return '';
    }
  };
  const proveri = ime => greska(ime, provere[ime]());

  uskladiTermine();
  polja.datum.addEventListener('focus', uskladiTermine);
  polja.vreme.addEventListener('focus', uskladiTermine);
  polja.datum.addEventListener('change', () => { uskladiTermine(); proveri('datum'); });
  polja.vreme.addEventListener('change', () => proveri('vreme'));
  ['ime', 'telefon', 'adresa'].forEach(ime => polja[ime].addEventListener('input', () => {
    if (!$('#greska-' + ime).hidden) proveri(ime);
  }));
  $$('[name="nacin"]').forEach(r => r.addEventListener('change', uskladiNacin));
  function uskladiNacin() {
    const dostava = nacin() === 'dostava';
    $('#polje-adresa').hidden = !dostava;
    polja.adresa.required = dostava;
    if (!dostava) greska('adresa', '');
    prikazi();
  }

  forma.addEventListener('submit', e => {
    e.preventDefault();                 // demo: ništa se ne šalje
    const korpaOk = greska('korpa', korpa.size ? '' : 'Dodajte bar jednu pitu ili kiflicu.');
    const lose = Object.keys(provere).filter(ime => !proveri(ime));
    if (!korpaOk) { $('#racun-naslov').focus(); return; }
    if (lose.length) { polja[lose[0]].focus(); return; }
    prikaziPregled();
  });

  function prikaziPregled() {
    const o = obracun();
    const [g, m, d] = polja.datum.value.split('-').map(Number);
    const dani = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'];
    const termin = `${dani[danUNedelji(polja.datum.value)]}, ${d}. ${m}. ${g}. u ${polja.vreme.value}`;
    const stavke = [...korpa].map(([id, kol]) => {
      const p = proizvodi.get(id);
      return { tekst: `${p.naziv}, ${kolicina(kol, p.jedinica)}`, iznos: rsd(kol * p.cena) };
    });

    const podaci = [];
    if (o.popust) podaci.push([`Popust na pite (${POPUST_PROCENAT}%)`, '−' + rsd(o.popust)]);
    podaci.push(['Ukupno', rsd(o.ukupno)]);
    if (nacin() === 'dostava') podaci.push(['Dostava', tekstDostave(o)], ['Adresa', polja.adresa.value.trim()]);
    else podaci.push(['Preuzimanje', 'Lično, u pekari']);
    podaci.push(['Termin', termin], ['Ime', polja.ime.value.trim()], ['Telefon', polja.telefon.value.trim()]);
    if (polja.napomena.value.trim()) podaci.push(['Napomena', polja.napomena.value.trim()]);

    $('#pregled-stavke').replaceChildren(...stavke.map(s => {
      const li = document.createElement('li');
      li.append(el('span', s.tekst), el('span', s.iznos));
      return li;
    }));
    $('#pregled-podaci').replaceChildren(...podaci.map(([k, v]) => {
      const div = document.createElement('div');
      div.append(el('dt', k), el('dd', v));
      if (k === 'Ukupno') div.className = 'je-ukupno';
      return div;
    }));

    const sms = ['Porudžbina za pekaru Boske', ...stavke.map(s => `${s.tekst}: ${s.iznos}`),
      ...podaci.map(([k, v]) => `${k}: ${v}`)].join('\n');
    // Oblik „?&body=“ razumeju i Android i iPhone.
    $('#sms').href = `sms:${TELEFON}?&body=${encodeURIComponent(sms)}`;

    $('#porudzbina-list').hidden = true;
    $('#pregled').hidden = false;
    $('#porudzbina').scrollIntoView();
    $('#pregled-naslov').focus({ preventScroll: true });
  }
  function el(tag, tekst) { const e = document.createElement(tag); e.textContent = tekst; return e; }

  $('#izmeni').addEventListener('click', () => {
    $('#pregled').hidden = true;
    $('#porudzbina-list').hidden = false;
    $('#racun-naslov').focus({ preventScroll: true });
    $('#porudzbina').scrollIntoView();
  });

  uskladiNacin();
})();
