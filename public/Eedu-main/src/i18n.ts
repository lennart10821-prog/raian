import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      home: {
        hero: {
          title: "EEDU Apartments",
          subtitle: "Premium living in the heart of Tallinn",
          imageAlt: "EEDU Apartments building exterior",
        },
        views360: {
          title: "360° Views",
          subtitle: "Explore our apartments from every angle",
          floor7: "7th Floor",
          floor14: "14th Floor",
          floor21: "21st Floor",
          floor28: "28th Floor",
        },
        stepInside: {
          title: "Welcome",
        },
        design: {
          section2: {
            tagline: "NEW CHAPTER",
            description: "Homes designed to excellence",
          },
          section3: {
            tagline: "PANORAMIC CITYSCAPES",
            description: "Enjoy breathtaking views across the beautiful city of Tallinn.",
          },
        },
        amenities: {
          title: "Building & Amenities",
          subtitle: "Experience luxury living",
        },
        apartments: {
          title: "Featured Apartments",
          subtitle: "Discover your perfect home",
          viewAll: "View All Apartments",
          liveLuxuriously: "Live Luxuriously",
        },
        location: {
          title: "Prime Location",
          subtitle: "In the heart of Tallinn",
          stockmann: "Stockmann",
          theatre: "Estonian Theatre",
          rotermann: "Rotermann Quarter",
          walkingDistance: "m walking distance",
        },
        cta: {
          title: "Ready to Find Your Home?",
          subtitle: "Schedule a viewing or explore our available apartments",
          schedule: "Schedule a Viewing",
          viewApartments: "View Apartments",
        },
      },
      apartments: {
        title: "All Apartments",
        subtitle: "Discover your perfect home",
        filter: {
          bedrooms: "Bedrooms",
          floor: "Floor",
          price: "Price Range",
          reset: "Reset Filters",
        },
        card: {
          floor: "Floor {{floor}}",
          bedrooms: "{{count}} bedroom",
          bedrooms_plural: "{{count}} bedrooms",
          viewDetails: "View Details",
        },
      },
      apartmentDetail: {
        net: "Net Area",
        gross: "Gross Area",
        balcony: "Balcony",
        status: "Status",
        price: "Price",
        priceOnRequest: "Price on Request",
        schedule: "Schedule a Viewing",
        contact: "Contact Us",
        available: "Available",
        reserved: "Reserved",
        sold: "Sold",
      },
      nav: {
        contact: "Contact Us",
      },
      footer: {
        address: "Lennuki 4, Tallinn, Estonia",
        phone: "+372 123 4567",
        email: "info@eeduapartments.ee",
      },
      building: {
        features: {
          gym: "Gym",
          parking: "Parking",
          lounge: "Lounge",
          terrace: "Terrace",
          smarthouse: "Smart House",
          leedTitle: "LEED Platinum Certified",
          leedDesc: "Sustainable building with the highest environmental standards",
          lifestyleTitle: "Live, Work, Learn, Dine",
          lifestyleDesc: "Integrated spaces for modern urban living",
          parkingTitle: "Underground Parking",
          parkingDesc: "Secure parking spaces available for residents",
          bookingTitle: "Bookable Amenities",
          bookingDesc: "Reserve shared spaces for your events",
          sportsTitle: "Sports Club",
          sportsDesc: "State-of-the-art fitness center and facilities",
          roofGardenTitle: "Public Roof Garden",
          roofGardenDesc: "Beautiful green space with panoramic city views",
        },
      },
      vision: {
        news: {
          title: "News & Updates",
          readMore: "Read More",
          item1: {
            date: "2024-01-15",
            title: "Grand Opening Celebration",
            excerpt: "Join us for the official opening of EEDU Apartments",
          },
          item2: {
            date: "2024-01-10",
            title: "Sustainable Living Initiative",
            excerpt: "Our commitment to LEED Platinum certification",
          },
          item3: {
            date: "2024-01-05",
            title: "New Amenities Available",
            excerpt: "Sports club and roof garden now open to residents",
          },
          item4: {
            date: "2023-12-20",
            title: "Construction Milestone",
            excerpt: "Building completion and final inspections",
          },
        },
      },
    },
  },
  et: {
    translation: {
      home: {
        hero: {
          title: "EEDU Korterid",
          subtitle: "Premium elu Tallinna südames",
          imageAlt: "EEDU Korterite hoone välisvaade",
        },
        views360: {
          title: "360° Vaated",
          subtitle: "Avastage meie korterid igast nurkast",
          floor7: "7. korrus",
          floor14: "14. korrus",
          floor21: "21. korrus",
          floor28: "28. korrus",
        },
        stepInside: {
          title: "ASTU SISSE",
          subtitle: "Alusta oma teekonda hooneni",
        },
        landmark: {
          tagline: "UUS ALGUS",
          title: "MÄRGISHOONE TAAS SÜNDINUD",
          description: "Kujutage ette disainitud täiuslikkust vaadetega ilusa Tallinna linna kohal.",
        },
        design: {
          section2: {
            tagline: "VAPUSTAVAD VAATED",
            title: "PANORAAMILISED LINNAVAATED",
            description: "Nautige hingetõmbavaid vaateid ilusa Tallinna linna peale igast korterist.",
          },
          section3: {
            tagline: "KOHANDATUD KÖÖGID",
            title: "KUNSTIPÄRASUS JA ELEGANTS",
            description: "Kohandatud mööbel ja premium viimistlus ühinevad hoolikalt kujundatud köökides.",
          },
        },
        amenities: {
          title: "Hoone ja Mugavused",
          subtitle: "Koge luksuslikku elu",
        },
        apartments: {
          title: "Soovitatud Korterid",
          subtitle: "Leidke oma ideaalne kodu",
          viewAll: "Vaata Kõiki Kortereid",
          liveLuxuriously: "Elage Luksuslikult",
        },
        location: {
          title: "Sobiv Asukoht",
          subtitle: "Tallinna südames",
          stockmann: "Stockmann",
          theatre: "Eesti Teater",
          rotermann: "Rotermanni Kvartal",
          walkingDistance: "m jalgsi",
        },
        cta: {
          title: "Valmis Leidma Oma Kodu?",
          subtitle: "Broneerige vaatamine või tutvuge saadaolevate korteritega",
          schedule: "Broneeri Vaatamine",
          viewApartments: "Vaata Kortereid",
        },
      },
      apartments: {
        title: "Kõik Korterid",
        subtitle: "Leidke oma ideaalne kodu",
        filter: {
          bedrooms: "Magamistoad",
          floor: "Korrus",
          price: "Hinna Vahemik",
          reset: "Lähtesta Filtrid",
        },
        card: {
          floor: "{{floor}}. korrus",
          bedrooms: "{{count}} magamistuba",
          bedrooms_plural: "{{count}} magamituba",
          viewDetails: "Vaata Üksikasju",
        },
      },
      apartmentDetail: {
        net: "Puhas Pindala",
        gross: "Bruto Pindala",
        balcony: "Rõdu",
        status: "Olek",
        price: "Hind",
        priceOnRequest: "Hind Kokkuleppel",
        schedule: "Broneeri Vaatamine",
        contact: "Võta Ühendust",
        available: "Saadaval",
        reserved: "Broneeritud",
        sold: "Müüdud",
      },
      nav: {
        contact: "Kontakt",
      },
      footer: {
        address: "Lennuki 4, Tallinn, Eesti",
        phone: "+372 123 4567",
        email: "info@eeduapartments.ee",
      },
      building: {
        features: {
          gym: "Jõusaal",
          parking: "Parkla",
          lounge: "Salong",
          terrace: "Terass",
          smarthouse: "Nutimaja",
          leedTitle: "LEED Plaatina Sertifikaat",
          leedDesc: "Jätkusuutlik hoone kõrgeimate keskkonnastandarditega",
          lifestyleTitle: "Elu, Töö, Õpe, Söök",
          lifestyleDesc: "Integreeritud ruumid kaasaegseks linnaeluks",
          parkingTitle: "Maapealne Parkla",
          parkingDesc: "Turvalised parkimiskohad elanikele",
          bookingTitle: "Broneeritavad Mugavused",
          bookingDesc: "Broneerige jagatud ruume oma sündmusteks",
          sportsTitle: "Spordiklubi",
          sportsDesc: "Kaasaegne fitnessikeskus ja rajatised",
          roofGardenTitle: "Avalik Katusekohvik",
          roofGardenDesc: "Ilus roheala panoraamvaadega linna peale",
        },
      },
      vision: {
        news: {
          title: "Uudised ja Uuendused",
          readMore: "Loe Edasi",
          item1: {
            date: "2024-01-15",
            title: "Suurepärane Avamispäev",
            excerpt: "Liituge EEDU Korterite ametliku avamisega",
          },
          item2: {
            date: "2024-01-10",
            title: "Jätkusuutliku Elu Algatus",
            excerpt: "Meie pühendumus LEED Plaatina sertifitseerimisele",
          },
          item3: {
            date: "2024-01-05",
            title: "Uued Mugavused Saadaval",
            excerpt: "Spordiklubi ja katusekohvik nüüd elanikele avatud",
          },
          item4: {
            date: "2023-12-20",
            title: "Ehitusmärkmik",
            excerpt: "Hoone valmimine ja lõplikud kontrollid",
          },
        },
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
