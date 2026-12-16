import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// =====================================================================
// 1. BILINGUAL DICTIONARY (ENGLISH default | SPANISH toggle)
// =====================================================================
const TRANSLATIONS = {
  en: {
    'brand.sub': 'Solutions · Brazil ↔ USA',
    'nav.services': 'Practice',
    'nav.charter': 'Standards',
    'nav.about': 'Counsel',
    'nav.process': 'Process',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': 'Private Desk',
    'nav.ctaFull': 'Request Consultation',
    'hero.kicker': '10 Years Attorney in Brazil · Private Client Support',
    'hero.demoTag': 'Demo Edition',
    'hero.titleHtml': 'Quiet authority in <em>cross-border</em> legal clarity.',
    'hero.subtitle': 'Discreet advisory for Brazilians in the United States — LLC & EIN structuring, Brazilian Tax Exit, Passports, Visas, Powers of Attorney, and Voter Registration.',
    'hero.primaryCta': 'Schedule Consultation',
    'hero.secondaryCta': 'Direct WhatsApp',
    'hero.metric1': 'Years practicing law in Brazil',
    'hero.metric2': 'Remote private support in the USA',
    'hero.metric3': 'Bilingual executive desk',
    'hero.scroll': 'Explore',
    'm.tax': 'Tax Exit',
    'm.passport': 'Passports & Visas',
    'm.poa': 'Powers of Attorney',
    'm.voter': 'Voter Registration',
    'm.advisory': 'Private Advisory',
    'services.kicker': 'Practice Areas',
    'services.heading': 'Six pillars of cross-border representation.',
    'services.lead': 'Meticulous documentary, fiscal, and corporate guidance tailored for Brazilians building, investing, and living across the United States.',
    'services.btn': 'Inquire',
    's1.title': 'LLC & EIN',
    's1.desc': 'U.S. entity structuring, state formation, and EIN registration — built with precision for founders and independent professionals.',
    's1.t1': 'LLC Formation',
    's1.t2': 'EIN Filing',
    's2.title': 'Tax Exit (Saída Fiscal)',
    's2.desc': 'Formal exit notice and final tax filing with Brazil’s Receita Federal to safeguard CPF compliance and avoid unintended double taxation.',
    's2.t1': 'Final Exit Return',
    's2.t2': 'CPF Compliance',
    's3.title': 'Passports, Visas & Renewal',
    's3.desc': 'End-to-end dossier preparation, consular appointment guidance, and careful document review for passports, visas, and renewals.',
    's3.t1': 'BR Passport',
    's3.t2': 'Visas & Renewal',
    's4.title': 'Powers of Attorney',
    's4.desc': 'Bespoke public and private powers of attorney (Procurações) for real estate, banking, estates, and representation without travel.',
    's4.t1': 'Consular',
    's4.t2': 'Hague Apostille',
    's5.title': 'Voter Registration',
    's5.desc': 'Electoral regularization, absence justifications, clearance certificates, and seamless transfer of your Título de Eleitor abroad.',
    's5.t1': 'TSE Compliance',
    's5.t2': 'US Transfer',
    's6.title': 'Brazil–USA Advisory',
    's6.desc': 'A confidential diagnostic session to prioritize your documentary, fiscal, and asset roadmap across both jurisdictions.',
    's6.t1': 'Private Session',
    's6.t2': 'Roadmap',
    'c1.title': 'Discretion',
    'c1.desc': 'Every matter is handled confidentially and directly, without hand-offs or impersonal call centers.',
    'c2.title': 'Precision',
    'c2.desc': 'Ten years of Brazilian legal rigor applied carefully to cross-border filings, drafts, and consular protocols.',
    'c3.title': 'Clarity',
    'c3.desc': 'Straightforward checklists, transparent timelines, and direct communication in English or Spanish.',
    'interlude.kicker': 'Philosophy',
    'interlude.quote': '“Precision in every clause. Calm in every crossing.”',
    'interlude.caption': 'TRANSLegal Solutions · Private Client Demo',
    'about.caption': 'Counsel & documentation desk. Illustrative demo image.',
    'about.kicker': 'The Counsel',
    'about.heading': 'A decade of legal practice in Brazil, dedicated to Brazilians in the USA.',
    'about.p1': 'Building a life in the United States should never mean facing Brazilian legal bureaucracy alone. TRANSLegal Solutions transforms intricate requirements into calm, deliberate, and well-executed steps.',
    'about.p2': 'With ten years of legal experience in Brazil and a dedicated focus on clients residing across the U.S., every engagement receives personal oversight — from LLC & EIN setup to tax exits, powers of attorney, and consular renewals.',
    'about.sigRole': 'Cross-Border Legal & Documentary Desk · Brazil ↔ USA',
    'about.igLabel': 'Official Instagram · 1.5K+ followers',
    'about.igBtn': 'View Instagram',
    'process.kicker': 'Methodology',
    'process.heading': 'Four deliberate chapters.',
    'process.lead': 'Measured pacing, structured documentation, and clear status updates from intake to completion.',
    'p1.title': 'Private Intake',
    'p1.desc': 'Share your objectives via WhatsApp or the confidential demo brief below.',
    'p2.title': 'Assessment',
    'p2.desc': 'We evaluate your posture and issue an exact documentary checklist.',
    'p3.title': 'Execution',
    'p3.desc': 'Careful drafting, filing preparation, and active follow-up with authorities.',
    'p4.title': 'Dossier Delivery',
    'p4.desc': 'Organized archive of all protocols, receipts, and ongoing guidance.',
    'faq.kicker': 'Briefings',
    'faq.heading': 'Key questions, answered directly.',
    'faq.lead': 'Concise clarity on common cross-border filings for Brazilians living in the United States.',
    'f1.q': 'Do I need to travel to Brazil to sign a power of attorney?',
    'f1.a': 'In most cases, no. Powers of attorney can be executed through the Brazilian Consulate or with U.S. notarization and a Hague Apostille, and many electoral or tax matters are completed remotely.',
    'f2.q': 'What is a Brazilian Tax Exit (Saída Fiscal)?',
    'f2.a': 'The Exit Notice and Final Tax Return formally inform Brazil’s Receita Federal that you moved abroad. This helps prevent double taxation on U.S. income and keeps your CPF compliant.',
    'f3.q': 'Can you help open an LLC and obtain an EIN?',
    'f3.a': 'Yes. We guide you through basic entity setup, state LLC registration, and obtaining the EIN from the IRS with transparent step-by-step clarity.',
    'f4.q': 'Do you work remotely across every U.S. state?',
    'f4.a': 'Yes. Consultations are held 100% online via WhatsApp and video call for clients living anywhere in the United States, with support in English and Spanish.',
    'f5.q': 'Does this demo website store or transmit my data?',
    'f5.a': 'No. This is strictly a demonstration interface. The form simulates submission locally in your browser — no personal data is stored or sent.',
    'contact.kicker': 'Private Desk',
    'contact.heading': 'Initiate your consultation.',
    'contact.lead': 'Submit a confidential demo brief alongside, or connect directly on the official WhatsApp line.',
    'contact.demoPill': 'DEMO ONLY: no data is stored or transmitted.',
    'form.name': 'Full Name',
    'form.namePh': 'e.g. Camila Rocha',
    'form.nameErr': 'Please enter your name.',
    'form.email': 'Email Address',
    'form.emailPh': 'you@example.com',
    'form.emailErr': 'Please enter a valid email address.',
    'form.phone': 'WhatsApp / Phone (Optional)',
    'form.service': 'Matter of Interest',
    'form.message': 'Brief Overview',
    'form.msgPh': 'Briefly describe your situation...',
    'form.submit': 'Submit Brief (Demo)',
    'form.okTitle': 'Brief Received (Demo)',
    'form.okDesc': 'Thank you for testing this demo. No personal data was stored or transmitted.',
    'form.okRef': 'Demo Dossier:',
    'form.okService': 'Matter:',
    'form.okReset': 'Submit Another Brief',
    'footer.desc': '10 years practicing law in Brazil, assisting Brazilians in the USA with cross-border legal and documentary solutions.',
    'footer.services': 'Practice',
    'footer.s2': 'Tax Exit (Saída Fiscal)',
    'footer.s3': 'Passports & Visas',
    'footer.s4': 'Powers of Attorney',
    'footer.s5': 'Voter Registration',
    'footer.connect': 'Direct Desk',
    'footer.formLink': 'Demo Enquiry Brief',
    'footer.copy': '© 2026 TRANSLegal Solutions · Demo experience only. No data is collected. Not formal legal advice.',
    'footer.top': 'Top ↑',
  },
  es: {
    'brand.sub': 'Solutions · Brasil ↔ EE. UU.',
    'nav.services': 'Práctica',
    'nav.charter': 'Estándares',
    'nav.about': 'Dirección',
    'nav.process': 'Proceso',
    'nav.faq': 'Preguntas',
    'nav.contact': 'Contacto',
    'nav.cta': 'Mesa Privada',
    'nav.ctaFull': 'Solicitar Consulta',
    'hero.kicker': 'Abogada en Brasil hace 10 años · Atención Privada',
    'hero.demoTag': 'Edición Demo',
    'hero.titleHtml': 'Autoridad serena en claridad legal <em>transfronteriza</em>.',
    'hero.subtitle': 'Asesoría discreta para brasileños en Estados Unidos — estructura de LLC y EIN, Salida Fiscal de Brasil, Pasaportes, Visas, Poderes Notariales y Registro Electoral.',
    'hero.primaryCta': 'Agendar Consulta',
    'hero.secondaryCta': 'WhatsApp Directo',
    'hero.metric1': 'Años ejerciendo en Brasil',
    'hero.metric2': 'Soporte privado remoto en EE. UU.',
    'hero.metric3': 'Mesa ejecutiva bilingüe',
    'hero.scroll': 'Explorar',
    'm.tax': 'Salida Fiscal',
    'm.passport': 'Pasaportes y Visas',
    'm.poa': 'Poderes Notariales',
    'm.voter': 'Registro Electoral',
    'm.advisory': 'Asesoría Privada',
    'services.kicker': 'Áreas de Práctica',
    'services.heading': 'Seis pilares de representación transfronteriza.',
    'services.lead': 'Asesoría documental, fiscal y corporativa meticulosa para brasileños que emprenden, invierten y viven en Estados Unidos.',
    'services.btn': 'Consultar',
    's1.title': 'LLC & EIN',
    's1.desc': 'Estructuración societaria en EE. UU., registro estatal y emisión del EIN — diseñado con precisión para fundadores y profesionales.',
    's1.t1': 'Creación LLC',
    's1.t2': 'Registro EIN',
    's2.title': 'Salida Fiscal (Saída Fiscal)',
    's2.desc': 'Aviso formal y declaración final ante la Receita Federal de Brasil para proteger tu CPF y evitar doble tributación.',
    's2.t1': 'Salida Definitiva',
    's2.t2': 'CPF al Día',
    's3.title': 'Pasaportes, Visas y Renovación',
    's3.desc': 'Preparación integral de expedientes, gestión de citas consulares y revisión minuciosa para pasaportes, visas y renovaciones.',
    's3.t1': 'Pasaporte BR',
    's3.t2': 'Visas y Renovación',
    's4.title': 'Poderes Notariales',
    's4.desc': 'Poderes públicos y privados (Procurações) a medida para inmuebles, banca, sucesiones y representación sin viajar.',
    's4.t1': 'Consular',
    's4.t2': 'Apostilla de La Haya',
    's5.title': 'Registro Electoral',
    's5.desc': 'Regularización electoral, justificaciones, certificados de cumplimiento y traslado del Título de Eleitor al exterior.',
    's5.t1': 'Cumplimiento TSE',
    's5.t2': 'Traslado EE. UU.',
    's6.title': 'Asesoría Brasil–EE. UU.',
    's6.desc': 'Una sesión confidencial de diagnóstico para priorizar tu hoja de ruta documental, fiscal y patrimonial en ambos países.',
    's6.t1': 'Sesión Privada',
    's6.t2': 'Hoja de Ruta',
    'c1.title': 'Discreción',
    'c1.desc': 'Cada asunto se gestiona de forma confidencial y directa, sin intermediarios ni centros de llamadas impersonales.',
    'c2.title': 'Precisión',
    'c2.desc': 'Diez años de rigor jurídico brasileño aplicados con cuidado a trámites, borradores y protocolos consulares.',
    'c3.title': 'Claridad',
    'c3.desc': 'Listas claras, plazos transparentes y comunicación directa en inglés o español.',
    'interlude.kicker': 'Filosofía',
    'interlude.quote': '“Precisión en cada cláusula. Calma en cada frontera.”',
    'interlude.caption': 'TRANSLegal Solutions · Demo Privado',
    'about.caption': 'Mesa de dirección y documentación. Imagen ilustrativa (demo).',
    'about.kicker': 'La Dirección',
    'about.heading': 'Una década de práctica legal en Brasil dedicada a brasileños en EE. UU.',
    'about.p1': 'Construir una vida en Estados Unidos nunca debería significar enfrentar la burocracia brasileña en soledad. TRANSLegal Solutions convierte requisitos complejos en pasos serenos y bien ejecutados.',
    'about.p2': 'Con diez años de experiencia legal en Brasil y enfoque dedicado a clientes en todo EE. UU., cada caso recibe supervisión personal — desde LLC y EIN hasta salida fiscal, poderes y renovaciones consulares.',
    'about.sigRole': 'Mesa Legal y Documental Transfronteriza · Brasil ↔ EE. UU.',
    'about.igLabel': 'Instagram Oficial · 1.5K+ seguidores',
    'about.igBtn': 'Ver Instagram',
    'process.kicker': 'Metodología',
    'process.heading': 'Cuatro capítulos deliberados.',
    'process.lead': 'Ritmo medido, documentación estructurada y actualizaciones claras desde la apertura hasta la entrega.',
    'p1.title': 'Recepción Privada',
    'p1.desc': 'Comparte tus objetivos por WhatsApp o mediante el breve formulario demo.',
    'p2.title': 'Evaluación',
    'p2.desc': 'Analizamos tu situación y emitimos la lista exacta de documentos.',
    'p3.title': 'Ejecución',
    'p3.desc': 'Redacción cuidadosa, preparación de trámites y seguimiento activo.',
    'p4.title': 'Entrega del Dossier',
    'p4.desc': 'Archivo organizado de protocolos, comprobantes y guía continua.',
    'faq.kicker': 'Informes',
    'faq.heading': 'Preguntas clave, respuestas directas.',
    'faq.lead': 'Claridad concisa sobre trámites transfronterizos frecuentes para brasileños en Estados Unidos.',
    'f1.q': '¿Necesito viajar a Brasil para firmar un poder notarial?',
    'f1.a': 'En la mayoría de los casos, no. Los poderes pueden realizarse ante el Consulado Brasileño o con notarización y Apostilla de La Haya en EE. UU.',
    'f2.q': '¿Qué es la Salida Fiscal (Saída Fiscal) de Brasil?',
    'f2.a': 'Es el aviso formal y la declaración final ante la Receita Federal que informa tu residencia en el exterior, ayudando a evitar doble tributación.',
    'f3.q': '¿Ayudan a abrir una LLC y obtener el EIN?',
    'f3.a': 'Sí. Te guiamos en la estructura básica, el registro estatal de la LLC y la solicitud del EIN ante el IRS con total claridad.',
    'f4.q': '¿Atienden de forma remota en cualquier estado de EE. UU.?',
    'f4.a': 'Sí. Todas las consultas son 100% online por WhatsApp y videollamada en todo Estados Unidos, en inglés y español.',
    'f5.q': '¿Este sitio demo guarda o envía mis datos personales?',
    'f5.a': 'No. Esta es únicamente una interfaz de demostración. El formulario simula el envío localmente en tu navegador.',
    'contact.kicker': 'Mesa Privada',
    'contact.heading': 'Inicia tu consulta.',
    'contact.lead': 'Envía un breve expediente demo o conéctate directamente por la línea oficial de WhatsApp.',
    'contact.demoPill': 'SOLO DEMO: no se almacena ni envía ningún dato.',
    'form.name': 'Nombre completo',
    'form.namePh': 'ej. Camila Rocha',
    'form.nameErr': 'Por favor, ingresa tu nombre.',
    'form.email': 'Correo electrónico',
    'form.emailPh': 'tu@ejemplo.com',
    'form.emailErr': 'Por favor, ingresa un correo válido.',
    'form.phone': 'WhatsApp / Teléfono (Opcional)',
    'form.service': 'Asunto de interés',
    'form.message': 'Resumen breve',
    'form.msgPh': 'Describe brevemente tu situación...',
    'form.submit': 'Enviar Expediente (Demo)',
    'form.okTitle': 'Expediente Recibido (Demo)',
    'form.okDesc': 'Gracias por probar esta demo. No se almacenó ni transmitió ningún dato personal.',
    'form.okRef': 'Expediente Demo:',
    'form.okService': 'Asunto:',
    'form.okReset': 'Enviar Otro Expediente',
    'footer.desc': '10 años ejerciendo en Brasil, ayudando a brasileños en EE. UU. con soluciones legales y documentales.',
    'footer.services': 'Práctica',
    'footer.s2': 'Salida Fiscal',
    'footer.s3': 'Pasaportes y Visas',
    'footer.s4': 'Poderes Notariales',
    'footer.s5': 'Registro Electoral',
    'footer.connect': 'Mesa Directa',
    'footer.formLink': 'Formulario Demo',
    'footer.copy': '© 2026 TRANSLegal Solutions · Solo demostración (Demo). No se recopilan datos. No constituye asesoría legal formal.',
    'footer.top': 'Arriba ↑',
  },
};

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang === 'es' ? 'es' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key === 'hero.title' && dict['hero.titleHtml']) {
      el.innerHTML = dict['hero.titleHtml'];
      return;
    }
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isMatch = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});

// =====================================================================
// 2. CURTAIN LOADER
// =====================================================================
const hideLoader = () => {
  document.getElementById('app-loader')?.classList.add('hidden');
};
window.addEventListener('load', () => setTimeout(hideLoader, 700));
setTimeout(hideLoader, 1600);

// =====================================================================
// 3. CUSTOM PRECISION CURSOR (Fine pointer desktops)
// =====================================================================
(function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  }, { passive: true });

  function renderRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);

  const interactive = 'a, button, .service-cell, .faq-question, input, select, textarea';
  document.querySelectorAll(interactive).forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('active'));
  });
})();

// =====================================================================
// 4. LENIS SMOOTH SCROLL + SCROLL PROGRESS + NAVBAR
// =====================================================================
const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const navbar = document.querySelector('.site-navbar');
const progressBar = document.getElementById('scroll-progress-bar');

function onScrollUI() {
  const scrollY = window.scrollY;
  navbar?.classList.toggle('scrolled', scrollY > 40);
  if (progressBar) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0}%`;
  }
}
window.addEventListener('scroll', onScrollUI, { passive: true });
onScrollUI();

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    closeMobileMenu();

    const service = anchor.getAttribute('data-service');
    if (service) {
      const select = document.getElementById('enquiry-service');
      if (select) select.value = service;
    }

    lenis.scrollTo(target, { offset: -70 });
  });
});

// =====================================================================
// 5. HERO GOLD-DUST PARTICLES
// =====================================================================
(function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const particles = [];

  function resize() {
    width = canvas.width = canvas.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.offsetHeight || window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (let i = 0; i < 40; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -(Math.random() * 0.22 + 0.05),
      alpha: Math.random() * 0.42 + 0.1,
    });
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 191, 132, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// =====================================================================
// 6. SPOTLIGHT GLOW TRACKING
// =====================================================================
document.querySelectorAll('.spotlight-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// =====================================================================
// 7. MOBILE MENU DRAWER
// =====================================================================
const mobileToggle = document.getElementById('mobile-menu-toggle');
const mobileClose = document.getElementById('mobile-menu-close');
const mobileDrawer = document.getElementById('mobile-menu-drawer');
const mobileBackdrop = document.getElementById('mobile-menu-backdrop');

function openMobileMenu() {
  mobileDrawer?.classList.add('open');
  mobileBackdrop?.classList.add('open');
  mobileDrawer?.setAttribute('aria-hidden', 'false');
  mobileToggle?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileDrawer?.classList.remove('open');
  mobileBackdrop?.classList.remove('open');
  mobileDrawer?.setAttribute('aria-hidden', 'true');
  mobileToggle?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

mobileToggle?.addEventListener('click', openMobileMenu);
mobileClose?.addEventListener('click', closeMobileMenu);
mobileBackdrop?.addEventListener('click', closeMobileMenu);

// =====================================================================
// 8. FAQ ACCORDION
// =====================================================================
document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    if (!item) return;
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach((other) => {
      other.classList.remove('active');
      other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

// =====================================================================
// 9. DEMO ENQUIRY FORM
// =====================================================================
const form = document.getElementById('enquiry-form');
const successBox = document.getElementById('enquiry-success');
const resetBtn = document.getElementById('reset-enquiry-btn');
const nameInput = document.getElementById('enquiry-name');
const emailInput = document.getElementById('enquiry-email');
const serviceSelect = document.getElementById('enquiry-service');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const summaryRef = document.getElementById('summary-ref');
const summaryService = document.getElementById('summary-service');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  if (!(nameInput?.value.trim())) {
    nameError?.classList.add('visible');
    valid = false;
  } else {
    nameError?.classList.remove('visible');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput?.value.trim() || '')) {
    emailError?.classList.add('visible');
    valid = false;
  } else {
    emailError?.classList.remove('visible');
  }

  if (!valid) return;

  if (summaryRef) summaryRef.textContent = `#TLS-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
  if (summaryService && serviceSelect) summaryService.textContent = serviceSelect.value;

  form.style.display = 'none';
  if (successBox) successBox.style.display = 'block';
});

resetBtn?.addEventListener('click', () => {
  form?.reset();
  nameError?.classList.remove('visible');
  emailError?.classList.remove('visible');
  if (successBox) successBox.style.display = 'none';
  if (form) form.style.display = 'flex';
});

// =====================================================================
// 10. GSAP CHOREOGRAPHY & PARALLAX
// =====================================================================
gsap.from('.hero-anim', {
  y: 28,
  opacity: 0,
  duration: 0.95,
  stagger: 0.12,
  ease: 'power3.out',
  delay: 0.55,
});

gsap.utils.toArray('.reveal-text').forEach((heading) => {
  gsap.from(heading, {
    y: 26,
    opacity: 0,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
  });
});

gsap.utils.toArray('.service-cell, .charter-item, .process-node, .faq-item').forEach((el) => {
  gsap.from(el, {
    y: 22,
    opacity: 0,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  });
});

gsap.to('.parallax-img', {
  yPercent: 14,
  ease: 'none',
  scrollTrigger: { trigger: '.cinematic-interlude', start: 'top bottom', end: 'bottom top', scrub: true },
});

gsap.to('.parallax-img-subtle', {
  yPercent: 6,
  scale: 1.05,
  ease: 'none',
  scrollTrigger: { trigger: '.parallax-frame', start: 'top bottom', end: 'bottom top', scrub: true },
});

gsap.from('.interlude-quote', {
  y: 30,
  opacity: 0,
  duration: 1.05,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.cinematic-interlude', start: 'top 72%', once: true },
});
