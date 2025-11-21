// Sticky header solidity
const header = document.querySelector('.site-header');
const langToggleBtn = document.querySelector('[data-toggle-lang]');
const rootHtml = document.documentElement;

const translations = {
  et: {
    'nav.apartments': 'Korterid',
    'nav.views': 'Vaated ja asukoht',
    'nav.building': 'Hoone',
    'nav.floorplans': 'Korruseplaanid',
    'nav.process': 'Ostuprotsess',
    'nav.cta': 'Broneeri tuur',
    'hero.scroll': 'Keri',
    'proof.floors.label': 'Korrused',
    'proof.floors.value': '7–30',
    'proof.design.label': 'Disain',
    'proof.design.value': 'Vaatepõhine',
    'proof.cert.label': 'Sertifikaat',
    'proof.cert.value': 'LEED Platinum siht',
    'proof.parking.label': 'Parkimine',
    'proof.parking.value': 'Maa-alune',
    'proof.finishes.label': 'Viimistlused',
    'proof.finishes.value': 'Premium',
    'views.heading': 'Vaated ja asukoht',
    'views.sub': 'Panoraamid suundade kaupa. Lülita päev/öö ja võrdle vaateid.',
    'views.day': 'Päev',
    'views.night': 'Öö',
    'views.note': 'Äripiirkonna süda • Stockmann 1 min • Vanalinn ~8–10 min',
    'availability.heading': 'Saadavus',
    'availability.sub': 'Valitud korterid. Täielik kataloog ja võrdlus ilmuvad koos automaatse sünkimisega.',
    'availability.card1.title': '2-toaline • Korrus 14 • Ida',
    'availability.card1.fact1': '68 m² neto',
    'availability.card1.fact2': 'Rõdu 6 m²',
    'availability.card1.fact3': '€420 000',
    'availability.card2.title': '3-toaline • Korrus 22 • Põhi',
    'availability.card2.fact1': '98 m² neto',
    'availability.card2.fact2': 'Rõdu 10 m²',
    'availability.card2.fact3': '€690 000',
    'availability.card3.title': 'Penthouse • Korrus 29 • Lõuna',
    'availability.card3.fact1': '162 m² neto',
    'availability.card3.fact2': 'Terrass 28 m²',
    'availability.card3.fact3': 'Hind päringu alusel',
    'availability.card.cta': 'Vaata lähemalt',
    'building.heading': 'Hoone ja mugavused',
    'building.sub': 'LEED Platinum sihtmärk kõrghoone turvalise fuajee, liftide, pakiautomaatide ning maa-aluse parkimisega, sh EV-valmidus.',
    'building.list1': 'Elanike lounge ja privaatne söögiala',
    'building.list2': 'Heaolu: jõusaal, saun ja spaa',
    'building.list3': 'Rattahoidla ja panipaigad',
    'floorplans.heading': 'Korruseplaanid ja vertikaalid',
    'floorplans.sub': 'Avasta korpuseid 7–30 ja laadi alla täismahus korruseplaanid. Interaktiivsed vaated lisanduvad otseandmete sünkega.',
    'floorplans.cta': 'Küsi korruseplaane',
    'process.heading': 'Ostuprotsess',
    'process.sub': 'Päring → Broneering → Leping → Sisekujundus → Üleandmine',
    'process.step1.title': 'Päring',
    'process.step1.body': 'Jaga oma eelistusi ja lepi kokku privaatne tuur.',
    'process.step2.title': 'Broneering',
    'process.step2.body': 'Kindlusta valitud korter broneerimislepinguga.',
    'process.step3.title': 'Leping',
    'process.step3.body': 'Lõpeta tingimused ja tähtajad; toetame juriidilise ülevaatega.',
    'process.step4.title': 'Interjöör',
    'process.step4.body': 'Vali viimistlused ja lisad meie meeskonna toel.',
    'process.step5.title': 'Üleandmine',
    'process.step5.body': 'Koli sisse ja naudi vaadet — tugi kättesaadav esimesest päevast.',
    'press.heading': 'Usaldus ja meedia',
    'press.sub': 'Tsitaadid ja meedialogod (kohandatavad kohatäitjad).',
    'lead.heading': 'Broneeri privaatne tuur',
    'lead.sub': 'Brošüür avaneb kohe pärast saatmist. Võtame sinuga peagi ühendust.',
    'lead.email': 'E-post: sales@metro.ee',
    'lead.address': 'Aadress: Lennuki 4, 10114 Tallinn',
    'form.name.label': 'Nimi',
    'form.name.placeholder': 'Sinu nimi',
    'form.email.label': 'E-post',
    'form.email.placeholder': 'nimi@ettevõte.ee',
    'form.phone.label': 'Telefon (valikuline)',
    'form.phone.placeholder': '+372 ...',
    'form.message.label': 'Sõnum',
    'form.message.placeholder': 'Soovin broneerida tuuri…',
    'form.consent': 'Nõustun, et minuga võetakse ühendust, ja kinnitan privaatsustingimused.',
    'form.submit': 'Saada ja ava brošüür',
    'form.note': '',
    'form.success': 'Aitäh! Brošüür avaneb…',
    'footer.legal': '© {{year}} Eedu Residentsid • Privaatsus • Küpsised • Tingimused'
  },
  en: {
    'nav.apartments': 'Apartments',
    'nav.views': 'Views & Location',
    'nav.building': 'Building',
    'nav.floorplans': 'Floorplans',
    'nav.process': 'Buying Process',
    'nav.cta': 'Book a tour',
    'hero.scroll': 'Scroll',
    'proof.floors.label': 'Floors',
    'proof.floors.value': '7–30',
    'proof.design.label': 'Design',
    'proof.design.value': 'View-led',
    'proof.cert.label': 'Certification',
    'proof.cert.value': 'LEED Platinum target',
    'proof.parking.label': 'Parking',
    'proof.parking.value': 'Underground',
    'proof.finishes.label': 'Finishes',
    'proof.finishes.value': 'Premium',
    'views.heading': 'Views & Location',
    'views.sub': 'Panoramas by orientation. Toggle Day/Night to explore your perspective.',
    'views.day': 'Day',
    'views.night': 'Night',
    'views.note': 'Center of the business district • Stockmann 1 min • Old Town ~8–10 min',
    'availability.heading': 'Availability',
    'availability.sub': 'Featured residences. Full catalog and comparison coming with live sync.',
    'availability.card1.title': '2-Bedroom • Floor 14 • East',
    'availability.card1.fact1': '68 m² net',
    'availability.card1.fact2': 'Balcony 6 m²',
    'availability.card1.fact3': '€420,000',
    'availability.card2.title': '3-Bedroom • Floor 22 • North',
    'availability.card2.fact1': '98 m² net',
    'availability.card2.fact2': 'Balcony 10 m²',
    'availability.card2.fact3': '€690,000',
    'availability.card3.title': 'Penthouse • Floor 29 • South',
    'availability.card3.fact1': '162 m² net',
    'availability.card3.fact2': 'Terrace 28 m²',
    'availability.card3.fact3': 'Price by request',
    'availability.card.cta': 'View details',
    'building.heading': 'Building & Amenities',
    'building.sub': 'LEED Platinum target high-rise with secure lobby, elevators, parcel lockers, and underground parking with EV readiness.',
    'building.list1': 'Residents’ lounge & private dining',
    'building.list2': 'Wellness: fitness, sauna, and spa',
    'building.list3': 'Bike room & storage rooms',
    'floorplans.heading': 'Floorplans & Stacks',
    'floorplans.sub': 'Explore stacks 7–30 and download full floor PDFs. Interactive stacks and comparison coming with live data.',
    'floorplans.cta': 'Request floorplans',
    'process.heading': 'Buying Process',
    'process.sub': 'Inquiry → Reservation → Contract → Interior choices → Handover',
    'process.step1.title': 'Inquiry',
    'process.step1.body': 'Share your preferences and schedule a private tour.',
    'process.step2.title': 'Reservation',
    'process.step2.body': 'Secure your chosen residence with a reservation agreement.',
    'process.step3.title': 'Contract',
    'process.step3.body': 'Finalize terms and timelines; legal review supported.',
    'process.step4.title': 'Interiors',
    'process.step4.body': 'Select finishes and options with our team.',
    'process.step5.title': 'Handover',
    'process.step5.body': 'Move in and enjoy the view—with support on day one.',
    'press.heading': 'Trust & Press',
    'press.sub': 'Quotes and press logos (placeholder, editable).',
    'lead.heading': 'Book a private tour',
    'lead.sub': 'Instant brochure download after submit. We’ll follow up shortly.',
    'lead.email': 'Email: sales@metro.ee',
    'lead.address': 'Address: Lennuki 4, 10114 Tallinn',
    'form.name.label': 'Name',
    'form.name.placeholder': 'Your name',
    'form.email.label': 'Email',
    'form.email.placeholder': 'name@company.com',
    'form.phone.label': 'Phone (optional)',
    'form.phone.placeholder': '+372 ...',
    'form.message.label': 'Message',
    'form.message.placeholder': 'I’d like to tour…',
    'form.consent': 'I agree to be contacted and accept the privacy policy.',
    'form.submit': 'Submit & Download Brochure',
    'form.note': '',
    'form.success': 'Thank you! Downloading brochure…',
    'footer.legal': '© {{year}} Eedu Residences • Privacy • Cookies • Terms'
  }
};

let currentLang = 'et';

function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    const value = dict[key];
    if (value == null) return;

    if (key === 'footer.legal') {
      const year = new Date().getFullYear();
      el.innerHTML = value.replace('{{year}}', year);
    } else {
      el.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const value = dict[key];
    if (value != null) el.placeholder = value;
  });

  const formNote = document.getElementById('formNote');
  if (formNote && dict['form.note'] !== undefined) {
    if (formNote.dataset.locked === 'true') {
      formNote.textContent = dict['form.success'] || '';
    } else {
      formNote.textContent = dict['form.note'];
    }
  }

  rootHtml.lang = lang;
  updateLangToggle();
  if (typeof renderPano === 'function') renderPano();
}

function updateLangToggle() {
  if (!langToggleBtn) return;
  langToggleBtn.textContent = currentLang === 'et' ? 'ENGLISH' : 'EESTI';
}

const elevate = () => {
  const scrolled = window.scrollY > 8;
  if (scrolled) header.classList.add('solid');
  else header.classList.remove('solid');
};
elevate();
window.addEventListener('scroll', elevate, { passive: true });

if (langToggleBtn) {
  langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'et' ? 'en' : 'et';
    applyTranslations(currentLang);
  });
}

// Views: orientation + day/night
const panoImg = document.getElementById('panoImg');
const dayNightToggle = document.getElementById('dayNightToggle');
const chips = document.querySelectorAll('.chip[data-orient]');
const landmarks = document.getElementById('landmarks');

const PANOS = {
  N: {
    day: 'https://images.unsplash.com/photo-1505764706515-aa95265c5abc?q=80&w=2000&auto=format&fit=crop',
    night: 'https://images.unsplash.com/photo-1470290378698-263fa7ca804a?q=80&w=2000&auto=format&fit=crop',
    tags: {
      et: ['Vanalinn', 'Sadam', 'Silhouette'],
      en: ['Old Town', 'Harbor', 'Skyline']
    }
  },
  E: {
    day: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2000&auto=format&fit=crop',
    night: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=2000&auto=format&fit=crop',
    tags: {
      et: ['Äripiirkond', 'Stockmann 1 min'],
      en: ['Business District', 'Stockmann 1 min']
    }
  },
  S: {
    day: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000&auto=format&fit=crop',
    night: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=2000&auto=format&fit=crop',
    tags: {
      et: ['Pargid', 'Meri kauguses'],
      en: ['Parks', 'Sea Distant']
    }
  },
  W: {
    day: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2000&auto=format&fit=crop',
    night: 'https://images.unsplash.com/photo-1442736964-73215dd3d516?q=80&w=2000&auto=format&fit=crop',
    tags: {
      et: ['Päikeseloojang', 'Kultuurikvartal'],
      en: ['Sunset', 'Cultural Quarter']
    }
  }
};

let currentOrient = 'N';
let currentNight = false;

function renderPano() {
  const mode = currentNight ? 'night' : 'day';
  const src = PANOS[currentOrient][mode];
  if (panoImg) panoImg.src = src;
  if (landmarks) {
    landmarks.innerHTML = '';
    const tags = PANOS[currentOrient].tags[currentLang] || [];
    tags.forEach(t => {
      const el = document.createElement('div');
      el.className = 'tag';
      el.textContent = t;
      landmarks.appendChild(el);
    });
  }
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentOrient = chip.getAttribute('data-orient') || 'N';
    renderPano();
  });
});

if (dayNightToggle) {
  dayNightToggle.addEventListener('change', () => {
    currentNight = dayNightToggle.checked;
    renderPano();
  });
}

applyTranslations(currentLang);

// Parallax hero + Smooth hero-logo shrink
const heroMedia = document.querySelector('[data-parallax]');
const heroLogo = document.querySelector('.hero-logo');
const heroLogoImg = document.querySelector('.hero-logo-img');
const brandLogoImg = document.querySelector('.brand-logo');

let ticking = false;
function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const y = window.scrollY || 0;

      // Parallax
      if (heroMedia) {
        const py = Math.min(y, 500);
        heroMedia.style.transform = `translateY(${py * 0.08}px)`;
      }

      // Logo shrink and slight upward drift
      if (heroLogo) {
        const maxRange = Math.min(window.innerHeight * 0.7, 700);
        let t = Math.max(0, Math.min(1, y / maxRange));
        // Ease out
        t = 1 - Math.pow(1 - t, 3);
        const scale = 1 - t * 0.65; // down to ~0.35
        const yShift = -50 - t * 16; // move up a bit while shrinking
        heroLogo.style.transform = `translate(-50%, ${yShift}%) scale(${scale})`;
      }

      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Logo image fallback if LOGO.svg not present (tries PNG, then WEBP)
if (heroLogoImg) {
  heroLogoImg.addEventListener('error', function onErr() {
    const src = heroLogoImg.src.split('/').pop();
    if (src === 'LOGO.svg') {
      heroLogoImg.src = 'LOGO.png';
    } else if (src === 'LOGO.png') {
      heroLogoImg.src = 'LOGO.webp';
    } else {
      heroLogoImg.removeEventListener('error', onErr);
    }
  });
}

if (brandLogoImg) {
  brandLogoImg.addEventListener('error', function onErr2() {
    const src = brandLogoImg.src.split('/').pop();
    if (src === 'LOGO.svg') {
      brandLogoImg.src = 'LOGO.png';
    } else if (brandLogoImg.src.endsWith('LOGO.png')) {
      brandLogoImg.src = 'LOGO.webp';
    } else {
      brandLogoImg.removeEventListener('error', onErr2);
    }
  });
}

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('[data-anim], .card, .step').forEach(el => observer.observe(el));

// Lead form (mock) — shows success and triggers brochure download placeholder
const leadForm = document.getElementById('leadForm');
const formNote = document.getElementById('formNote');
if (leadForm) {
  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formNote) {
      formNote.dataset.locked = 'true';
      const dict = translations[currentLang] || {};
      formNote.textContent = dict['form.success'] || '';
    }
    // Trigger brochure download placeholder (replace with HubSpot link later)
    const link = document.createElement('a');
    link.href = 'data:application/pdf;base64,JVBERi0xLjQKJcTl8uXrp...'; // tiny placeholder, replace in prod
    link.download = 'Eedu-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}


