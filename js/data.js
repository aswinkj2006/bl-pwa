const impactStats = {
  totalPlastic: 12450,
  riversCleaned: 23,
  productsMade: 3200,
  co2Saved: 8900
};

const products = [
  {
    id: 'p1',
    name: 'Blue Benches',
    category: 'Construction',
    plasticKg: 45,
    co2Saved: 52,
    image: 'assets/bench.jpeg',
    description: 'Designed for outdoor use, the bench is water-resistant, corrosion-free, and weather-durable, making it ideal for parks, riverwalks, campuses, and public spaces.',
    featured: true,
    usageNotes: 'Perfect for seating in public areas. Easy to install and maintain.'
  },
  {
    id: 'p2',
    name: 'Blue Shoe Sole Inserts',
    category: 'Footwear',
    plasticKg: 0.3,
    co2Saved: 0.5,
    image: 'assets/sole.jpeg',
    description: 'Each BlueShoe Sole Insert is made from recycled river plastic and offers a durable, carbon-negative alternative to traditional shoe soles.',
    featured: true,
    usageNotes: 'Fits most shoe sizes. Provides excellent cushioning and support.'
  },
  {
    id: 'p3',
    name: 'Blue Sanitation Units',
    category: 'Construction',
    plasticKg: 10,
    co2Saved: 13,
    image: 'assets/toilets.jpeg',
    description: 'Each BlueSanitation unit offers a durable, carbon-negative alternative to traditional ceramic urinals.',
    featured: true,
    usageNotes: 'Easy to install. Suitable for public restrooms and outdoor events.'
  },
  {
    id: 'p4',
    name: 'Blue Tiles',
    category: 'Construction',
    plasticKg: 3,
    co2Saved: 2,
    image: 'assets/tiles.jpg',
    description: 'Decorative tiles for floors and walls, made entirely from recycled plastic waste.',
    featured: false,
    usageNotes: 'Easy to clean. Suitable for indoor and outdoor use.'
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
