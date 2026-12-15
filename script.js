/* Blvck Barbers Education: language (RO/EN), lesson filters, before/after slider,
   and motion (GSAP hero intro, Lenis smooth scroll). Everything works without the motion libraries. */
(function () {
  'use strict';

  var DICT = {
    ro: {
      'skip': 'Sari la conținut',
      'nav.education': 'Educație',
      'nav.projects': 'Proiecte',
      'nav.gaming': 'Gaming',
      'nav.discord': 'Discord',
      'hero.t1': 'Noi nu tundem păr,',
      'hero.t2': 'noi sculptăm atitudine.',
      'hero.lead': 'Educație creată de barberi, pentru barberi. Lecții, proiecte și video din comunitatea BBC, accesibile oriunde în lume.',
      'hero.cta1': 'Explorează educația',
      'hero.cta2': 'Intră pe Discord',
      'hero.alt': 'Logo-ul Blvck Barbers Community',
      'hero.cta3': 'Urmărește pe Instagram',
      'nav.instagram': 'Instagram',
      'conn.eyebrow': 'Conectează-te',
      'conn.title': 'Discord și Instagram',
      'conn.lead': 'Scanează codul QR sau apasă pe buton.',
      'conn.dc': 'Intră pe Discord',
      'conn.ig': 'Urmărește pe Instagram',
      'conn.igMeta': 'Pentru publicitate și noutăți BBC.',
      'conn.igTodo': '[QR Instagram – se adaugă după link]',
      'conn.qrDc': 'Cod QR pentru Discord: discord.gg/Tp3M6GpdbQ',
      'conn.qrIgAlt': 'Cod QR pentru Instagram: instagram.com/blvck_barbers_',
      'edu.eyebrow': 'Educație',
      'edu.title': 'Lecții pe nivel și skill',
      'edu.lead': 'Alege un skill, urmărește lecția și învață tehnica pas cu pas.',
      'filter.label': 'Filtrează lecțiile după skill',
      'filter.all': 'Toate',
      'filter.fade': 'Fade',
      'filter.beard': 'Barbă',
      'filter.scissor': 'Foarfecă',
      'filter.styling': 'Styling',
      'filter.business': 'Business',
      'lvl.beginner': 'Începător',
      'lvl.intermediate': 'Intermediar',
      'lvl.advanced': 'Avansat',
      'l1.title': 'Skin Fade – Mid Fade',
      'l1.desc': 'De la consultație până la verificarea finală.',
      'l2.title': 'Low Fade – bazele',
      'l2.desc': 'Unde începe fade-ul și cum păstrezi linia curată.',
      'l3.title': 'Beard line-up și formă',
      'l3.desc': 'Desenează linia în jurul feței, nu invers.',
      'l4.title': 'Scissor-over-comb',
      'l4.desc': 'Construiește partea de sus și leag-o de laterale.',
      'l5.title': 'Texturi și styling',
      'l5.desc': 'Produse, finisare și cum îl înveți pe client să se aranjeze.',
      'l6.title': 'Prețul scaunului tău',
      'l6.desc': 'Un preț care respectă timpul și meseria ta.',
      'paths.title': 'Trasee de învățare',
      'paths.lead': 'Nu căuta prin sute de materiale. Alege un traseu și urmează pașii.',
      'paths.a.title': 'Începe să tunzi',
      'paths.b.title': 'Stăpânește fade-ul',
      'proj.eyebrow': 'Proiecte BBC',
      'proj.lead': 'Model → analiză → plan → execuție → rezultat, cu poze pentru fiecare etapă.',
      'proj.compare': 'Trage pentru a compara înainte și după',
      'proj.before': 'Înainte',
      'proj.after': 'După',
      'proj.phBefore': '[Adaugă poza „înainte”]',
      'proj.phAfter': '[Adaugă poza „după”]',
      'st1.n': 'Model', 'st1.d': 'tipul părului, densitatea și cererea clientului.',
      'st2.n': 'Analiză', 'st2.d': 'modele de creștere și zonele dificile.',
      'st3.n': 'Plan', 'st3.d': 'înălțimea fade-ului, linia de greutate, ordinea uneltelor.',
      'st4.n': 'Execuție', 'st4.d': 'tăierea în ordine, cu clipuri din momentele-cheie.',
      'st5.n': 'Rezultat', 'st5.d': 'ce a mers și ce schimbi data viitoare.',
      'gaming.eyebrow': 'Gaming',
      'gaming.title': 'Blvck Barbers Gaming Community (BBGC)',
      'gaming.lead': 'Avem și o comunitate de gaming: discuții, sesiuni de joc și evenimente, cu barberi și gameri din întreaga lume.',
      'gaming.b1': 'Discuții și recomandări',
      'gaming.b2': 'Sesiuni de joc cu membrii',
      'gaming.b3': 'Anunțuri și evenimente BBC',
      'gaming.cta': 'Intră în comunitate',
      'gaming.invite': 'Link de invitație:',
      'close.title': 'Aici barberii învață de la barberi.',
      'footer.motto': 'Noi nu tundem păr, noi sculptăm atitudine.',
      'footer.rights': '© 2026 Blvck Barbers Community'
    },
    en: {
      'skip': 'Skip to content',
      'nav.education': 'Education',
      'nav.projects': 'Projects',
      'nav.gaming': 'Gaming',
      'nav.discord': 'Discord',
      'hero.t1': "We don't cut hair,",
      'hero.t2': 'we sculpt attitude.',
      'hero.lead': 'Education built by barbers, for barbers. Lessons, projects and video from the BBC community, open to anyone, anywhere in the world.',
      'hero.cta1': 'Explore education',
      'hero.cta2': 'Join our Discord',
      'hero.alt': 'Blvck Barbers Community logo',
      'hero.cta3': 'Follow on Instagram',
      'nav.instagram': 'Instagram',
      'conn.eyebrow': 'Connect',
      'conn.title': 'Discord and Instagram',
      'conn.lead': 'Scan the QR code or tap a button.',
      'conn.dc': 'Join on Discord',
      'conn.ig': 'Follow on Instagram',
      'conn.igMeta': 'For promotions and BBC news.',
      'conn.igTodo': '[Instagram QR – added once the link is set]',
      'conn.qrDc': 'QR code for Discord: discord.gg/Tp3M6GpdbQ',
      'conn.qrIgAlt': 'QR code for Instagram: instagram.com/blvck_barbers_',
      'edu.eyebrow': 'Education',
      'edu.title': 'Lessons by level and skill',
      'edu.lead': 'Pick a skill, watch the lesson and learn the technique step by step.',
      'filter.label': 'Filter lessons by skill',
      'filter.all': 'All',
      'filter.fade': 'Fade',
      'filter.beard': 'Beard',
      'filter.scissor': 'Scissor',
      'filter.styling': 'Styling',
      'filter.business': 'Business',
      'lvl.beginner': 'Beginner',
      'lvl.intermediate': 'Intermediate',
      'lvl.advanced': 'Advanced',
      'l1.title': 'Skin Fade – Mid Fade',
      'l1.desc': 'From consultation to the final check.',
      'l2.title': 'Low Fade – basics',
      'l2.desc': 'Where the fade starts and how to keep the line clean.',
      'l3.title': 'Beard line-up and shape',
      'l3.desc': 'Design the line around the face, not the other way round.',
      'l4.title': 'Scissor-over-comb',
      'l4.desc': 'Build the top and connect it to the sides.',
      'l5.title': 'Texture and styling',
      'l5.desc': 'Products, finishing and how to teach clients to style.',
      'l6.title': 'Pricing your chair',
      'l6.desc': 'A price that respects your time and your craft.',
      'paths.title': 'Learning paths',
      'paths.lead': "Don't dig through hundreds of materials. Pick a path and follow the steps.",
      'paths.a.title': 'Start barbering',
      'paths.b.title': 'Master the fade',
      'proj.eyebrow': 'BBC Projects',
      'proj.lead': 'Model → analysis → plan → execution → result, with photos for every stage.',
      'proj.compare': 'Drag to compare before and after',
      'proj.before': 'Before',
      'proj.after': 'After',
      'proj.phBefore': '[Add before photo]',
      'proj.phAfter': '[Add after photo]',
      'st1.n': 'Model', 'st1.d': 'hair type, density and what the client asked for.',
      'st2.n': 'Analysis', 'st2.d': 'growth patterns and the tricky areas.',
      'st3.n': 'Plan', 'st3.d': 'fade height, weight line and the order of tools.',
      'st4.n': 'Execution', 'st4.d': 'the cut in order, with clips from the key moments.',
      'st5.n': 'Result', 'st5.d': 'what worked and what to change next time.',
      'gaming.eyebrow': 'Gaming',
      'gaming.title': 'Blvck Barbers Gaming Community (BBGC)',
      'gaming.lead': 'We also run a gaming community: chats, play sessions and events, with barbers and gamers from around the world.',
      'gaming.b1': 'Chats and recommendations',
      'gaming.b2': 'Play sessions with members',
      'gaming.b3': 'BBC announcements and events',
      'gaming.cta': 'Join the community',
      'gaming.invite': 'Invite link:',
      'close.title': 'This is where barbers learn from barbers.',
      'footer.motto': "We don't cut hair. We sculpt attitude.",
      'footer.rights': '© 2026 Blvck Barbers Community'
    }
  };

  var root = document.documentElement;
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* 1. Language */
  function setLang(lang) {
    var d = DICT[lang] || DICT.en;
    var i, v, nodes;
    root.lang = lang;
    nodes = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < nodes.length; i++) {
      v = d[nodes[i].getAttribute('data-i18n')];
      if (v !== undefined) nodes[i].textContent = v;
    }
    nodes = document.querySelectorAll('[data-i18n-alt]');
    for (i = 0; i < nodes.length; i++) {
      v = d[nodes[i].getAttribute('data-i18n-alt')];
      if (v !== undefined) nodes[i].setAttribute('alt', v);
    }
    nodes = document.querySelectorAll('[data-i18n-aria]');
    for (i = 0; i < nodes.length; i++) {
      v = d[nodes[i].getAttribute('data-i18n-aria')];
      if (v !== undefined) nodes[i].setAttribute('aria-label', v);
    }
    nodes = document.querySelectorAll('[data-lang]');
    for (i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute('aria-pressed', String(nodes[i].getAttribute('data-lang') === lang));
    }
  }

  var saved = null;
  try { saved = window.localStorage.getItem('bbc-lang'); } catch (e) { saved = null; }
  var browserLang = (navigator.language || 'en').toLowerCase();
  var lang = (saved === 'ro' || saved === 'en') ? saved : (browserLang.indexOf('ro') === 0 ? 'ro' : 'en');
  setLang(lang);

  var langButtons = document.querySelectorAll('[data-lang]');
  for (var b = 0; b < langButtons.length; b++) {
    langButtons[b].addEventListener('click', function (e) {
      lang = e.currentTarget.getAttribute('data-lang');
      setLang(lang);
      try { window.localStorage.setItem('bbc-lang', lang); } catch (err) { /* storage unavailable: fine */ }
    });
  }

  /* 2. Lesson filters */
  var filterButtons = document.querySelectorAll('[data-filter]');
  var lessonCards = document.querySelectorAll('[data-skill]');
  for (var f = 0; f < filterButtons.length; f++) {
    filterButtons[f].addEventListener('click', function (e) {
      var target = e.currentTarget;
      var wanted = target.getAttribute('data-filter');
      var j, k;
      for (j = 0; j < filterButtons.length; j++) {
        filterButtons[j].setAttribute('aria-pressed', String(filterButtons[j] === target));
      }
      for (k = 0; k < lessonCards.length; k++) {
        lessonCards[k].hidden = !(wanted === 'all' || lessonCards[k].getAttribute('data-skill') === wanted);
      }
    });
  }

  /* 3. Before / after slider */
  var compare = document.querySelector('.compare');
  var range = document.querySelector('.cmp-range');
  if (compare && range) {
    var paint = function () { compare.style.setProperty('--pos', range.value + '%'); };
    range.addEventListener('input', paint);
    paint();
  }

  /* 4. Spotlight on cards (fine pointers only) */
  if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('.spot') : null;
      if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* 5. Motion */
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasLenis = typeof window.Lenis !== 'undefined';

  if (!reduce && hasGsap) {
    window.gsap.fromTo('.hero-title .line > span',
      { yPercent: 110 },
      { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.12 });
  }

  if (!reduce && hasLenis) {
    var lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: true });
    if (hasGsap) {
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var loop = function (t) { lenis.raf(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }
})();
