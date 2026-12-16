import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// =====================================================================
// 1. BILINGUAL DICTIONARY (ENGLISH default | SPANISH toggle)
// =====================================================================
const TRANSLATIONS = {
  en: {
    'brand.sub': 'Brazil ↔ USA',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.process': 'Process',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': 'Consult',
    'nav.ctaFull': 'Request Guidance',
    'hero.kicker': '10 Years Attorney in Brazil · Assisting Brazilians in the USA',
    'hero.demoTag': 'Demo Experience',
    'hero.titleHtml': 'Cross-border legal clarity, <em>crafted</em> without borders.',
    'hero.subtitle': 'LLC & EIN formation, Brazilian Tax Exit, Passports, Visas, Powers of Attorney, and Voter Registration — guided with precision, discretion, and 100% online support.',
    'hero.primaryCta': 'Request Guidance',
    'hero.secondaryCta': 'Chat on WhatsApp',
    'hero.metric1': 'Years practicing law in Brazil',
    'hero.metric2': 'Remote support across the USA',
    'hero.metric3': 'Bilingual legal experience',
    'hero.scroll': 'Scroll to explore',
    'services.kicker': 'Practice Areas',
    'services.heading': 'Tailored legal & documentary solutions.',
    'services.lead': 'Practical, discreet guidance to keep your tax, business, and consular matters aligned between Brazil and the United States.',
    'services.btn': 'Request this service',
    's1.title': 'LLC & EIN',
    's1.desc': 'Formation and registration of your U.S. business entity with EIN issuance and clear guidance for your first operational steps.',
    's1.t1': 'LLC Formation',
    's1.t2': 'EIN Filing',
    's2.title': 'Tax Exit (Saída Fiscal)',
    's2.desc': 'Official exit notice and final tax filing with Brazil’s Receita Federal to help prevent double taxation and protect your CPF status.',
    's2.t1': 'Final Exit Return',
    's2.t2': 'CPF Compliance',
    's3.title': 'Passports, Visas & Renewal',
    's3.desc': 'Full assistance preparing forms, scheduling consular appointments, and reviewing documents for passports, visas, and renewals.',
    's3.t1': 'BR Passport',
    's3.t2': 'Visas & Renewal',
    's4.title': 'Powers of Attorney',
    's4.desc': 'Carefully drafted public and private powers of attorney (Procurações) for real estate, banking, estates, and representation in Brazil.',
    's4.t1': 'Consular',
    's4.t2': 'Hague Apostille',
    's5.title': 'Voter Registration',
    's5.desc': 'Resolution of electoral obligations, absence justifications, clearance certificates, and transfer of your Título de Eleitor abroad.',
    's5.t1': 'TSE Compliance',
    's5.t2': 'US Transfer',
    's6.title': 'Brazil–USA Advisory',
    's6.desc': 'Not sure where to begin? Book a diagnostic session to map your documentary, tax, and asset priorities with total clarity.',
    's6.t1': 'Online Session',
    's6.t2': 'Action Plan',
    'interlude.kicker': 'Philosophy',
    'interlude.quote': '“Precision in every clause. Calm in every crossing.”',
    'interlude.caption': 'TRANSLegal Solutions · Sample Demo',
    'about.caption': 'Technical rigor and personal attention. Illustrative demo image.',
    'about.kicker': 'About the Attorney',
    'about.heading': '10 years of legal practice in Brazil, dedicated to Brazilians building life in the USA.',
    'about.p1': 'Living in the United States should never mean navigating Brazilian bureaucracy alone. TRANSLegal Solutions transforms complex procedures into calm, transparent, and well-structured steps.',
    'about.p2': 'Backed by a decade of legal practice in Brazil and focused on clients residing across the U.S., every file is managed directly — from LLC & EIN setup to powers of attorney, tax exit, and consular renewals.',
    'about.h1': 'A decade of hands-on legal practice in Brazil',
    'about.h2': 'Direct, plain-language guidance without unnecessary jargon',
    'about.h3': '100% remote support across all 50 U.S. states',
    'about.igLabel': 'Official Instagram · 1.5K+ followers',
    'about.igBtn': 'View Instagram',
    'process.kicker': 'Methodology',
    'process.heading': 'A seamless 4-chapter process.',
    'process.lead': 'Full visibility on checklists, timelines, and filings from your very first message.',
    'p1.title': 'Initial Contact',
    'p1.desc': 'Share your goal via WhatsApp or the demo enquiry form below.',
    'p2.title': 'Review & Checklist',
    'p2.desc': 'We assess your situation and provide a tailored document checklist.',
    'p3.title': 'Drafting & Filing',
    'p3.desc': 'Meticulous preparation of documents, forms, and agency follow-ups.',
    'p4.title': 'Secure Delivery',
    'p4.desc': 'Organized delivery of all receipts, protocols, and ongoing guidance.',
    'faq.kicker': 'Frequently Asked Questions',
    'faq.heading': 'Clear answers before we begin.',
    'faq.lead': 'The most common questions from Brazilians living in the United States about cross-border documents and tax compliance.',
    'f1.q': 'Do I need to travel to Brazil to sign a power of attorney?',
    'f1.a': 'In most cases, no. Powers of attorney can be executed through the Brazilian Consulate or with U.S. notarization and a Hague Apostille, and many electoral or tax matters are completed remotely.',
    'f2.q': 'What is a Brazilian Tax Exit (Saída Fiscal)?',
    'f2.a': 'The Exit Notice and Final Tax Return formally inform Brazil’s Receita Federal that you moved abroad. This helps prevent double taxation on U.S. income and keeps your CPF compliant.',
    'f3.q': 'Can you help beginners open an LLC and get an EIN?',
    'f3.a': 'Yes. We guide you through basic entity setup, state LLC registration, and obtaining the EIN from the IRS with transparent step-by-step clarity.',
    'f4.q': 'Do you work remotely across every U.S. state?',
    'f4.a': 'Yes. Consultations are held 100% online via WhatsApp and video call for clients living anywhere in the United States, with support in English and Spanish.',
    'f5.q': 'Does this demo website store or transmit my data?',
    'f5.a': 'No. This is strictly a demonstration interface. The form simulates submission locally in your browser — no personal data is stored or sent.',
    'contact.kicker': 'Private Desk',
    'contact.heading': 'Begin your cross-border consultation.',
    'contact.lead': 'Submit the demo enquiry form or connect directly via the official WhatsApp line.',
    'contact.demoPill': 'DEMO ONLY: no data is stored or transmitted.',
    'form.name': 'Full Name',
    'form.namePh': 'e.g. Camila Rocha',
    'form.nameErr': 'Please enter your name.',
    'form.email': 'Email Address',
    'form.emailPh': 'you@example.com',
    'form.emailErr': 'Please enter a valid email address.',
    'form.phone': 'WhatsApp / Phone (Optional)',
    'form.service': 'Service of Interest',
    'form.message': 'How can we assist you?',
    'form.msgPh': 'Briefly describe your situation...',
    'form.submit': 'Send Request (Demo)',
    'form.okTitle': 'Request Received (Demo)',
    'form.okDesc': 'Thank you for exploring this demo. No personal data was stored or transmitted.',
    'form.okRef': 'Demo reference:',
    'form.okService': 'Service:',
    'form.okReset': 'Send Another Request',
    'footer.desc': '10 years practicing law in Brazil, assisting Brazilians in the USA with cross-border legal and documentary solutions.',
    'footer.services': 'Services',
    'footer.s2': 'Tax Exit (Saída Fiscal)',
    'footer.s3': 'Passports & Visas',
    'footer.s4': 'Powers of Attorney',
    'footer.s5': 'Voter Registration',
    'footer.connect': 'Connect',
    'footer.formLink': 'Demo Enquiry Form',
    'footer.copy': '© 2026 TRANSLegal Solutions · Demo experience only. No data is collected. Not formal legal advice.',
    'footer.top': 'Top ↑',
  },
  es: {
    'brand.sub': 'Brasil ↔ EE. UU.',
    'nav.services': 'Servicios',
    'nav.about': 'Nosotros',
    'nav.process': 'Proceso',
    'nav.faq': 'Preguntas',
    'nav.contact': 'Contacto',
    'nav.cta': 'Consultar',
    'nav.ctaFull': 'Solicitar Asesoría',
    'hero.kicker': 'Abogada en Brasil hace 10 años · Asistiendo a brasileños en EE. UU.',
    'hero.demoTag': 'Experiencia Demo',
    'hero.titleHtml': 'Claridad legal transfronteriza, <em>diseñada</em> sin fronteras.',
    'hero.subtitle': 'Creación de LLC y EIN, Salida Fiscal de Brasil, Pasaportes, Visas, Poderes Notariales y Registro Electoral — con precisión, discreción y soporte 100% online.',
    'hero.primaryCta': 'Solicitar Asesoría',
    'hero.secondaryCta': 'Hablar por WhatsApp',
    'hero.metric1': 'Años ejerciendo en Brasil',
    'hero.metric2': 'Atención remota en EE. UU.',
    'hero.metric3': 'Atención legal bilingüe',
    'hero.scroll': 'Desplaza para explorar',
    'services.kicker': 'Áreas de Práctica',
    'services.heading': 'Soluciones legales y documentales a medida.',
    'services.lead': 'Asesoría práctica y discreta para mantener tus trámites fiscales, empresariales y consulares en orden entre Brasil y Estados Unidos.',
    'services.btn': 'Solicitar este servicio',
    's1.title': 'LLC & EIN',
    's1.desc': 'Constitución y registro de tu empresa en EE. UU. con emisión del EIN y orientación clara para tus primeros pasos operativos.',
    's1.t1': 'Creación de LLC',
    's1.t2': 'Registro EIN',
    's2.title': 'Salida Fiscal (Saída Fiscal)',
    's2.desc': 'Comunicación y declaración de salida definitiva ante la Receita Federal de Brasil para evitar doble tributación y cuidar tu CPF.',
    's2.t1': 'Salida Definitiva',
    's2.t2': 'CPF al Día',
    's3.title': 'Pasaportes, Visas y Renovación',
    's3.desc': 'Asistencia integral en formularios, citas consulares y revisión de documentos para pasaportes, visas y renovaciones.',
    's3.t1': 'Pasaporte BR',
    's3.t2': 'Visas y Renovación',
    's4.title': 'Poderes Notariales',
    's4.desc': 'Redacción cuidadosa de poderes públicos y privados (Procurações) para inmuebles, bancos, herencias y representación en Brasil.',
    's4.t1': 'Consular',
    's4.t2': 'Apostilla de La Haya',
    's5.title': 'Registro Electoral',
    's5.desc': 'Regularización electoral, justificaciones de ausencia, certificados de cumplimiento y traslado del Título de Eleitor al exterior.',
    's5.t1': 'Cumplimiento TSE',
    's5.t2': 'Traslado EE. UU.',
    's6.title': 'Asesoría Brasil–EE. UU.',
    's6.desc': '¿No sabes por dónde empezar? Agenda una sesión de diagnóstico para priorizar tus trámites documentales, fiscales y patrimoniales.',
    's6.t1': 'Sesión Online',
    's6.t2': 'Plan de Acción',
    'interlude.kicker': 'Filosofía',
    'interlude.quote': '“Precisión en cada cláusula. Calma en cada frontera.”',
    'interlude.caption': 'TRANSLegal Solutions · Demo Ilustrativo',
    'about.caption': 'Rigor técnico y atención personalizada. Imagen ilustrativa (demo).',
    'about.kicker': 'Sobre la Especialista',
    'about.heading': '10 años de práctica legal en Brasil dedicados a brasileños que construyen su vida en EE. UU.',
    'about.p1': 'Vivir en Estados Unidos no debe significar enfrentar la burocracia brasileña en soledad. TRANSLegal Solutions convierte procesos complejos en pasos claros, transparentes y estructurados.',
    'about.p2': 'Con una década de experiencia jurídica en Brasil y enfoque en clientes en todo EE. UU., cada caso se gestiona directamente — desde tu LLC y EIN hasta poderes, salida fiscal y renovaciones consulares.',
    'about.h1': 'Una década de experiencia legal real en Brasil',
    'about.h2': 'Orientación directa y clara, sin tecnicismos innecesarios',
    'about.h3': 'Soporte 100% remoto en los 50 estados de EE. UU.',
    'about.igLabel': 'Instagram Oficial · 1.5K+ seguidores',
    'about.igBtn': 'Ver Instagram',
    'process.kicker': 'Metodología',
    'process.heading': 'Un proceso fluido en 4 capítulos.',
    'process.lead': 'Visibilidad total sobre listas de documentos, plazos y presentaciones desde el primer mensaje.',
    'p1.title': 'Contacto Inicial',
    'p1.desc': 'Cuéntanos tu necesidad por WhatsApp o mediante el formulario demo.',
    'p2.title': 'Revisión y Checklist',
    'p2.desc': 'Evaluamos tu caso y te enviamos la lista exacta de documentos.',
    'p3.title': 'Redacción y Trámite',
    'p3.desc': 'Preparación minuciosa de formularios, documentos y seguimiento.',
    'p4.title': 'Entrega Segura',
    'p4.desc': 'Entrega organizada de comprobantes, protocolos y guía futura.',
    'faq.kicker': 'Preguntas Frecuentes',
    'faq.heading': 'Respuestas claras antes de comenzar.',
    'faq.lead': 'Las dudas más comunes de brasileños residentes en Estados Unidos sobre documentos y cumplimiento fiscal.',
    'f1.q': '¿Necesito viajar a Brasil para firmar un poder notarial?',
    'f1.a': 'En la mayoría de los casos, no. Los poderes pueden realizarse ante el Consulado Brasileño o mediante notarización y Apostilla de La Haya en EE. UU.',
    'f2.q': '¿Qué es la Salida Fiscal (Saída Fiscal) de Brasil?',
    'f2.a': 'Es la comunicación y declaración final ante la Receita Federal que informa tu residencia en el exterior, ayudando a evitar doble tributación y problemas con el CPF.',
    'f3.q': '¿Ayudan a principiantes a abrir una LLC y obtener el EIN?',
    'f3.a': 'Sí. Te guiamos en la estructura básica, el registro estatal de la LLC y la solicitud del EIN ante el IRS paso a paso.',
    'f4.q': '¿Atienden de forma remota en cualquier estado de EE. UU.?',
    'f4.a': 'Sí. Todas las consultas son 100% online por WhatsApp y videollamada en todo Estados Unidos, con atención en inglés y español.',
    'f5.q': '¿Este sitio demo guarda o envía mis datos personales?',
    'f5.a': 'No. Esta es únicamente una demostración. El formulario simula el envío de forma local en tu navegador y ningún dato se almacena ni se transmite.',
    'contact.kicker': 'Atención Privada',
    'contact.heading': 'Comienza tu consulta transfronteriza.',
    'contact.lead': 'Completa el formulario demo o escríbenos directamente por WhatsApp oficial.',
    'contact.demoPill': 'SOLO DEMO: no se almacena ni envía ningún dato.',
    'form.name': 'Nombre completo',
    'form.namePh': 'ej. Camila Rocha',
    'form.nameErr': 'Por favor, ingresa tu nombre.',
    'form.email': 'Correo electrónico',
    'form.emailPh': 'tu@ejemplo.com',
    'form.emailErr': 'Por favor, ingresa un correo válido.',
    'form.phone': 'WhatsApp / Teléfono (Opcional)',
    'form.service': 'Servicio de interés',
    'form.message': '¿Cómo podemos ayudarte?',
    'form.msgPh': 'Describe brevemente tu situación...',
    'form.submit': 'Enviar Solicitud (Demo)',
    'form.okTitle': 'Solicitud Recibida (Demo)',
    'form.okDesc': 'Gracias por probar esta demo. No se almacenó ni transmitió ningún dato personal.',
    'form.okRef': 'Referencia demo:',
    'form.okService': 'Servicio:',
    'form.okReset': 'Enviar Otra Solicitud',
    'footer.desc': '10 años ejerciendo en Brasil, ayudando a brasileños en EE. UU. con soluciones legales y documentales.',
    'footer.services': 'Servicios',
    'footer.s2': 'Salida Fiscal',
    'footer.s3': 'Pasaportes y Visas',
    'footer.s4': 'Poderes Notariales',
    'footer.s5': 'Registro Electoral',
    'footer.connect': 'Contacto',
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
  const loader = document.getElementById('app-loader');
  if (loader) loader.classList.add('hidden');
};
window.addEventListener('load', () => setTimeout(hideLoader, 650));
setTimeout(hideLoader, 1600);

// =====================================================================
// 3. LENIS SMOOTH SCROLL + SCROLL PROGRESS + NAVBAR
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
    const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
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
// 4. CINEMATIC HERO GOLD-DUST PARTICLES
// =====================================================================
(function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const count = 38;
  const particles = [];

  function resize() {
    width = canvas.width = canvas.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.offsetHeight || window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.25 + 0.06),
      alpha: Math.random() * 0.45 + 0.12,
    });
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(216, 178, 114, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// =====================================================================
// 5. SPOTLIGHT HOVER TRACKING ON CARDS
// =====================================================================
document.querySelectorAll('.spotlight-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// =====================================================================
// 6. MOBILE MENU DRAWER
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
// 7. FAQ ACCORDION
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
// 8. DEMO ENQUIRY FORM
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

  const nameVal = nameInput?.value.trim() || '';
  const emailVal = emailInput?.value.trim() || '';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nameVal) {
    nameError?.classList.add('visible');
    valid = false;
  } else {
    nameError?.classList.remove('visible');
  }

  if (!emailRegex.test(emailVal)) {
    emailError?.classList.add('visible');
    valid = false;
  } else {
    emailError?.classList.remove('visible');
  }

  if (!valid) return;

  const code = Math.floor(1000 + Math.random() * 9000);
  if (summaryRef) summaryRef.textContent = `#TLS-DEMO-${code}`;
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
// 9. GSAP CINEMATIC CHOREOGRAPHY & PARALLAX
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
    scrollTrigger: {
      trigger: heading,
      start: 'top 86%',
      once: true,
    },
  });
});

gsap.utils.toArray('.service-card, .process-step, .faq-item').forEach((el) => {
  gsap.from(el, {
    y: 24,
    opacity: 0,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      once: true,
    },
  });
});

gsap.to('.parallax-img', {
  yPercent: 14,
  ease: 'none',
  scrollTrigger: {
    trigger: '.cinematic-interlude',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});

gsap.to('.parallax-img-subtle', {
  yPercent: 6,
  scale: 1.05,
  ease: 'none',
  scrollTrigger: {
    trigger: '.parallax-frame',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});

gsap.from('.interlude-quote', {
  y: 30,
  opacity: 0,
  duration: 1.05,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.cinematic-interlude',
    start: 'top 72%',
    once: true,
  },
});
