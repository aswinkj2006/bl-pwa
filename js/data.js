const impactStats = {
  totalPlastic: 12450,
  riversCleaned: 23,
  productsMade: 3200,
  co2Saved: 8900
};

const products = [
  {
    id: 'p1',
    name: 'Eco Bricks',
    category: 'Construction',
    plasticKg: 5.2,
    co2Saved: 12.3,
    image: 'assets/product-placeholder.jpg',
    description: 'Durable construction bricks made from 100% recycled river plastic. Perfect for sustainable building projects.',
    featured: true,
    usageNotes: 'Suitable for non-load-bearing walls, garden borders, and decorative structures.'
  },
  {
    id: 'p2',
    name: 'River Bench',
    category: 'Furniture',
    plasticKg: 18.5,
    co2Saved: 42.1,
    image: 'assets/product-placeholder.jpg',
    description: 'Stylish outdoor bench crafted from recycled plastic waste collected from rivers.',
    featured: true,
    usageNotes: 'Weather-resistant and maintenance-free. Ideal for parks, gardens, and public spaces.'
  },
  {
    id: 'p3',
    name: 'Garden Planter',
    category: 'Pots & Planters',
    plasticKg: 2.8,
    co2Saved: 6.5,
    image: 'assets/product-placeholder.jpg',
    description: 'Beautiful planters that give new life to river plastic while nurturing your plants.',
    featured: true,
    usageNotes: 'Drainage holes included. Perfect for indoor and outdoor use.'
  },
  {
    id: 'p4',
    name: 'Storage Bins',
    category: 'Utility',
    plasticKg: 3.5,
    co2Saved: 8.2,
    image: 'assets/product-placeholder.jpg',
    description: 'Heavy-duty storage containers made from cleaned and recycled river plastic.',
    featured: false,
    usageNotes: 'Stackable design. Available in multiple sizes.'
  },
  {
    id: 'p5',
    name: 'Eco Tiles',
    category: 'Construction',
    plasticKg: 4.1,
    co2Saved: 9.8,
    image: 'assets/product-placeholder.jpg',
    description: 'Decorative tiles for floors and walls, made entirely from recycled plastic waste.',
    featured: false,
    usageNotes: 'Easy to install. Water-resistant and durable.'
  },
  {
    id: 'p6',
    name: 'Outdoor Table',
    category: 'Furniture',
    plasticKg: 22.3,
    co2Saved: 51.2,
    image: 'assets/product-placeholder.jpg',
    description: 'Sturdy outdoor dining table that transforms river waste into functional furniture.',
    featured: false,
    usageNotes: 'UV-resistant. Seats up to 6 people.'
  },
  {
    id: 'p7',
    name: 'Hanging Pots',
    category: 'Pots & Planters',
    plasticKg: 1.5,
    co2Saved: 3.4,
    image: 'assets/product-placeholder.jpg',
    description: 'Lightweight hanging planters perfect for vertical gardens and balconies.',
    featured: false,
    usageNotes: 'Includes hanging chains. Set of 3.'
  },
  {
    id: 'p8',
    name: 'Utility Buckets',
    category: 'Utility',
    plasticKg: 2.2,
    co2Saved: 5.1,
    image: 'assets/product-placeholder.jpg',
    description: 'Multi-purpose buckets for household and industrial use.',
    featured: false,
    usageNotes: 'Chemical-resistant. Capacity: 20 liters.'
  },
  {
    id: 'p9',
    name: 'Decorative Bowls',
    category: 'Handicrafts',
    plasticKg: 0.8,
    co2Saved: 1.9,
    image: 'assets/product-placeholder.jpg',
    description: 'Handcrafted decorative bowls showcasing the beauty of upcycled plastic.',
    featured: false,
    usageNotes: 'Each piece is unique. Perfect for home decor.'
  },
  {
    id: 'p10',
    name: 'Wall Art Panels',
    category: 'Handicrafts',
    plasticKg: 3.2,
    co2Saved: 7.4,
    image: 'assets/product-placeholder.jpg',
    description: 'Artistic wall panels that turn plastic waste into stunning visual art.',
    featured: false,
    usageNotes: 'Custom designs available. Easy wall mounting.'
  },
  {
    id: 'p11',
    name: 'Roofing Sheets',
    category: 'Construction',
    plasticKg: 12.5,
    co2Saved: 28.9,
    image: 'assets/product-placeholder.jpg',
    description: 'Durable roofing solution made from recycled plastic, perfect for sheds and temporary structures.',
    featured: false,
    usageNotes: 'Lightweight yet strong. Easy to cut and install.'
  },
  {
    id: 'p12',
    name: 'Chair Set',
    category: 'Furniture',
    plasticKg: 8.7,
    co2Saved: 20.1,
    image: 'assets/product-placeholder.jpg',
    description: 'Set of 4 stackable chairs made from river-cleaned recycled plastic.',
    featured: false,
    usageNotes: 'Ergonomic design. Indoor and outdoor use.'
  },
  {
    id: 'p13',
    name: 'Vertical Garden Kit',
    category: 'Pots & Planters',
    plasticKg: 4.5,
    co2Saved: 10.3,
    image: 'assets/product-placeholder.jpg',
    description: 'Complete vertical gardening system with modular plastic planters.',
    featured: false,
    usageNotes: 'Includes 12 planter modules. Easy assembly.'
  },
  {
    id: 'p14',
    name: 'Tool Organizer',
    category: 'Utility',
    plasticKg: 1.9,
    co2Saved: 4.4,
    image: 'assets/product-placeholder.jpg',
    description: 'Wall-mounted tool organizer to keep your workspace tidy.',
    featured: false,
    usageNotes: 'Multiple compartments. Mounting hardware included.'
  },
  {
    id: 'p15',
    name: 'Lampshade',
    category: 'Handicrafts',
    plasticKg: 1.2,
    co2Saved: 2.8,
    image: 'assets/product-placeholder.jpg',
    description: 'Beautiful lampshades that diffuse light through colorful recycled plastic.',
    featured: false,
    usageNotes: 'Available in multiple colors. Standard bulb fitting.'
  }
];

const categories = [
  'All',
  'Construction',
  'Furniture',
  'Pots & Planters',
  'Utility',
  'Handicrafts'
];

const donationTiers = [
  {
    amount: 100,
    impact: 'Cleans 10kg of plastic from rivers'
  },
  {
    amount: 500,
    impact: 'Supports 1 day of river cleanup operations'
  },
  {
    amount: 1000,
    impact: 'Funds creation of 5 eco-products'
  }
];

function getProductById(id) {
  return products.find(product => product.id === id);
}

function getProductsByCategory(category) {
  if (category === 'All') {
    return products;
  }
  return products.filter(product => product.category === category);
}

function getFeaturedProducts() {
  return products.filter(product => product.featured);
}
