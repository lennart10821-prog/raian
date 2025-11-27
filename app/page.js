'use client';

import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import ThreeImageFeatureSection from './components/ThreeImageFeatureSection';
import Image3D from './components/Image3D';
import ResidencesSection from './components/ResidencesSection';
import { MagnetText, MagnetImage } from './components/Magnet';

const translations = {
  et: {
    nav: {
      home: 'Avaleht',
      vision: 'Visioon',
      apartments: 'Korterid',
      team: 'Meeskond',
      contact: 'Kontakt',
      cta: 'Broneeri kohtumine'
    },
    textShowcase: {
      title: 'Elu linna kohal.',
      body: 'Selle südames. Vaikne luksus. Minutid kõigest.',
      footer: 'Tipptaseme auhind & Parima kõrghoone võitja',
      nav: {
        residences: 'Korterid',
        amenities: 'Mugavused',
        nomad: 'NoMad',
        availability: 'Saadavus'
      }
    },
    residences: {
      heading: 'Korterid',
      sub: 'Avasta meie hoolikalt disainitud elamispinnad, kus iga detail on arvestatud.',
      cta: 'Vaata saadavust',
      items: [
        {
          label: 'Korterid',
          description: 'Avarad planeeringud ja maast laeni aknad pakuvad hingematvaid vaateid linnale.',
          link: 'Funktsioonid ja viimistlus',
          image: '/interior.jpg'
        },
        {
          label: 'Penthouse',
          description: 'Ülim luksus privaatsete terrasside ja eksklusiivsete mugavustega.',
          link: 'Funktsioonid ja viimistlus',
          image: '/Rooftop.jpg'
        },
        {
          label: 'Stuudiokorterid',
          description: 'Kompaktsed ja nutikad lahendused linnaelu nautimiseks.',
          link: 'Funktsioonid ja viimistlus',
          image: '/amenity-lifestyle-CzZ1S4u5.jpg'
        },
        {
          label: 'Kahetoalised',
          description: 'Ideaalne tasakaal ruumi ja mugavuse vahel.',
          link: 'Funktsioonid ja viimistlus',
          image: '/amenity-booking-C6Ty1FZb.jpg'
        },
        {
          label: 'Kolmetoalised',
          description: 'Avarad kodud peredele või kodukontori jaoks.',
          link: 'Funktsioonid ja viimistlus',
          image: '/amenity-sports-UUSxFqaF.jpg'
        },
        {
          label: 'Loftid',
          description: 'Kõrged laed ja tööstuslik stiil modernse viimistlusega.',
          link: 'Funktsioonid ja viimistlus',
          image: '/amenity-roof-BUx2-icC.jpg'
        }
      ]
    },
    hero: {
      scroll: 'Keri',
      text: 'Elu linna kohal. Selle südames. Vaikne luksus. Minutid kõigest.',
      bottomText: 'Eksklusiivsed kõrghoone elamispinnad Tallinna südames'
    },
    proof: [
      { label: 'Korrused', value: '7–30' },
      { label: 'Disain', value: 'Vaatepõhine' },
      { label: 'Sertifikaat', value: 'LEED Platinum siht' },
      { label: 'Parkimine', value: 'Maa-alune' },
      { label: 'Viimistlused', value: 'Premium' }
    ],
    features: {
      item1: {
        label: 'Kaasaegne elu',
        imageSrc: '/interior.jpg',
        href: '#apartments'
      },
      item2: {
        label: 'Linna süda',
        imageSrc: '/outside.jpg',
        href: '#views'
      },
      item3: {
        label: 'Maailmatasemel teenused',
        imageSrc: '/Rooftop.jpg',
        href: '#building'
      }
    },
    building: {
      heading: 'Hoone ja mugavused',
      sub: 'LEED Platinum sihtmärk kõrghoone turvalise fuajee, liftide, pakiautomaatide ning maa-aluse parkimisega, sh EV-valmidus.',
      list: [
        'Elanike lounge ja privaatne söögiala',
        'Heaolu: jõusaal, saun ja spaa',
        'Rattahoidla ja panipaigad'
      ]
    },
    amenities: {
      heading: 'Hoone ja mugavused',
      sub: 'Erandlik arhitektuur ja jätkusuutlikud lahendused',
      items: [
        {
          title: 'LEED Platinum',
          subtitle: 'LEED Platinum jätkusuutlik hoone',
          image: '/amenity-leed-BCqnRh5Y.jpg'
        },
        {
          title: 'Elu, töö, õpe, söömine',
          subtitle: 'Elu, töö, õpe, söömine',
          image: '/amenity-lifestyle-CzZ1S4u5.jpg'
        },
        {
          title: 'Maa-alune parkimine',
          subtitle: 'Maa-alune parkimine',
          image: '/amenity-parking-BzzIKxwX.jpg'
        },
        {
          title: 'Broneeritavad mugavused',
          subtitle: 'Broneeritavad mugavused',
          image: '/amenity-booking-C6Ty1FZb.jpg'
        },
        {
          title: 'Spordiklubi - 4. korrus',
          subtitle: 'Spordiklubi - 4. korrus',
          image: '/amenity-sports-UUSxFqaF.jpg'
        },
        {
          title: 'Avalik katusekasvandus',
          subtitle: 'Avalik katusekasvandus',
          image: '/amenity-roof-BUx2-icC.jpg'
        }
      ]
    },
    floorplans: {
      heading: 'Korruseplaanid ja vertikaalid',
      sub: 'Avasta korpuseid 7–30 ja laadi alla täismahus korruseplaanid. Interaktiivsed vaated lisanduvad otseandmete sünkega.',
      cta: 'Küsi korruseplaane'
    },
    process: {
      heading: 'Ostuprotsess',
      sub: 'Päring → Broneering → Leping → Sisekujundus → Üleandmine',
      steps: [
        { title: 'Päring', body: 'Jaga oma eelistusi ja lepi kokku privaatne tuur.' },
        { title: 'Broneering', body: 'Kindlusta valitud korter broneerimislepinguga.' },
        { title: 'Leping', body: 'Lõpeta tingimused ja tähtajad; toetame juriidilise ülevaatega.' },
        { title: 'Interjöör', body: 'Vali viimistlused ja lisad meie meeskonna toel.' },
        { title: 'Üleandmine', body: 'Koli sisse ja naudi vaadet — tugi kättesaadav esimesest päevast.' }
      ]
    },
    blog: {
      heading: 'Uudised ja uuendused',
      sub: "Viimased uudised ja sündmused Eedu Residences'i kohta.",
      readMore: 'Loe edasi',
      posts: [
        {
          title: 'Eedu Residences avab uue kõrghoone',
          excerpt: 'Tutvustame meie uut kõrghoonet, mis pakub luksuslikke elamispindu Tallinna südames.',
          date: '15. jaanuar 2024',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
          href: '#'
        },
        {
          title: 'LEED Platinum sertifikaat saavutatud',
          excerpt: 'Meie hoone on saanud LEED Platinum sertifikaadi, mis kinnitab meie pühendumust keskkonnasõbralikkusele.',
          date: '10. jaanuar 2024',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
          href: '#'
        },
        {
          title: 'Uued interjööri valikud saadaval',
          excerpt: 'Tutvustame uusi interjööri valikuid, mis sobivad igale maitsele ja elustiilile.',
          date: '5. jaanuar 2024',
          image: '/interior.jpg',
          href: '#'
        }
      ]
    },
    lead: {
      heading: 'Broneeri privaatne tuur',
      sub: 'Brošüür avaneb kohe pärast saatmist. Võtame sinuga peagi ühendust.',
      email: 'E-post: sales@metro.ee',
      address: 'Aadress: Lennuki 4, 10114 Tallinn'
    },
    form: {
      name: { label: 'Nimi', placeholder: 'Sinu nimi' },
      email: { label: 'E-post', placeholder: 'nimi@ettevõte.ee' },
      phone: { label: 'Telefon (valikuline)', placeholder: '+372 ...' },
      message: { label: 'Sõnum', placeholder: 'Soovin broneerida tuuri…' },
      consent: 'Nõustun, et minuga võetakse ühendust, ja kinnitan privaatsustingimused.',
      submit: 'Saada ja ava brošüür',
      note: '',
      success: 'Aitäh! Brošüür avaneb…'
    },
    quote: {
      text: 'Apartemendid pakuvad rafineeritud, hubast ja põhjamaise sarmiga interjööri. Disainis kohtuvad mugavus ja ajatu klassika, luues ideaalse valiku neile, kes hindavad kõrget kvaliteeti ja esteetilist naudingut, kompromisse mugavuse arvelt tegemata.',
      attribution: '— Margit Argus, Studio ARGUS partner ja sisearhitekt'
    },
    footer: {
      legal: (year) => `© ${year} Eedu Residences • Privaatsus • Küpsised • Tingimused`
    },
    langToggle: {
      et: 'ENGLISH',
      en: 'EESTI'
    },
    views360: {
      title: '360° Vaated',
      subtitle: 'Avastage meie korterid igast nurkast',
      floor7: '7. korrus',
      floor14: '14. korrus',
      floor21: '21. korrus',
      floor28: '28. korrus'
    },
    stepInside: {
      title: 'ASTU SISSE'
    },
    design: {
      section2: {
        tagline: 'UUS PEATÜKK',
        description: 'Kodud disainitud täiuslikkuseni'
      },
      section3: {
        tagline: 'PANORAAMILISED LINNAVAATED',
        description: 'Nautige hingetõmbavaid vaateid ilusa Tallinna linna peale.'
      }
    },
    eeduAmenities: {
      title: 'Hoone ja Mugavused',
      subtitle: 'Koge luksuslikku elu',
      gym: 'Jõusaal',
      parking: 'Parkla',
      lounge: 'Salong',
      terrace: 'Terass',
      smarthouse: 'Nutimaja'
    },
    eeduApartments: {
      title: 'Soovitatud Korterid',
      subtitle: 'Leidke oma ideaalne kodu',
      viewAll: 'Vaata Kõiki Kortereid',
      liveLuxuriously: 'Elage Luksuslikult',
      floor: '{{floor}}. korrus',
      bedrooms: '{{count}} magamistuba',
      viewDetails: 'Vaata Üksikasju',
      net: 'Puhas Pindala',
      balcony: 'Rõdu',
      priceOnRequest: 'Hind Kokkuleppel'
    },
    eeduLocation: {
      title: 'Sobiv Asukoht',
      subtitle: 'Tallinna südames',
      stockmann: 'Stockmann',
      theatre: 'Eesti Teater',
      rotermann: 'Rotermanni Kvartal',
      walkingDistance: 'm jalgsi'
    },
    eeduCta: {
      title: 'Valmis Leidma Oma Kodu?',
      subtitle: 'Broneerige vaatamine või tutvuge saadaolevate korteritega',
      schedule: 'Broneeri Vaatamine',
      viewApartments: 'Vaata Kortereid'
    },
    eeduNews: {
      title: 'Uudised ja Uuendused',
      readMore: 'Loe Edasi',
      item1: {
        date: '2024-01-15',
        title: 'Suurepärane Avamispäev',
        excerpt: 'Liituge EEDU Korterite ametliku avamisega'
      },
      item2: {
        date: '2024-01-10',
        title: 'Jätkusuutliku Elu Algatus',
        excerpt: 'Meie pühendumus LEED Plaatina sertifitseerimisele'
      },
      item3: {
        date: '2024-01-05',
        title: 'Uued Mugavused Saadaval',
        excerpt: 'Spordiklubi ja katusekohvik nüüd elanikele avatud'
      },
      item4: {
        date: '2023-12-20',
        title: 'Ehitusmärkmik',
        excerpt: 'Hoone valmimine ja lõplikud kontrollid'
      }
    }
  },
  en: {
    nav: {
      home: 'Home',
      vision: 'Vision',
      apartments: 'Apartments',
      team: 'Team',
      contact: 'Contact',
      cta: 'Schedule a meeting'
    },
    textShowcase: {
      title: 'Live above the city.',
      body: 'In the heart of it. Quiet luxury. Minutes from everything.',
      footer: 'Award of Excellence & Winner for Best Tall Residential Building',
      nav: {
        residences: 'Residences',
        amenities: 'Amenities',
        nomad: 'NoMad',
        availability: 'Availability'
      }
    },
    residences: {
      heading: 'Residences',
      sub: 'Discover our thoughtfully designed living spaces where every detail has been considered.',
      cta: 'View Availability',
      items: [
        {
          label: 'Apartments',
          description: 'Spacious layouts and floor-to-ceiling windows offer breathtaking views of the city.',
          link: 'Features & Finishes',
          image: '/interior.jpg'
        },
        {
          label: 'Penthouses',
          description: 'The ultimate in luxury with private terraces and exclusive amenities.',
          link: 'Features & Finishes',
          image: '/Rooftop.jpg'
        },
        {
          label: 'Studios',
          description: 'Compact and smart solutions for enjoying city life.',
          link: 'Features & Finishes',
          image: '/amenity-lifestyle-CzZ1S4u5.jpg'
        },
        {
          label: 'One-Bedroom',
          description: 'The perfect balance between space and comfort.',
          link: 'Features & Finishes',
          image: '/amenity-booking-C6Ty1FZb.jpg'
        },
        {
          label: 'Two-Bedroom',
          description: 'Spacious homes for families or home offices.',
          link: 'Features & Finishes',
          image: '/amenity-sports-UUSxFqaF.jpg'
        },
        {
          label: 'Lofts',
          description: 'High ceilings and industrial style with modern finishes.',
          link: 'Features & Finishes',
          image: '/amenity-roof-BUx2-icC.jpg'
        }
      ]
    },
    hero: {
      scroll: 'Scroll',
      text: 'Live above the city. In the heart of it. Quiet luxury. Minutes from everything.',
      bottomText: 'Premium high-rise residences in the heart of Tallinn'
    },
    proof: [
      { label: 'Floors', value: '7–30' },
      { label: 'Design', value: 'View-led' },
      { label: 'Certification', value: 'LEED Platinum target' },
      { label: 'Parking', value: 'Underground' },
      { label: 'Finishes', value: 'Premium' }
    ],
    features: {
      item1: {
        label: 'Contemporary Living',
        imageSrc: '/interior.jpg',
        href: '#apartments'
      },
      item2: {
        label: 'Heart of the City',
        imageSrc: '/outside.jpg',
        href: '#views'
      },
      item3: {
        label: 'World-Class Services',
        imageSrc: '/Rooftop.jpg',
        href: '#building'
      }
    },
    building: {
      heading: 'Building & Amenities',
      sub: 'LEED Platinum target high-rise with secure lobby, elevators, parcel lockers, and underground parking with EV readiness.',
      list: [
        "Residents' lounge & private dining",
        'Wellness: fitness, sauna, and spa',
        'Bike room & storage rooms'
      ]
    },
    amenities: {
      heading: 'Building & Amenities',
      sub: 'Exceptional architecture and sustainable solutions',
      items: [
        {
          title: 'LEED Platinum',
          subtitle: 'LEED Platinum sustainable building',
          image: '/amenity-leed-BCqnRh5Y.jpg'
        },
        {
          title: 'Live, Work, Learn, Dine',
          subtitle: 'Live, Work, Learn, Dine',
          image: '/amenity-lifestyle-CzZ1S4u5.jpg'
        },
        {
          title: 'Underground Parking',
          subtitle: 'Underground Parking',
          image: '/amenity-parking-BzzIKxwX.jpg'
        },
        {
          title: 'Bookable Amenities',
          subtitle: 'Bookable Amenities',
          image: '/amenity-booking-C6Ty1FZb.jpg'
        },
        {
          title: 'Sports Club - 4th Floor',
          subtitle: 'Sports Club - 4th Floor',
          image: '/amenity-sports-UUSxFqaF.jpg'
        },
        {
          title: 'Public Roof Garden',
          subtitle: 'Public Roof Garden',
          image: '/amenity-roof-BUx2-icC.jpg'
        }
      ]
    },
    floorplans: {
      heading: 'Floorplans & Stacks',
      sub: 'Explore stacks 7–30 and download full floor PDFs. Interactive stacks and comparison coming with live data.',
      cta: 'Request floorplans'
    },
    process: {
      heading: 'Buying Process',
      sub: 'Inquiry → Reservation → Contract → Interior choices → Handover',
      steps: [
        { title: 'Inquiry', body: 'Share your preferences and schedule a private tour.' },
        { title: 'Reservation', body: 'Secure your chosen residence with a reservation agreement.' },
        { title: 'Contract', body: 'Finalize terms and timelines; legal review supported.' },
        { title: 'Interiors', body: 'Select finishes and options with our team.' },
        { title: 'Handover', body: 'Move in and enjoy the view—with support on day one.' }
      ]
    },
    blog: {
      heading: 'News & Updates',
      sub: 'Latest news and events about Eedu Residences.',
      readMore: 'Read more',
      posts: [
        {
          title: 'Eedu Residences Opens New High-Rise',
          excerpt: 'Introducing our new high-rise building offering luxurious living spaces in the heart of Tallinn.',
          date: 'January 15, 2024',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
          href: '#'
        },
        {
          title: 'LEED Platinum Certification Achieved',
          excerpt: 'Our building has received LEED Platinum certification, confirming our commitment to sustainability.',
          date: 'January 10, 2024',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
          href: '#'
        },
        {
          title: 'New Interior Options Available',
          excerpt: 'Discover new interior options that suit every taste and lifestyle.',
          date: 'January 5, 2024',
          image: '/interior.jpg',
          href: '#'
        }
      ]
    },
    lead: {
      heading: 'Book a private tour',
      sub: 'Instant brochure download after submit. We’ll follow up shortly.',
      email: 'Email: sales@metro.ee',
      address: 'Address: Lennuki 4, 10114 Tallinn'
    },
    form: {
      name: { label: 'Name', placeholder: 'Your name' },
      email: { label: 'Email', placeholder: 'name@company.com' },
      phone: { label: 'Phone (optional)', placeholder: '+372 ...' },
      message: { label: 'Message', placeholder: 'I’d like to tour…' },
      consent: 'I agree to be contacted and accept the privacy policy.',
      submit: 'Submit & Download Brochure',
      note: '',
      success: 'Thank you! Downloading brochure…'
    },
    quote: {
      text: 'Apartments offer refined, cozy interiors with Nordic charm. Design meets comfort and timeless classics, creating the ideal choice for those who value high quality and aesthetic pleasure without compromising on comfort.',
      attribution: '— Margit Argus, Studio ARGUS partner and interior architect'
    },
    footer: {
      legal: (year) => `© ${year} Eedu Residences • Privacy • Cookies • Terms`
    },
    langToggle: {
      et: 'ENGLISH',
      en: 'EESTI'
    },
    views360: {
      title: '360° Views',
      subtitle: 'Explore our apartments from every angle',
      floor7: '7th Floor',
      floor14: '14th Floor',
      floor21: '21st Floor',
      floor28: '28th Floor'
    },
    stepInside: {
      title: 'STEP INSIDE'
    },
    design: {
      section2: {
        tagline: 'NEW CHAPTER',
        description: 'Homes designed to excellence'
      },
      section3: {
        tagline: 'PANORAMIC CITYSCAPES',
        description: 'Enjoy breathtaking views across the beautiful city of Tallinn.'
      }
    },
    eeduAmenities: {
      title: 'Building & Amenities',
      subtitle: 'Experience luxury living',
      gym: 'Gym',
      parking: 'Parking',
      lounge: 'Lounge',
      terrace: 'Terrace',
      smarthouse: 'Smart House'
    },
    eeduApartments: {
      title: 'Featured Apartments',
      subtitle: 'Discover your perfect home',
      viewAll: 'View All Apartments',
      liveLuxuriously: 'Live Luxuriously',
      floor: 'Floor {{floor}}',
      bedrooms: '{{count}} bedroom',
      viewDetails: 'View Details',
      net: 'Net Area',
      balcony: 'Balcony',
      priceOnRequest: 'Price on Request'
    },
    eeduLocation: {
      title: 'Prime Location',
      subtitle: 'In the heart of Tallinn',
      stockmann: 'Stockmann',
      theatre: 'Estonian Theatre',
      rotermann: 'Rotermann Quarter',
      walkingDistance: 'm walking distance'
    },
    eeduCta: {
      title: 'Ready to Find Your Home?',
      subtitle: 'Schedule a viewing or explore our available apartments',
      schedule: 'Schedule a Viewing',
      viewApartments: 'View Apartments'
    },
    eeduNews: {
      title: 'News & Updates',
      readMore: 'Read More',
      item1: {
        date: '2024-01-15',
        title: 'Grand Opening Celebration',
        excerpt: 'Join us for the official opening of EEDU Apartments'
      },
      item2: {
        date: '2024-01-10',
        title: 'Sustainable Living Initiative',
        excerpt: 'Our commitment to LEED Platinum certification'
      },
      item3: {
        date: '2024-01-05',
        title: 'New Amenities Available',
        excerpt: 'Sports club and roof garden now open to residents'
      },
      item4: {
        date: '2023-12-20',
        title: 'Construction Milestone',
        excerpt: 'Building completion and final inspections'
      }
    }
  }
};

const placeholderPdf =
  'data:application/pdf;base64,JVBERi0xLjQKJeLjz9MKMSAwIG9iago8PC9UeXBlIC9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCjIgMCBvYmoKPDwvVHlwZSAvUGFnZXMvS2lkcyBbMyAwIFJdPj4KZW5kb2JqCjMgMCBvYmoKPDwvVHlwZSAvUGFnZS9NZWRpYUJveCBbMCAwIDU5NSA4NDJdL0NvbnRlbnRzIDQgMCBSL0NvbG9yU3BhY2UvRGV2aWNlUkdCPC9MZW5ndGggMzY+PnN0cmVhbQpCVAovRjEgMTIgVGYKMCAtMzAwIFRkCihIZWxsbyBicm9jaHVyZSEpIFRqCkVUCmVuZHN0cmVhbQplbmRvYmoKNCAwIG9iago8PC9MZW5ndGggNTg+PnN0cmVhbQp4nDMwMrBQ0FEwVjBU0lEw1jBU0lDQwUjAwsgwMDIEEGAAAjABAgplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA4MCAwMDAwMCBuIAowMDAwMDAwMTY3IDAwMDAwIG4gCjAwMDAwMDAyNTIgMDAwMDAgbiAKMDAwMDAwMDQxNiAwMDAwMCBuIAp0cmFpbGVyCjw8L1NpemUgNS9Sb290IDEgMCBSL0luZm8gNSAwIFIvSUQgWzxjOTI0NjEyM2JmNmRmZGZkNmNkNzBmMzU1ZjdhZTNjZj48YzkyNDYxMjNiZjZkZmRmZDZjZDcwZjM1NWY3YWUzY2Y+XT4+CnN0YXJ0eHJlZgo1NjUKJSVFT0YK';

function ImageCollageSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    '/interior.jpg',
    '/outside.jpg',
    '/Rooftop.jpg',
    '/portrait.jpg',
    '/amenity-leed-BCqnRh5Y.jpg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="collage-section">
      {images.map((src, index) => (
        <div
          key={`collage-${index}`}
          className={`collage-slide ${index === currentIndex ? 'active' : ''}`}
        >
          <img src={src} alt="Gallery" loading="lazy" />
        </div>
      ))}
      <div className="collage-dots">
        {images.map((_, index) => (
          <button
            key={`dot-${index}`}
            className={`collage-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => handleDotClick(index)}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState('en');
  const [formLocked, setFormLocked] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef(null);
  const heroMediaRef = useRef(null);
  const heroLogoRef = useRef(null);
  const heroVideoRef = useRef(null);
  const heroBottomTextRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const t = translations[lang];
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const langToggleLabel = lang === 'et' ? t.langToggle.et : t.langToggle.en;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        if (!event.target.closest('.mobile-menu-toggle')) {
          setMobileMenuOpen(false);
        }
      }
    };

    const handleLinkClick = () => {
      setMobileMenuOpen(false);
    };

    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';

      const navLinks = document.querySelectorAll('.mobile-drawer-nav a');
      navLinks.forEach((link) => {
        link.addEventListener('click', handleLinkClick);
      });

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.body.style.overflow = '';
        navLinks.forEach((link) => {
          link.removeEventListener('click', handleLinkClick);
        });
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    let lastScrollY = window.scrollY || 0;
    let ticking = false;

    const onScroll = () => {
      const y = window.scrollY || 0;
      const scrollDifference = Math.abs(y - lastScrollY);
      const scrollingDown = y > lastScrollY && scrollDifference > 5;
      const scrollingUp = y < lastScrollY && scrollDifference > 5;

      if (headerRef.current) {
        if (y <= 100) {
          headerRef.current.classList.remove('solid');
          headerRef.current.classList.remove('scrolled');
          headerRef.current.classList.remove('hidden');
        } else {
          headerRef.current.classList.add('solid');
          headerRef.current.classList.add('scrolled');

          if (scrollingDown) {
            headerRef.current.classList.add('hidden');
          } else if (scrollingUp) {
            headerRef.current.classList.remove('hidden');
          }
        }
      }

      lastScrollY = y;
      ticking = false;

      if (heroLogoRef.current) {
        const maxRange = Math.min(window.innerHeight * 0.7, 700);
        let tVal = Math.max(0, Math.min(1, y / maxRange));
        tVal = 1 - Math.pow(1 - tVal, 3);
        const scale = 1 - tVal * 0.8;
        const yShift = -50 - tVal * 16;
        heroLogoRef.current.style.transform = `translate(-50%, ${yShift}%) scale(${scale})`;
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          onScroll();
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      const duration = video.duration;
      if (duration > 10) {
        video.addEventListener('timeupdate', () => {
          if (video.currentTime >= duration - 10) {
            video.pause();
            video.currentTime = 0;
            video.play();
          }
        });
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);

      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.matches) return;

      const elements = document.querySelectorAll('[data-anim], .card, .step');

      elements.forEach((el) => {
        gsap.set(el, {
          opacity: 0,
          y: 50,
          scale: 0.96
        });

        gsap.to(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
            toggleActions: 'play none none none'
          }
        });
      });

      if (heroBottomTextRef.current && heroMediaRef.current) {
        gsap.to(heroBottomTextRef.current, {
          opacity: 0,
          y: -30,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heroMediaRef.current,
            start: 'top top',
            end: 'center top',
            scrub: true
          }
        });
      }
    });
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormLocked(true);

    const link = document.createElement('a');
    link.href = placeholderPdf;
    link.download = 'Eedu-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <header className="site-header" data-elevate ref={headerRef}>
        <div className="container header-inner">
          <button
            className="mobile-menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          <div className="header-right">
            <nav className="main-nav main-nav-right">
              <a href="#home">{t.nav.home}</a>
              <a href="#vision">{t.nav.vision}</a>
              <a href="#apartments">{t.nav.apartments}</a>
              <a href="#team">{t.nav.team}</a>
              <a href="#contact">{t.nav.contact}</a>
              <a href="#contact" className="cta">
                {t.nav.cta}
              </a>
            </nav>
            <div className="header-actions">
              <button type="button" className="lang-toggle desktop-lang-toggle" onClick={() => setLang((prev) => (prev === 'et' ? 'en' : 'et'))}>
                {langToggleLabel}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        ref={mobileMenuRef}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}></div>
        <div className="mobile-drawer-content">
          <nav className="mobile-drawer-nav">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>{t.nav.home}</a>
            <a href="#vision" onClick={() => setMobileMenuOpen(false)}>{t.nav.vision}</a>
            <a href="#apartments" onClick={() => setMobileMenuOpen(false)}>{t.nav.apartments}</a>
            <a href="#team" onClick={() => setMobileMenuOpen(false)}>{t.nav.team}</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>{t.nav.contact}</a>
            <a href="#contact" className="mobile-cta" onClick={() => setMobileMenuOpen(false)}>
              {t.nav.cta}
            </a>
          </nav>
          <div className="mobile-drawer-actions">
            <button
              type="button"
              className="mobile-lang-toggle"
              onClick={() => {
                setLang((prev) => (prev === 'et' ? 'en' : 'et'));
              }}
            >
              {langToggleLabel}
            </button>
          </div>
        </div>
      </div>

      <main id="home">
        <section className="hero section" aria-label="Hero">
          <div className="hero-logo" aria-hidden="true" ref={heroLogoRef}>
            <img className="hero-logo-img" src="/eedu_logo_sharpened.png" alt="Eedu" />
          </div>
          <div className="hero-media" data-parallax ref={heroMediaRef}>
            <img
              src="/hero-banner.jpg"
              alt="Hero banner"
              className="hero-image"
            />
          </div>
          <div className="hero-bottom-left-text" ref={heroBottomTextRef}>
            {t.hero.bottomText}
          </div>
          <div className="scroll-cue" aria-hidden="true">
            {t.hero.scroll}
          </div>
        </section>

        <section id="text-showcase" className="text-showcase-split" aria-label="Vision">
          <div className="text-showcase-left">
            <img
              src="/Cam_0160000_only_grass-1.jpg"
              alt="Balcony view of city skyline"
              className="text-showcase-image"
            />
          </div>
          <div className="text-showcase-right">
            <div className="text-showcase-content" data-anim>
              <MagnetText as="h2" className="text-showcase-title">
                {t.textShowcase.title}
              </MagnetText>
              <p className="text-showcase-body">
                {t.textShowcase.body}
              </p>
              <p className="text-showcase-footer">
                {t.textShowcase.footer}
              </p>

              <nav className="text-showcase-nav">
                <ul>
                  <li><a href="#residences">{t.textShowcase.nav.residences}</a></li>
                  <li><a href="#amenities">{t.textShowcase.nav.amenities}</a></li>
                  <li><a href="#nomad">{t.textShowcase.nav.nomad}</a></li>
                  <li><a href="#availability">{t.textShowcase.nav.availability}</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <ImageCollageSection />

        <ResidencesSection t={t} lang={lang} />

        <section className="quote-section section" aria-label="Design Quote">
          <div className="container quote-split">
            <div className="quote-image-container">
              <img
                src="/interior image.jpeg"
                alt="Refined interior"
                className="quote-image"
              />
            </div>
            <div className="quote-content">
              <blockquote className="quote-text">
                <span className="quote-mark">"</span>
                <MagnetText key={`quote-text-${lang}`} className="quote-main">
                  {t.quote.text}
                </MagnetText>
                <span className="quote-mark">"</span>
              </blockquote>
              <div className="quote-attribution">
                <MagnetText key={`quote-attribution-${lang}`} as="span">{t.quote.attribution}</MagnetText>
              </div>
            </div>
          </div>
        </section>

        <section id="apartments" className="three-image-feature section" aria-label="Features" key={`features-${lang}`}>
          <ThreeImageFeatureSection
            items={[t.features.item1, t.features.item2, t.features.item3]}
            lang={lang}
          />
        </section>

        {/* 360 Views CTAs */}
        <section className="views360-section section" aria-label="360 Views">
          <div className="container">
            <div className="section-head">
              <MagnetText as="h2" className="eyebrow">{t.views360.title}</MagnetText>
              <p className="lede">{t.views360.subtitle}</p>
            </div>
            <div className="views360-grid">
              <div className="views360-card">
                <div className="views360-number">7</div>
                <p className="views360-label">{t.views360.floor7}</p>
              </div>
              <div className="views360-card">
                <div className="views360-number">14</div>
                <p className="views360-label">{t.views360.floor14}</p>
              </div>
              <div className="views360-card">
                <div className="views360-number">21</div>
                <p className="views360-label">{t.views360.floor21}</p>
              </div>
              <div className="views360-card">
                <div className="views360-number">28</div>
                <p className="views360-label">{t.views360.floor28}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Step Inside - Full Screen Section */}
        <section className="step-inside-section" aria-label="Step Inside">
          <div className="step-inside-image-container">
            <img
              src="/hoonest_image_2.jpg"
              alt="Building interior"
              className="step-inside-image"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1543396675-7dfb8a92d0eb?q=80&w=1600&auto=format";
              }}
            />
            <div className="step-inside-overlay"></div>
          </div>
          <div className="step-inside-content">
            <h2 className="step-inside-title">{t.stepInside.title}</h2>
          </div>
        </section>

        {/* Design Section 2 */}
        <section className="design-section-2 section" aria-label="Design">
          <div className="container">
            <div className="design-text-content">
              <p className="design-tagline">{t.design.section2.tagline}</p>
              <p className="design-description">{t.design.section2.description}</p>
            </div>

            <div className="design-images-row">
              <div className="design-image-small">
                <img
                  src="/304.Helsinki.jpg"
                  alt="Interior design"
                  className="design-img"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format";
                  }}
                />
              </div>
              <div className="design-image-large">
                <img
                  src="/eedu-2.jpeg"
                  alt="Architectural detail"
                  className="design-img"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format";
                  }}
                />
              </div>
            </div>
          </div>

          <div className="design-full-width-image">
            <img
              src="/Indoor.jpg"
              alt="Design showcase"
              className="design-img-full"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=2000&auto=format";
              }}
            />
          </div>
        </section>

        {/* Design Section 3 - 4 Image Grid */}
        <section className="design-section-3 section" aria-label="Views">
          <div className="container">
            <div className="design-text-content">
              <p className="design-tagline">{t.design.section3.tagline}</p>
              <p className="design-description">{t.design.section3.description}</p>
            </div>

            <div className="design-grid-2x2">
              <div className="design-grid-item">
                <img
                  src="/East.jpeg"
                  alt="East view"
                  className="design-grid-img"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format";
                  }}
                />
                <div className="design-grid-label">
                  <p>East View</p>
                </div>
              </div>

              <div className="design-grid-item">
                <img
                  src="/E2.jpeg"
                  alt="West view"
                  className="design-grid-img"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format";
                  }}
                />
                <div className="design-grid-label">
                  <p>West View</p>
                </div>
              </div>

              <div className="design-grid-item">
                <img
                  src="/S2.jpeg"
                  alt="South view"
                  className="design-grid-img"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format";
                  }}
                />
                <div className="design-grid-label">
                  <p>South View</p>
                </div>
              </div>

              <div className="design-grid-item">
                <img
                  src="/N2.jpeg"
                  alt="North view"
                  className="design-grid-img"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format";
                  }}
                />
                <div className="design-grid-label">
                  <p>North View</p>
                </div>
              </div>
            </div>
          </div>

          <div className="design-full-width-image">
            <img
              src="/Old town view.jpg"
              alt="Design showcase"
              className="design-img-full"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=2000&auto=format";
              }}
            />
          </div>
        </section>

        {/* Eedu News Section */}
        <section className="eedu-news-section section" aria-label="News">
          <div className="container">
            <div className="section-head">
              <MagnetText as="h2" className="eyebrow">{t.eeduNews.title}</MagnetText>
            </div>

            <div className="eedu-news-grid">
              <div className="eedu-news-card">
                <div className="eedu-news-date">{t.eeduNews.item1.date}</div>
                <h3 className="eedu-news-title">{t.eeduNews.item1.title}</h3>
                <p className="eedu-news-excerpt">{t.eeduNews.item1.excerpt}</p>
                <a href="#" className="eedu-news-link">{t.eeduNews.readMore} →</a>
              </div>

              <div className="eedu-news-card">
                <div className="eedu-news-date">{t.eeduNews.item2.date}</div>
                <h3 className="eedu-news-title">{t.eeduNews.item2.title}</h3>
                <p className="eedu-news-excerpt">{t.eeduNews.item2.excerpt}</p>
                <a href="#" className="eedu-news-link">{t.eeduNews.readMore} →</a>
              </div>

              <div className="eedu-news-card">
                <div className="eedu-news-date">{t.eeduNews.item3.date}</div>
                <h3 className="eedu-news-title">{t.eeduNews.item3.title}</h3>
                <p className="eedu-news-excerpt">{t.eeduNews.item3.excerpt}</p>
                <a href="#" className="eedu-news-link">{t.eeduNews.readMore} →</a>
              </div>

              <div className="eedu-news-card">
                <div className="eedu-news-date">{t.eeduNews.item4.date}</div>
                <h3 className="eedu-news-title">{t.eeduNews.item4.title}</h3>
                <p className="eedu-news-excerpt">{t.eeduNews.item4.excerpt}</p>
                <a href="#" className="eedu-news-link">{t.eeduNews.readMore} →</a>
              </div>
            </div>
          </div>
        </section>

        {/* Prime Location Section */}
        <section className="eedu-location-section section" aria-label="Location">
          <div className="container">
            <div className="section-head">
              <MagnetText as="h2" className="eyebrow">{t.eeduLocation.title}</MagnetText>
              <p className="lede">{t.eeduLocation.subtitle}</p>
            </div>

            <div className="eedu-location-grid">
              <div className="eedu-location-card">
                <div className="eedu-location-icon">📍</div>
                <h3 className="eedu-location-name">{t.eeduLocation.stockmann}</h3>
                <p className="eedu-location-distance">200 {t.eeduLocation.walkingDistance}</p>
              </div>

              <div className="eedu-location-card">
                <div className="eedu-location-icon">📍</div>
                <h3 className="eedu-location-name">{t.eeduLocation.theatre}</h3>
                <p className="eedu-location-distance">500 {t.eeduLocation.walkingDistance}</p>
              </div>

              <div className="eedu-location-card">
                <div className="eedu-location-icon">📍</div>
                <h3 className="eedu-location-name">{t.eeduLocation.rotermann}</h3>
                <p className="eedu-location-distance">800 {t.eeduLocation.walkingDistance}</p>
              </div>
            </div>

            <div className="eedu-location-map">
              <iframe
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Lennuki+4,Tallinn,Estonia&zoom=15&maptype=roadmap"
                width="100%"
                height="500"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="EEDU Apartments at Lennuki 4, Tallinn"
              />
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="eedu-cta-section section" aria-label="Call to Action">
          <div className="container">
            <div className="eedu-cta-content">
              <h2 className="eedu-cta-title">{t.eeduCta.title}</h2>
              <p className="eedu-cta-subtitle">{t.eeduCta.subtitle}</p>
              <div className="eedu-cta-buttons">
                <a href="#contact" className="eedu-cta-button primary">{t.eeduCta.schedule}</a>
                <a href="#apartments" className="eedu-cta-button secondary">{t.eeduCta.viewApartments}</a>
              </div>
            </div>
          </div>
        </section>




        <section id="blog" className="blog section" aria-label="News & Updates">
          <div className="container">
            <div className="section-head">
              <MagnetText key={`blog-heading-${lang}`} className="eyebrow">{t.blog.heading}</MagnetText>
              <MagnetText key={`blog-sub-${lang}`} className="lede">{t.blog.sub}</MagnetText>
            </div>
            <div className="blog-grid">
              {t.blog.posts.map((post, index) => (
                <article className="blog-card" data-anim key={`post-${index}`}>
                  <div className="blog-card-image">
                    <MagnetImage src={post.image} alt={post.title} />
                  </div>
                  <div className="blog-card-content">
                    <time className="blog-date">{post.date}</time>
                    <MagnetText key={`blog-title-${lang}-${index}`} as="h3" className="blog-title">{post.title}</MagnetText>
                    <p className="blog-excerpt">{post.excerpt}</p>
                    <a href={post.href} className="blog-link">
                      {t.blog.readMore} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="lead section" aria-label="Lead Capture">
          <div className="container">

            <div className="contact-split">
              <div className="contact-map-wrapper" data-anim>
                <div className="map-info">
                  <h3>{t.lead.address}</h3>
                  <p>{t.lead.email}</p>
                </div>
                <div className="map-container">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2028.5234567890123!2d24.7535553!3d59.4369608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469294f0f0f0f0f0%3A0x0!2sLennuki%204%2C%2010114%20Tallinn!5e0!3m2!1sen!2see!4v1234567890123!5m2!1sen!2see"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Eedu Residences Location"
                  ></iframe>
                </div>
              </div>
              <div className="contact-form-wrapper">
                <div className="copy" data-anim style={{ marginBottom: 'var(--space-6)', paddingLeft: '0' }}>
                  <MagnetText key={`lead-heading-${lang}`} className="eyebrow">{t.lead.heading}</MagnetText>
                  <MagnetText key={`lead-sub-${lang}`} className="lede">{t.lead.sub}</MagnetText>
                </div>
                <form className="form" id="leadForm" data-anim onSubmit={handleSubmit}>
                  <label>
                    <span>{t.form.name.label}</span>
                    <input type="text" name="name" required placeholder={t.form.name.placeholder} />
                  </label>
                  <label>
                    <span>{t.form.email.label}</span>
                    <input type="email" name="email" required placeholder={t.form.email.placeholder} />
                  </label>
                  <label>
                    <span>{t.form.phone.label}</span>
                    <input type="tel" name="phone" placeholder={t.form.phone.placeholder} />
                  </label>
                  <label>
                    <span>{t.form.message.label}</span>
                    <textarea name="message" rows={4} placeholder={t.form.message.placeholder}></textarea>
                  </label>
                  <div className="form-row">
                    <label className="checkbox">
                      <input type="checkbox" name="consent" required />
                      <span>{t.form.consent}</span>
                    </label>
                  </div>
                  <button className="button primary" type="submit">
                    {t.form.submit}
                  </button>
                </form>
              </div>
            </div>
            <p className="form-note" id="formNote" role="status">
              {formLocked ? t.form.success : t.form.note}
            </p>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="left">
            <div className="brand">Eedu</div>
            <div className="legal">{t.footer.legal(currentYear)}</div>
          </div>
          <div className="right">
            <nav className="footer-nav">
              <a href="#" aria-disabled="true">
                ET
              </a>
              <a href="#" aria-disabled="true">
                EN
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}


