export interface Apartment {
  id: string;
  floor: number;
  bedrooms: number;
  size_m2_net: number;
  size_m2_gross: number;
  balcony_m2: number;
  price: number;
  price_visible: boolean;
  status: "available" | "sold" | "reserved";
}

export const apartments: Apartment[] = [
  {
    id: "apt-701",
    floor: 7,
    bedrooms: 2,
    size_m2_net: 65,
    size_m2_gross: 75,
    balcony_m2: 8,
    price: 350000,
    price_visible: true,
    status: "available",
  },
  {
    id: "apt-702",
    floor: 7,
    bedrooms: 3,
    size_m2_net: 85,
    size_m2_gross: 98,
    balcony_m2: 12,
    price: 450000,
    price_visible: true,
    status: "available",
  },
  {
    id: "apt-1401",
    floor: 14,
    bedrooms: 2,
    size_m2_net: 70,
    size_m2_gross: 82,
    balcony_m2: 10,
    price: 380000,
    price_visible: true,
    status: "available",
  },
  {
    id: "apt-1402",
    floor: 14,
    bedrooms: 1,
    size_m2_net: 45,
    size_m2_gross: 52,
    balcony_m2: 6,
    price: 280000,
    price_visible: true,
    status: "available",
  },
  {
    id: "apt-2101",
    floor: 21,
    bedrooms: 3,
    size_m2_net: 95,
    size_m2_gross: 110,
    balcony_m2: 15,
    price: 520000,
    price_visible: true,
    status: "available",
  },
  {
    id: "apt-2102",
    floor: 21,
    bedrooms: 2,
    size_m2_net: 68,
    size_m2_gross: 78,
    balcony_m2: 9,
    price: 360000,
    price_visible: true,
    status: "available",
  },
  {
    id: "apt-2801",
    floor: 28,
    bedrooms: 4,
    size_m2_net: 120,
    size_m2_gross: 138,
    balcony_m2: 20,
    price: 680000,
    price_visible: true,
    status: "available",
  },
  {
    id: "apt-2802",
    floor: 28,
    bedrooms: 2,
    size_m2_net: 72,
    size_m2_gross: 83,
    balcony_m2: 11,
    price: 390000,
    price_visible: true,
    status: "available",
  },
];
