export const navList = [
  { text: 'home', path: '/' },
  { text: 'about', path: '/about' },
  { text: 'shop', path: '/shop' },
  { text: 'blog', path: '/blog' },
  { text: 'contact', path: '/contact' },
]

export const heroHighlights = [
  {
    id: 1,
    title: 'PRIME LOCATION',
    desc: 'Right in Downtown Cairo with express pickup and 30-minute citywide delivery.',
  },
  {
    id: 2,
    title: 'FRESH INGREDIENTS',
    desc: 'Daily-baked brioche buns, farm-fresh produce, and 100% grass-fed beef patties.',
  },
  {
    id: 3,
    title: 'CRAFTED TO ORDER',
    desc: 'Every burger, wood-fired pizza, and chilled drink is made fresh the moment you order.',
  },
]

export const socialLinks = [
  { iconClass: 'fab fa-facebook-f', name: 'facebook', url: 'https://facebook.com' },
  { iconClass: 'fab fa-twitter', name: 'twitter', url: 'https://x.com' },
  { iconClass: 'fab fa-youtube', name: 'youtube', url: 'https://youtube.com' },
  { iconClass: 'fab fa-instagram', name: 'instagram', url: 'https://instagram.com' },
]

export const menuCategoriesPreview = [
  {
    id: 1,
    iconClass: 'fa fa-burger',
    title: 'Signature Burgers',
    category: 'BURGERS',
    desc: 'Flame-grilled smash burgers stacked with melted cheddar and house-made sauces.',
    cover: '/images/menu/menu3.png',
  },
  {
    id: 2,
    iconClass: 'fa fa-pizza-slice',
    title: 'Stone-Oven Pizza',
    category: 'PIZZA',
    desc: 'Crisp hand-stretched crusts blistered at high heat with fresh mozzarella and herbs.',
    cover: '/images/menu/menu2.png',
  },
  {
    id: 3,
    iconClass: 'fa fa-martini-glass-citrus',
    title: 'Handcrafted Drinks',
    category: 'DRINKS',
    desc: 'Chilled citrus coolers, specialty iced coffees, and refreshing shakes to pair with any meal.',
    cover: '/images/menu/menu1.png',
  },
  {
    id: 4,
    iconClass: 'fa fa-ice-cream',
    title: 'Artisan Desserts',
    category: 'DESSERTS',
    desc: 'Warm chocolate brownies, creamy cheesecakes, and sweet finishes baked daily.',
    cover: '/images/menu/menu4.png',
  },
]

export const specialOffers = {
  featuredMeal: {
    id: 'offer-smokehouse-burger-combo',
    name: 'Smokehouse Double Burger & Drink Combo',
    price: 185,
    originalPrice: 240,
    cover: '/images/offer_img.png',
  },
  komboPack: {
    id: 'offer-family-feast-combo',
    name: 'FoodBaz Signature Family Feast Pack',
    price: 340,
    originalPrice: 430,
    cover: '/images/dishes/d1.png',
  },
}

export const teamMembers = [
  {
    id: 1,
    name: 'CHEF SALMA HASSAN',
    experience: '12 YEARS EXPERIENCE',
    role: 'Executive Head Chef',
    cover: '/images/team/t1.png',
  },
  {
    id: 2,
    name: 'CHEF KARIM NABIL',
    experience: '9 YEARS EXPERIENCE',
    role: 'Grill & Smokehouse Lead',
    cover: '/images/team/t2.png',
  },
  {
    id: 3,
    name: 'CHEF NOURHAN ADEL',
    experience: '7 YEARS EXPERIENCE',
    role: 'Pastry & Pizza Specialist',
    cover: '/images/team/t3.png',
  },
]

export const customerReviews = [
  {
    id: 1,
    cover: '/images/customer/c1.png',
    desc: 'Best smash burgers in Cairo. My order arrived piping hot in 25 minutes, the fries stayed crispy, and the smoky house sauce is unforgettable.',
    name: 'Omar El-Sayed',
    role: 'Product Designer',
    rate: 5,
    rateLabel: '5 Stars',
  },
  {
    id: 2,
    cover: '/images/customer/c2.png',
    desc: 'Consistently great quality whether we dine in or order online. The wood-fired Margherita and warm brownie are our weekend staples.',
    name: 'Mariam Tarek',
    role: 'Software Engineer',
    rate: 5,
    rateLabel: '5 Stars',
  },
]

export const restaurantStats = [
  { num: '14k+', name: 'HAPPY CUSTOMERS' },
  { num: '25 min', name: 'AVG. DELIVERY TIME' },
  { num: '30+', name: 'SIGNATURE DISHES' },
]

export const blogPosts = [
  {
    id: 'smash-burger-craft',
    date: 'NOV 12, 2026',
    readTime: '3 min read',
    name: 'How We Sear the Perfect Double Smash Burger',
    excerpt:
      'From 80/20 chuck-to-brisket ratios to cast-iron heat control, discover how our kitchen achieves lacy, caramelized edges without losing juiciness.',
    content:
      'A great smash burger starts long before the patty hits the griddle. We grind fresh chuck and brisket every morning, season simply with flaky sea salt and cracked pepper, and press firmly onto a 230°C seasoned flat-top for exactly 90 seconds per side. Paired with house pickles and toasted brioche, every bite balances crunch and richness.',
    cover: '/images/blog/b1.jpg',
  },
  {
    id: 'wood-fired-dough',
    date: 'NOV 28, 2026',
    readTime: '4 min read',
    name: 'Why 48-Hour Cold Fermentation Transforms Our Pizza',
    excerpt:
      'Patience is our secret ingredient. Here is why our dough rests for two full days before entering the stone oven.',
    content:
      'Rushed dough tastes flat and feels heavy. By cold-fermenting our high-hydration dough for 48 hours, natural enzymes break down complex starches into subtle sweetness and airy structure. When baked at high heat, the crust blisters lightly while staying tender inside.',
    cover: '/images/blog/b2.jpg',
  },
  {
    id: 'pairing-craft-drinks',
    date: 'DEC 06, 2026',
    readTime: '3 min read',
    name: 'Pairing Chilled Citrus Coolers With Rich Burgers',
    excerpt:
      'Bright acidity and fresh herbs cut through smoky cheddar and seared beef — here are our favorite menu pairings.',
    content:
      'Balance is everything in comfort food. Our bar team crafts citrus coolers with fresh mint, ginger, and seasonal fruit to refresh your palate between bites of rich, savory burgers and stone-oven pizza.',
    cover: '/images/blog/b3.jpg',
  },
]
