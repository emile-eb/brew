export const businessInfo = {
  name: 'Brewlyn Coffee Shop',
  address: '833 Franklin Ave, Brooklyn, NY 11225',
  phone: '(347) 365-2864',
  phoneHref: 'tel:13473652864',
  neighborhood: 'Crown Heights, Brooklyn',
  hours: [
    { day: 'Monday', hours: 'Closed' },
    { day: 'Tue–Fri', hours: '6:30 AM–5:00 PM' },
    { day: 'Sat–Sun', hours: '7:00 AM–5:00 PM' },
  ],
};

export const homepageGallery = [
  {
    src: '/placeholders/latte-art.jpg',
    alt: 'Latte art in a ceramic cup',
    caption: 'Espresso drinks, made with care',
    label: 'Latte Art',
  },
  {
    src: '/placeholders/pastry-1.jpg',
    alt: 'Fresh pastry on a small plate',
    caption: 'Fresh pastries daily',
    label: 'Pastry',
  },
  {
    src: '/placeholders/sandwich-1.jpg',
    alt: 'Breakfast sandwich on a wooden board',
    caption: 'Breakfast favorites',
    label: 'Sandwich',
  },
  {
    src: '/placeholders/smoothie-1.jpg',
    alt: 'Seasonal smoothie with fruit garnish',
    caption: 'Smoothies and seasonal specials',
    label: 'Smoothie',
  },
  {
    src: '/placeholders/interior-1.jpg',
    alt: 'Cafe interior with warm light',
    caption: 'A calm place to hang out or work',
    label: 'Interior',
  },
];

export const quotes = [
  'The cutest and coziest cafe around.',
  'Best coffee in town.',
  'A perfect neighborhood coffeeshop… full of regulars.',
  'Such a calm vibe before my interview.',
];

export const menu = {
  drinks: [
    {
      category: 'Espresso Drinks',
      items: [
        { name: 'Espresso', price: '$3.50' },
        { name: 'Americano', price: '$4.00' },
        { name: 'Cappuccino', price: '$4.75' },
        { name: 'Latte', price: '$5.00' },
        { name: 'Mocha', price: '$5.50' },
        { name: 'Cold Brew', price: '$4.75' },
      ],
    },
    {
      category: 'Tea & Matcha',
      items: [
        { name: 'House Chai', price: '$4.75' },
        { name: 'Matcha Latte', price: '$5.25' },
        { name: 'London Fog', price: '$4.75' },
        { name: 'Iced Green Tea', price: '$3.50' },
        { name: 'Herbal Tea', price: '$3.25' },
      ],
    },
    {
      category: 'Smoothies',
      items: [
        { name: 'Berry Oat', price: '$6.50' },
        { name: 'Green Glow', price: '$6.50' },
        { name: 'Mango Citrus', price: '$6.50' },
        { name: 'Peanut Cacao', price: '$6.75' },
        { name: 'Seasonal Fruit', price: '$6.75' },
      ],
    },
    {
      category: 'Seasonal Specials',
      items: [
        { name: 'Brown Sugar Latte', price: '$5.75' },
        { name: 'Cardamom Cold Brew', price: '$5.50' },
        { name: 'Honey Oat Latte', price: '$5.75' },
        { name: 'Spiced Mocha', price: '$6.00' },
        { name: 'Citrus Tonic', price: '$4.50' },
      ],
    },
  ],
  food: [
    {
      category: 'Pastries',
      image: '/placeholders/pastry-2.jpg',
      items: [
        { name: 'Butter Croissant', price: '$4.00', description: 'Flaky, golden layers.' },
        { name: 'Almond Croissant', price: '$4.75', description: 'Toasted almond cream.' },
        { name: 'Cinnamon Morning Bun', price: '$4.50', description: 'Soft spiral with spice.' },
        { name: 'Seasonal Scone', price: '$4.25', description: 'Rotating fruit and herbs.' },
        { name: 'Chocolate Chip Cookie', price: '$3.25', description: 'Sea salt, warm center.' },
      ],
    },
    {
      category: 'Breakfast Sandwiches',
      image: '/placeholders/sandwich-1.jpg',
      items: [
        { name: 'Bacon, Egg & Cheddar', price: '$7.50', description: 'Classic on a toasted roll.' },
        { name: 'Sausage, Egg & Swiss', price: '$7.75', description: 'Savory and melty.' },
        { name: 'Avocado, Egg & Greens', price: '$7.50', description: 'Bright and fresh.' },
        { name: 'Mushroom, Egg & Fontina', price: '$7.75', description: 'Earthy, rich bite.' },
      ],
    },
    {
      category: 'Bagels',
      image: '/placeholders/pastry-1.jpg',
      items: [
        { name: 'Plain or Everything Bagel', price: '$3.00', description: 'NY-style chew.' },
        { name: 'Bagel + Cream Cheese', price: '$4.50', description: 'House herb spread.' },
        { name: 'Bagel + Lox', price: '$7.50', description: 'Red onion, capers.' },
        { name: 'Bagel + Jam & Butter', price: '$4.25', description: 'Seasonal preserves.' },
      ],
    },
    {
      category: 'Vegan / GF Picks',
      image: '/placeholders/smoothie-1.jpg',
      items: [
        { name: 'Overnight Oats (V)', price: '$5.50', description: 'Oat milk, berry compote.' },
        { name: 'Chia Parfait (V, GF)', price: '$5.75', description: 'Coconut, granola.' },
        { name: 'Vegan Banana Bread (V)', price: '$4.50', description: 'Moist, lightly sweet.' },
        { name: 'GF Brownie (GF)', price: '$4.75', description: 'Fudgy cacao bite.' },
      ],
    },
  ],
};

export const aboutGallery = [
  {
    src: '/placeholders/interior-1.jpg',
    alt: 'Warm cafe seating',
    caption: 'Soft light, easy seating',
  },
  {
    src: '/placeholders/interior-2.jpg',
    alt: 'Cafe corner with plants',
    caption: 'Green corners and quiet nooks',
  },
  {
    src: '/placeholders/exterior-1.jpg',
    alt: 'Exterior of the cafe on Franklin Ave',
    caption: 'A familiar corner in the neighborhood',
  },
  {
    src: '/placeholders/hero-cafe.jpg',
    alt: 'Coffee bar with pastries',
    caption: 'Morning prep, always fresh',
  },
];
