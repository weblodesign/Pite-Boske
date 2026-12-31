const BESPLATNA_DOSTAVA_KG = 3;
const POPUST_KG = 5;
const POPUST_PROCENAT = 10;
const OTVARA_H = 6;
const ZATVARA_H = 14;
const KORAK_KG = 0.5;
const KORAK_TERMINA_MIN = 30;
const TELEFON = '+381611331155';
const ZONA = 'Europe/Belgrade';
const NASLOV_SR = 'Pite koje krckaju do dna.';
const NASLOV_EN = 'Pies that crunch to the last bite.';

const PREVOD = {
  'Preskoči na sadržaj': 'Skip to content',
  'Demo predlog, nije zvaničan sajt': 'Demo proposal, not an official website',
  'Početna': 'Home',
  'Cenovnik': 'Price list',
  'O nama': 'About us',
  'Galerija': 'Gallery',
  'Za slavlja': 'Celebrations',
  'Kontakt': 'Contact',
  'Pozovi': 'Call',
  'Meni': 'Menu',
  'Glavni meni': 'Main menu',
  'Kore razvijamo ručno, filujemo na licu mesta i pečemo svako jutro. Janka Veselinovića 98, Kragujevac.': 'We stretch the pastry by hand, fill it on the spot and bake every morning. Janka Veselinovića 98, Kragujevac.',
  'Poručite unapred': 'Order ahead',
  'Pogledajte snimke': 'Watch the videos',
  'sir': 'cheese',
  'krompir': 'potato',
  'juneće meso': 'beef',
  'višnja': 'sour cherry',
  'mak': 'poppy seed',
  'sir i spanać': 'cheese and spinach',
  'pečurke': 'mushroom',
  'jabuka': 'apple',
  'sir i suvo meso': 'cheese and cured meat',
  'svež kupus': 'fresh cabbage',
  'krem': 'cream',
  'mleveno meso': 'minced meat',
  'tikvica': 'courgette',
  'Ponuda u brojkama': 'Our range in numbers',
  'vrsta pita': 'kinds of pie',
  'vrsta kiflica': 'kinds of crescent rolls',
  'parčića u kilogramu pite': 'pieces in a kilo of pie',
  'Od kore do tepsije': 'From pastry to pan',
  'Prvo razvučemo koru, pa preko nje rasporedimo fil. Onda sve zamotamo i pravo u peć.': 'First we stretch the pastry and spread the filling over it. Then we roll it all up and it goes straight into the oven.',
  'Šta ste dobili vidi se tek kad se pita preseče. Zato pustite snimak.': 'You only see what you’ve got once the pie is cut. So press play.',
  'Još snimaka na Instagramu': 'More videos on Instagram',
  'Sečenje pečene pite': 'Cutting a freshly baked pie',
  'Iz naše pekare': 'From our bakery',
  'Pogledajte na Instagramu': 'Watch on Instagram',
  'Pusti snimak: Sečenje pečene pite': 'Play video: Cutting a freshly baked pie',
  'Pusti snimak: Iz naše pekare': 'Play video: From our bakery',
  'Sveže pečene pite pekare Boske': 'Freshly baked pies from Boske bakery',
  'Zamotajte svoju pitu': 'Roll your own pie',
  'Dodirnite fil i u tepsiju ide još pola kile. Mešajte koliko hoćete, a kiflice ređamo pored.': 'Tap a filling to add another half kilo to the pan. Mix as many as you like. Crescent rolls go on the side.',
  'Vrste pita i kiflice': 'Kinds of pies and rolls',
  'Mrsne': 'Savoury',
  'Posne': 'Lenten',
  'Slatke': 'Sweet',
  'Kiflice': 'Rolls',
  'Sir': 'Cheese',
  'Sir i spanać': 'Cheese and spinach',
  'Sir i suvo meso': 'Cheese and cured meat',
  'Mleveno meso (svinjsko)': 'Minced pork',
  'Juneće meso': 'Beef',
  'Pečurke (šampinjoni)': 'Mushrooms (champignon)',
  'Svež kupus': 'Fresh cabbage',
  'Krompir': 'Potato',
  'Tikvica': 'Courgette',
  'Krem': 'Cream',
  'Jabuka': 'Apple',
  'Višnja': 'Sour cherry',
  'Mak': 'Poppy seed',
  'Prazne': 'Plain',
  'Suvo meso i zdenka sir': 'Cured meat and Zdenka cheese',
  'Topljeni sir i kulen': 'Melted cheese and kulen sausage',
  'Pikantna domaća kobasica': 'Spicy homemade sausage',
  'RSD/parče': 'RSD/slice',
  'RSD/kom': 'RSD/pc',
  'Pita sa sirom': 'Cheese pie',
  'Pita sa sirom i spanaćem': 'Cheese and spinach pie',
  'Pita sa sirom i suvim mesom': 'Cheese and cured meat pie',
  'Pita sa mlevenim mesom (svinjsko)': 'Minced pork pie',
  'Pita sa junećim mesom': 'Beef pie',
  'Pita sa pečurkama': 'Mushroom pie',
  'Pita sa svežim kupusom': 'Fresh cabbage pie',
  'Pita sa krompirom': 'Potato pie',
  'Pita sa tikvicom': 'Courgette pie',
  'Pita sa kremom': 'Cream pie',
  'Pita sa jabukom': 'Apple pie',
  'Pita sa višnjom': 'Sour cherry pie',
  'Pita sa makom': 'Poppy seed pie',
  'Prazna kiflica': 'Plain crescent roll',
  'Kiflica sa sirom': 'Crescent roll with cheese',
  'Kiflica sa suvim mesom i zdenka sirom': 'Crescent roll with cured meat and Zdenka cheese',
  'Kiflica sa topljenim sirom i kulenom': 'Crescent roll with melted cheese and kulen sausage',
  'Kiflica sa pikantnom domaćom kobasicom': 'Crescent roll with spicy homemade sausage',
  'Kiflica sa kremom': 'Crescent roll with cream',
  'Vaša porudžbina': 'Your order',
  'Tepsija je prazna. Dodirnite neki fil iznad.': 'The pan is empty. Tap a filling above.',
  'Pite ukupno': 'Pies in total',
  'Međuzbir': 'Subtotal',
  'Popust na pite': 'Pie discount',
  'Dostava': 'Delivery',
  'Ukupno': 'Total',
  'Podaci za porudžbinu': 'Order details',
  'Ime': 'Name',
  'Telefon': 'Phone',
  'Dostava ili preuzimanje': 'Delivery or pickup',
  'Lično preuzimanje': 'Pickup',
  'Adresa za dostavu': 'Delivery address',
  'Datum': 'Date',
  'Vreme': 'Time',
  'Izaberite': 'Select',
  'Radimo od ponedeljka do subote, 06–14 h.': 'Open Monday to Saturday, 06:00–14:00.',
  'Napomena (nije obavezno)': 'Note (optional)',
  'Pregledajte porudžbinu': 'Review your order',
  'Pregled porudžbine': 'Order summary',
  'Ovo je demo: porudžbina nije poslata pekari.': 'This is a demo: your order has not been sent to the bakery.',
  'Podaci nisu ni poslati ni sačuvani. Ako u svom telefonu pošaljete pripremljeni SMS, on zaista stiže na broj pekare.': 'Your details were neither sent nor saved. If you send the prepared text message from your phone, it really does go to the bakery. The message is written in Serbian so the staff can read it.',
  'Pošalji kao SMS': 'Send as a text',
  'Izmenite porudžbinu': 'Change your order',
  'Adresa': 'Address',
  'Radno vreme': 'Opening hours',
  'Ponedeljak–subota 06–14 h': 'Monday–Saturday 06:00–14:00',
  'Nedeljom ne radimo': 'Closed on Sundays',
  'Prikaži putanju': 'Get directions',
  'Mapa: pekara Boske, Janka Veselinovića 98, Kragujevac': 'Map: Boske bakery, Janka Veselinovića 98, Kragujevac',
  'Demo predlog: Weblo Studio': 'Demo proposal: Weblo Studio',
  'Poruči': 'Order',
  'Ova stranica je u izradi': 'This page is under construction',
  'Ovo je demo, pa je za sada gotova samo početna strana. Ostale stranice pravimo posle dogovora.': 'This is a demo, so only the home page is ready for now. We will build the other pages once everything is agreed.',
  'Nazad na početnu': 'Back to home',
  'Pozovite pekaru': 'Call the bakery',
  'Cenovnik je u izradi': 'The price list is under construction',
  'Stranica O\u00A0nama je u izradi': 'The About us page is under construction',
  'Galerija je u izradi': 'The gallery is under construction',
  'Stranica Za\u00A0slavlja je u izradi': 'The Celebrations page is under construction',
  'Stranica Kontakt je u izradi': 'The Contact page is under construction',
  'Stranica u izradi': 'Page under construction',
  'Sarajevske pite Boske, Kragujevac | Ručno pravljene pite i kiflice': 'Sarajevske pite Boske, Kragujevac | Handmade pies and crescent rolls',
  'Ručno razvijene pite i kiflice u Kragujevcu. Pogledajte cenovnik i poručite unapred. Janka Veselinovića 98, 061/133-11-55.': 'Hand-stretched pies and crescent rolls in Kragujevac. See the prices and order ahead. Janka Veselinovića 98, 061/133-11-55.',
  'Demo predlog sajta za pekaru Sarajevske pite Boske u Kragujevcu. Ova stranica je u izradi.': 'Demo website proposal for the Sarajevske pite Boske bakery in Kragujevac. This page is under construction.',
  'Otvoreno do {0} h': 'Open until {0}:00',
  'Zatvoreno, otvaramo u ponedeljak u {0} h': 'Closed, opening on Monday at {0}:00',
  'Zatvoreno, otvaramo u {0} h': 'Closed, opening at {0}:00',
  'Preuzimate u pekari': 'Pick up at the bakery',
  'Besplatna': 'Free',
  'Cenu dostave potvrđujemo telefonom': 'We confirm the delivery fee by phone',
  'Smanji: {0}': 'Less: {0}',
  'Povećaj: {0}': 'More: {0}',
  '{0}: uklonjeno.': '{0}: removed.',
  'Ukupno {0}.': 'Total {0}.',
  'Uračunato {0}% popusta': '{0}% discount applied',
  'Dostava je besplatna': 'Delivery is free',
  'Još {0} kg do besplatne dostave': '{0} kg more for free delivery',
  'Popust na pite ({0}%)': 'Pie discount ({0}%)',
  'Preuzimanje': 'Pickup',
  'U pekari': 'At the bakery',
  'Lično, u pekari': 'In person, at the bakery',
  'Termin': 'When',
  'Napomena': 'Note',
  'Dodajte bar jednu pitu ili kiflicu.': 'Add at least one pie or roll.',
  'Upišite ime.': 'Enter your name.',
  'Upišite broj telefona.': 'Enter your phone number.',
  'Proverite broj, na primer 061 234 5678.': 'Check the number, for example 061 234 5678.',
  'Upišite ulicu i broj za dostavu.': 'Enter the street and number for delivery.',
  'Izaberite datum.': 'Choose a date.',
  'Taj datum je prošao. Izaberite današnji ili neki naredni dan.': 'That date has passed. Choose today or a later day.',
  'Nedeljom ne radimo. Izaberite drugi dan.': 'We are closed on Sundays. Choose another day.',
  'Danas smo završili sa radom. Izaberite drugi dan.': 'We have closed for today. Choose another day.',
  'Izaberite vreme.': 'Choose a time.',
  'Radimo od 06 do 14 h.': 'We are open from 06:00 to 14:00.',
  'To vreme je danas prošlo. Izaberite kasnije.': 'That time has already passed today. Choose a later one.'
};

(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mirno = matchMedia('(prefers-reduced-motion: reduce)');

  let jezik = 'sr';
  const t = (tekst, ...vrednosti) => {
    const s = jezik === 'en' && Object.hasOwn(PREVOD, tekst) ? PREVOD[tekst] : tekst;
    return s.replace(/\{(\d)\}/g, (_, i) => vrednosti[i]);
  };
  function uJeziku(privremeni, radnja) {
    const pre = jezik;
    jezik = privremeni;
    const rezultat = radnja();
    jezik = pre;
    return rezultat;
  }

  const hiljade = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, jezik === 'en' ? ',' : '.');
  const rsd = n => hiljade(n) + ' RSD';
  const broj = n => (jezik === 'en' ? String(n) : String(n).replace('.', ','));
  const kolicina = (n, jedinica) => broj(n) + (jedinica === 'kg' ? ' kg' : jezik === 'en' ? ' pcs' : ' kom.');

  const izvorni = new WeakMap();
  const ATRIBUTI = ['aria-label', 'alt', 'title'];

  function prevedi(koren) {
    const hodac = document.createTreeWalker(koren, NodeFilter.SHOW_TEXT);
    for (let n = hodac.nextNode(); n; n = hodac.nextNode()) {
      const sr = izvorni.get(n) ?? n.data;
      const cist = sr.trim();
      if (!Object.hasOwn(PREVOD, cist)) continue;
      izvorni.set(n, sr);
      n.data = sr.replace(cist, () => t(cist));
    }
    [koren, ...koren.querySelectorAll('[aria-label], [alt], [title]')].forEach(e => {
      if (e.id === 'jezik') return;
      const sacuvano = izvorni.get(e) || {};
      ATRIBUTI.forEach(a => {
        const sr = sacuvano[a] ?? e.getAttribute(a);
        if (!sr || !Object.hasOwn(PREVOD, sr)) return;
        sacuvano[a] = sr;
        e.setAttribute(a, t(sr));
      });
      izvorni.set(e, sacuvano);
    });
  }
  const dvoc = n => String(n).padStart(2, '0');

  function sada() {
    const d = {};
    new Intl.DateTimeFormat('en-CA', {
      timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date()).forEach(p => { d[p.type] = p.value; });
    const datum = `${d.year}-${d.month}-${d.day}`;
    return { datum, dan: danUNedelji(datum), minuti: Number(d.hour) * 60 + Number(d.minute) };
  }
  function danUNedelji(iso) {
    return new Date(iso + 'T12:00:00Z').getUTCDay();
  }

  function placeholder(okvir) {
    if (okvir.classList.contains('nema-sliku')) return;
    okvir.classList.add('nema-sliku');
    const p = document.createElement('div');
    p.className = 'zamena';
    p.innerHTML = '<svg aria-hidden="true"><use href="#spirala"/></svg>';
    okvir.append(p);
  }
  $$('.slika').forEach(okvir => {
    const img = $('img', okvir);
    img.addEventListener('error', () => placeholder(okvir));
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) placeholder(okvir);
  });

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

    const nema = () => {
      if (okvir.classList.contains('nema-sliku')) return;
      placeholder(okvir);
      v.hidden = true;
      dugme.remove();
      const a = document.createElement('a');
      a.className = 'dugme dugme--svetlo snimak__reel';
      a.href = okvir.dataset.reel; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'Pogledajte na Instagramu';
      okvir.append(a);
      prevedi(okvir);
    };
    v.addEventListener('error', nema);
    if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) nema();
  });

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

  const naslovIzrade = $('#izrada-naslov');
  let naslovStrane = 'Sarajevske pite Boske, Kragujevac | Ručno pravljene pite i kiflice';
  if (naslovIzrade) {
    const naslovi = {
      'cenovnik': 'Cenovnik je u izradi',
      'o-nama': 'Stranica O\u00A0nama je u izradi',
      'galerija': 'Galerija je u izradi',
      'za-slavlja': 'Stranica Za\u00A0slavlja je u izradi',
      'kontakt': 'Stranica Kontakt je u izradi'
    };
    const strana = new URLSearchParams(location.search).get('strana');
    naslovStrane = 'Stranica u izradi';
    if (Object.hasOwn(naslovi, strana)) {
      naslovStrane = naslovi[strana];
      naslovIzrade.textContent = naslovStrane;
      $(`[data-strana="${strana}"]`).setAttribute('aria-current', 'page');
    }
  }

  const prekidac = $('#jezik');
  const opis = $('meta[name="description"]');
  const opisSr = opis.content;
  const posleJezika = [];

  function postaviJezik(novi) {
    const promena = novi !== jezik;
    jezik = novi;
    document.documentElement.lang = novi === 'en' ? 'en' : 'sr-Latn';
    document.title = t(naslovStrane) + (naslovIzrade ? ' | Sarajevske pite Boske' : '');
    opis.content = t(opisSr);
    prekidac.lang = novi === 'en' ? 'sr-Latn' : 'en';
    const poruka = novi === 'en' ? 'Prebaci na srpski' : 'Switch to English';
    prekidac.setAttribute('aria-label', poruka);
    prekidac.title = poruka;
    prevedi(document.body);
    const h1 = $('.hero__naslov');
    if (h1 && promena) {
      h1.replaceChildren(...(novi === 'en' ? NASLOV_EN : NASLOV_SR).split(' ').flatMap((rec, i) => {
        const s = document.createElement('span');
        s.className = 'rec';
        s.style.setProperty('--i', i);
        s.textContent = rec;
        return i ? [' ', s] : [s];
      }));
    }
    posleJezika.forEach(radnja => radnja());
  }
  prekidac.addEventListener('click', () => {
    postaviJezik(jezik === 'en' ? 'sr' : 'en');
    try { localStorage.setItem('jezik', jezik); } catch {}
  });
  function pocetniJezik() {
    let sacuvan = null;
    try { sacuvan = localStorage.getItem('jezik'); } catch {}
    postaviJezik(sacuvan === 'en' ? 'en' : 'sr');
  }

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

  function kadUdje(elementi, radnja, prag = 0.15) {
    const io = new IntersectionObserver(unosi => unosi.forEach(u => {
      if (u.isIntersecting) { io.unobserve(u.target); radnja(u.target); }
    }), { threshold: prag });
    elementi.forEach(el => io.observe(el));
  }
  kadUdje($$('.stavke'), el => el.classList.add('je-usao'));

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

  if (!hero) {
    pocetniJezik();
    return;
  }

  const status = $('#status');
  function osveziStatus() {
    const { dan, minuti } = sada();
    const od = OTVARA_H * 60, doo = ZATVARA_H * 60;
    const otvoreno = dan !== 0 && minuti >= od && minuti < doo;
    let tekst;
    if (otvoreno) tekst = t('Otvoreno do {0} h', ZATVARA_H);
    else if (dan === 0 || (dan === 6 && minuti >= doo)) tekst = t('Zatvoreno, otvaramo u ponedeljak u {0} h', dvoc(OTVARA_H));
    else tekst = t('Zatvoreno, otvaramo u {0} h', dvoc(OTVARA_H));
    if (status.textContent !== tekst) status.textContent = tekst;
    status.dataset.stanje = otvoreno ? 'otvoreno' : 'zatvoreno';
  }
  osveziStatus();
  setInterval(osveziStatus, 30000);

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

  const proizvodi = new Map($$('.fil').map(el => [el.dataset.id, {
    id: el.dataset.id, naziv: el.dataset.naziv, jedinica: el.dataset.jedinica, boja: el.dataset.boja,
    cena: Number($('data', el).value), el
  }]));
  const korpa = new Map();
  const redovi = new Map();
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
    if (nacin() === 'preuzimanje') return t('Preuzimate u pekari');
    return o.kg >= BESPLATNA_DOSTAVA_KG ? t('Besplatna') : t('Cenu dostave potvrđujemo telefonom');
  }

  function napraviRed(p) {
    const li = document.createElement('li');
    li.className = 'red';
    li.innerHTML = `<span class="red__naziv"></span><span class="red__iznos"></span>
      <span class="red__brojac"><button type="button">−</button><output></output><button type="button">+</button></span>`;
    const [manje, vise] = $$('button', li);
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
    $('#najava').textContent = (nova ? `${t(p.naziv)}: ${kolicina(nova, p.jedinica)}.` : t('{0}: uklonjeno.', t(p.naziv))) + ' ' + t('Ukupno {0}.', rsd(o.ukupno));
    if (za > 0) poskoci();
  }

  function poskoci() {
    if (mirno.matches) return;
    [$('#zbir-ukupno'), $('[data-zbir-mini]')].forEach(el => el.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }],
      { duration: 400, easing: 'cubic-bezier(.22,1,.36,1)' }));
  }

  const SVG = 'http://www.w3.org/2000/svg';
  const DUZINA = 1000;
  const put = $('#put');
  const kore = new Map();
  const MOZE_NAJVISE_KOMADA = 12;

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
        g.getBoundingClientRect();
      }
      postaviKoru(kore.get(id), od, kol * naKilo);
      od += kol * naKilo;
    });
    $('#prag3').classList.toggle('je-dostignut', kg >= BESPLATNA_DOSTAVA_KG);
    $('#prag5').classList.toggle('je-dostignut', kg >= POPUST_KG);
    $('#oznake').style.opacity = kg > POPUST_KG ? 0 : 1;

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
      const [manje, vise] = $$('button', li);
      $('.red__naziv', li).textContent = t(p.naziv);
      manje.setAttribute('aria-label', t('Smanji: {0}', t(p.naziv)));
      vise.setAttribute('aria-label', t('Povećaj: {0}', t(p.naziv)));
      $('output', li).textContent = kolicina(kol, p.jedinica);
      $('.red__iznos', li).textContent = rsd(kol * p.cena);
    });
    proizvodi.forEach((p, id) => {
      $('data', p.el).textContent = hiljade(p.cena);
      $('[data-kolicina]', p.el).textContent = korpa.has(id) ? kolicina(korpa.get(id), p.jedinica) : '';
    });

    const ima = korpa.size > 0;
    $('#racun-prazno').hidden = ima;
    if (ima) greska('korpa', '');
    $('[data-zbir-mini]').textContent = ima ? rsd(o.ukupno) : '';
    $('[data-zbir-mini]').parentElement.setAttribute('href', ima ? '#porudzbina-list' : '#porudzbina');

    $('#prag-poruka').textContent =
      o.kg >= POPUST_KG ? t('Uračunato {0}% popusta', POPUST_PROCENAT)
      : o.kg >= BESPLATNA_DOSTAVA_KG ? t('Dostava je besplatna')
      : t('Još {0} kg do besplatne dostave', broj(BESPLATNA_DOSTAVA_KG - o.kg));
    nacrtajTepsiju(o.kg);

    $('#zbir-kg').textContent = broj(o.kg) + ' kg';
    $('#zbir-medju').textContent = rsd(o.medju);
    $('#red-popust').hidden = !o.popust;
    $('#popust-naziv').textContent = t('Popust na pite ({0}%)', POPUST_PROCENAT);
    $('#zbir-popust').textContent = '−' + rsd(o.popust);
    const preuzima = nacin() === 'preuzimanje';
    $('#dostava-naziv').textContent = t(preuzima ? 'Preuzimanje' : 'Dostava');
    $('#zbir-dostava').textContent = preuzima ? t('U pekari') : tekstDostave(o);
    $('#zbir-ukupno').textContent = rsd(o.ukupno);
  }

  proizvodi.forEach((p, id) => p.el.addEventListener('click', () => promeni(id, korak(p))));

  const polja = forma.elements;

  const greske = {};
  function greska(ime, tekst) {
    const p = $('#greska-' + ime);
    greske[ime] = tekst;
    p.textContent = t(tekst);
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
  polja.datum.addEventListener('blur', () => {
    if (polja.datum.value && !proveri('datum')) polja.datum.value = '';
  });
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
    e.preventDefault();
    const korpaOk = greska('korpa', korpa.size ? '' : 'Dodajte bar jednu pitu ili kiflicu.');
    const lose = Object.keys(provere).filter(ime => !proveri(ime));
    if (!korpaOk) { $('#racun-naslov').focus(); return; }
    if (lose.length) { polja[lose[0]].focus(); return; }
    prikaziPregled();
  });

  function sastaviPregled() {
    const o = obracun();
    const iso = polja.datum.value;
    const [g, m, d] = iso.split('-').map(Number);
    const dani = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'];
    const termin = jezik === 'en'
      ? new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' at ' + polja.vreme.value
      : `${dani[danUNedelji(iso)]}, ${d}. ${m}. ${g}. u ${polja.vreme.value}`;
    const stavke = [...korpa].map(([id, kol]) => {
      const p = proizvodi.get(id);
      return { tekst: `${t(p.naziv)}, ${kolicina(kol, p.jedinica)}`, iznos: rsd(kol * p.cena) };
    });

    const podaci = [];
    if (o.popust) podaci.push([t('Popust na pite ({0}%)', POPUST_PROCENAT), '−' + rsd(o.popust)]);
    podaci.push([t('Ukupno'), rsd(o.ukupno)]);
    if (nacin() === 'dostava') podaci.push([t('Dostava'), tekstDostave(o)], [t('Adresa'), polja.adresa.value.trim()]);
    else podaci.push([t('Preuzimanje'), t('Lično, u pekari')]);
    podaci.push([t('Termin'), termin], [t('Ime'), polja.ime.value.trim()], [t('Telefon'), polja.telefon.value.trim()]);
    if (polja.napomena.value.trim()) podaci.push([t('Napomena'), polja.napomena.value.trim()]);
    return { stavke, podaci };
  }

  function popuniPregled() {
    const { stavke, podaci } = sastaviPregled();
    $('#pregled-stavke').replaceChildren(...stavke.map(s => {
      const li = document.createElement('li');
      li.append(el('span', s.tekst), el('span', s.iznos));
      return li;
    }));
    $('#pregled-podaci').replaceChildren(...podaci.map(([k, v]) => {
      const div = document.createElement('div');
      div.append(el('dt', k), el('dd', v));
      if (k === t('Ukupno')) div.className = 'je-ukupno';
      return div;
    }));

    const zaPekaru = uJeziku('sr', sastaviPregled);
    const sms = ['Porudžbina za pekaru Boske', ...zaPekaru.stavke.map(s => `${s.tekst}: ${s.iznos}`),
      ...zaPekaru.podaci.map(([k, v]) => `${k}: ${v}`)].join('\n');
    $('#sms').href = `sms:${TELEFON}?&body=${encodeURIComponent(sms)}`;
  }

  function prikaziPregled() {
    popuniPregled();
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

  posleJezika.push(osveziStatus, prikazi, () => {
    Object.entries(greske).forEach(([ime, tekst]) => { $('#greska-' + ime).textContent = t(tekst); });
    $('#najava').textContent = '';
    if (!$('#pregled').hidden) popuniPregled();
  });
  pocetniJezik();
})();
