// चित्रकोट जलप्रपात — साझा साइट-डेटा
// एक ही स्रोत से NAP, निर्देशांक, दूरी, रेटिंग और आधिकारिक लिंक — सभी पृष्ठ इसे ही आयात करते हैं।

export const SITE_URL = 'https://chitrakotefalls.com';

// अंतिम सामग्री-सत्यापन तिथि (हर नए पृष्ठ पर दिखाई जाती है)
export const UPDATED = '2026-11-02';

export const POI = {
  nameEn: 'Chitrakote Waterfalls',
  nameHi: 'चित्रकोट जलप्रपात',
  altNames: ['Chitrakote Falls', 'Chitrakot Waterfall', 'Chitrakoot Falls'],
  village: 'Tiratha',
  district: 'Bastar',
  state: 'Chhattisgarh',
  postalCode: '494010',
  country: 'IN',
  plusCode: '6M4X+2X8',
  streetAddress: '6M4X+2X8, Tiratha',
  river: 'Indravati',
  nearestCity: 'Jagdalpur',
  distanceFromJagdalpur: '38–40 km',
  lat: 19.2071733,
  lon: 81.7000604,
  ratingValue: '4.6',
  ratingCount: '24290',
  mapShort: 'https://maps.app.goo.gl/PDDbQtrpE98KXfyX8',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6701.49774275605!2d81.7000604!3d19.2071733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a30255b1365a9b5%3A0x793b25c14a696017!2sChitrakote%20Waterfalls!5e1!3m2!1shi!2sin!4v1788406868188!5m2!1shi!2sin'
} as const;

export const TIMEZONE = 'Asia/Kolkata';

// आधिकारिक सार्वजनिक स्रोत (हर पृष्ठ के "Sources" खंड में इन्हीं का प्रयोग करें)
export type Source = { name: string; url: string };

export const SRC: Record<'bastar' | 'cgTourism' | 'incredibleIndia' | 'map', Source> = {
  bastar: {
    name: 'Bastar District Administration — Chitrakote Waterfall',
    url: 'https://bastar.gov.in/en/tourist-place/chitrakote-waterfall/'
  },
  cgTourism: {
    name: 'Chhattisgarh Tourism Board — Chitrakote',
    url: 'https://www.tourism.cgstate.gov.in/destinations/Bastar/Chitrakote'
  },
  incredibleIndia: {
    name: 'Incredible India — Chitrakote Waterfalls',
    url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur/chitrakote-waterfalls'
  },
  map: {
    name: 'Google Maps — Chitrakote Waterfalls location',
    url: POI.mapShort
  }
};

// प्रत्येक पृष्ठ समूह (क्लस्टर) की सूची — हेडर/फ़ुटर और आंतरिक लिंक के लिए
export type Cluster = 'visit' | 'transport' | 'nearby' | 'stay' | 'itinerary';

export const CLUSTER_LABEL: Record<Cluster, string> = {
  visit: 'The waterfall',
  transport: 'Getting there',
  nearby: 'Nearby places',
  stay: 'Food & stay',
  itinerary: 'Trip plans'
};
