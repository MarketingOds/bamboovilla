/**
 * Site data from BambuVilla Infratech LLP profile
 * https://bamboosahihai.com/place/bambuvilla-infratech-llp/
 */

const BSH = "https://bamboosahihai.com/wp-content/uploads/2025/04";

export const site = {
  name: "BambuVilla Infratech LLP",
  shortName: "Bamboo Villa",
  tagline: "Natural. Functional. Sustainable.",
  description:
    "We are manufacturers of Prefabricated Bamboo buildings and construction materials and interior decoration. Creating diverse bamboo products tailored to specific requirements by categorizing and organizing bamboo species based on their intended use.",
  offer: "20% Off on all products. Limited period offer.",
  sectors: ["Construction", "Consultant"] as const,
  contact: {
    phone: "8605476801",
    phoneAlt: "7447317129",
    email: "info@bambuvilla.com",
    whatsapp: "917020920064",
    address: "Survey no 31, Ghardon Tanda, Tal. Dist. Chhatrapati Sambhajinagar. 431007.",
    state: "Maharashtra",
  },
  links: {
    linkedin: "https://www.linkedin.com/company/bambuvilla-infratech-llp/",
    catalogPdf: "https://bamboosahihai.com/wp-content/uploads/2025/04/BV-Furniture-Product-Catalog-New.pdf",
    bamboosahihai: "https://bamboosahihai.com/place/bambuvilla-infratech-llp/",
  },
  whatsappMessage: "Hi, I'm interested in BambuVilla products/services.",
  logo: `${BSH}/bambuvilla-logo.jpeg`,
  heroImage: `${BSH}/bambuvilla.jpeg`,
  gallery: [
    { src: `${BSH}/bambuvilla.jpeg`, alt: "BambuVilla" },
    { src: `${BSH}/bambuVilla-1.jpeg`, alt: "BambuVilla construction" },
    { src: `${BSH}/bambuVilla-2.jpeg`, alt: "BambuVilla bamboo work" },
    { src: `${BSH}/bambuVilla-3.jpeg`, alt: "BambuVilla furniture" },
    { src: `${BSH}/bambuVilla-4.jpeg`, alt: "BambuVilla décor" },
  ] as const,
  videoUrl: `${BSH}/BV-reel-fin.mp4`,
} as const;

export const services = [
  {
    title: "Prefabricated Bamboo Construction",
    description: "Cottages, gazebos, pergolas & agro-tourism structures in treated bamboo—strong and durable.",
    image: `${BSH}/bambuVilla-1.jpeg`,
    alt: "Bamboo construction",
  },
  {
    title: "Bamboo Furniture",
    description: "Chairs, jhulas, stools & more for home, office and commercial—handcrafted, lasting, budget-friendly.",
    image: `${BSH}/bambuVilla-2.jpeg`,
    alt: "Bamboo furniture",
  },
  {
    title: "Handcrafted Home Décor",
    description: "Wall panels, partitions & interior elements—natural, functional and sustainable beauty.",
    image: `${BSH}/bambuVilla-3.jpeg`,
    alt: "Bamboo décor",
  },
] as const;

/** Product categories from catalog – for Products section (About-style) */
export const products = [
  { name: "Chairs & Seating", description: "Handcrafted bamboo chairs for home, garden and commercial use.", image: `${BSH}/bambuVilla-2.jpeg`, catalogLabel: "Furniture" },
  { name: "Jhulas & Swings", description: "Elegant jhulas and swings that bring nature into your space.", image: `${BSH}/bambuVilla-2.jpeg`, catalogLabel: "Furniture" },
  { name: "Stools & Tables", description: "Sturdy stools and tables in bamboo for indoor and outdoor.", image: `${BSH}/bambuVilla-3.jpeg`, catalogLabel: "Furniture" },
  { name: "Cottages & Structures", description: "Prefabricated bamboo cottages and custom structures.", image: `${BSH}/bambuVilla-1.jpeg`, catalogLabel: "Construction" },
  { name: "Gazebos & Pergolas", description: "Gazebos and pergolas in treated bamboo for durability.", image: `${BSH}/bambuVilla-1.jpeg`, catalogLabel: "Construction" },
  { name: "Wall Panels & Partitions", description: "Bamboo wall panels and partitions for interior décor.", image: `${BSH}/bambuVilla-4.jpeg`, catalogLabel: "Décor" },
] as const;
