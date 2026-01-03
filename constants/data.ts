
export const WHATSAPP_NUMBER = "916207171523"; // Placeholder: format with country code

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const NAVIGATION_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Our Story', path: '/our-story' },
  { name: 'Products', path: '/products' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Bulk & Wholesale', path: '/bulk-wholesale' },
  { name: 'Contact', path: '/contact' },
];

export const PRODUCT_CATEGORIES = [
  {
    title: 'Fine Stationery',
    description: 'A curated selection of premium notebooks, pens, and desk essentials for modern professionals.',
    image: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767468526/c4805f89b66d712d4287f2649e0fd5a3_s1xjou.jpg',
  },
  {
    title: 'Coding & STEM',
    description: 'Educational kits and specialized supplies for the thinkers and creators of tomorrow.',
    image: 'https://picsum.photos/id/180/800/600',
  },
  {
    title: 'Printing Services',
    description: 'High-quality digital and offset printing for documents, marketing materials, and custom projects.',
    image: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767402312/c83be599fabe6d34957d1e37a77e0a77_hqsnti.jpg',
  },
  {
    title: 'Art & Craft',
    description: 'Vibrant materials and specialized tools to bring your most creative visions to life.',
    image: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767321567/eafbaef331e400c32bde4b0130790e0b_dnuztb.jpg',
  },
  {
    title: 'Institutional Accessories',
    description: 'Reliable office and school supplies designed to keep institutions running smoothly.',
    image: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767323239/86b0d7c8eba24e014120f7c4d9bc3540_qup2bd.jpg',
  },
];
