export const shopCategories = ['Laptops', 'Audio', 'Wearables', 'Smart Home', 'Accessories'];

export const trustedLogos = ['Nexa', 'Northstar', 'Aster', 'Peakline', 'Orchid', 'Flowbit', 'Skylab'];

function img(id) {
  return `https://picsum.photos/seed/ecom-${id}/1200/900`;
}

export const productsSeed = Array.from({ length: 24 }).map((_, index) => {
  const categories = ['Laptops', 'Audio', 'Wearables', 'Smart Home', 'Accessories'];
  const category = categories[index % categories.length];
  const price = 49 + (index % 7) * 35 + Math.floor(index / 2);
  const rating = Number((3.6 + (index % 15) / 10).toFixed(1));
  const stockCount = [0, 4, 9, 18, 34][index % 5];

  return {
    id: `p-${index + 1}`,
    name: `${category} Pro ${index + 1}`,
    brand: ['Aero', 'Nova', 'Pulse', 'Orbit'][index % 4],
    seller: ['Luma Market', 'UrbanTech', 'Prime Goods'][index % 3],
    category,
    price,
    oldPrice: index % 3 === 0 ? price + 20 : null,
    rating,
    reviewCount: 54 + index * 7,
    stockCount,
    description: 'Premium build quality with modern design, long battery life, and smooth everyday performance.',
    specs: {
      warranty: '1 year',
      shipping: '2-4 business days',
      weight: `${(0.5 + (index % 7) * 0.2).toFixed(1)} kg`,
    },
    images: [img(`${index + 1}-a`), img(`${index + 1}-b`), img(`${index + 1}-c`)],
    isNew: index % 6 === 0,
    onSale: index % 4 === 0,
  };
});

export const faqItems = [
  { title: 'Do you offer free shipping?', content: 'Yes, free shipping is available for orders above $100.' },
  { title: 'Can I return the product?', content: 'You can return eligible products within 14 days.' },
  { title: 'Is warranty included?', content: 'All products include at least a 1-year standard warranty.' },
];

export const reviewItems = [
  { id: 1, author: 'Ava Johnson', rating: 5, text: 'Excellent quality and fast delivery.' },
  { id: 2, author: 'Liam Carter', rating: 4, text: 'Great value, would recommend to friends.' },
  { id: 3, author: 'Mia Parker', rating: 4.5, text: 'Looks premium and works smoothly.' },
];

export const defaultOrderTimeline = [
  { id: 1, time: '09:15', title: 'Order confirmed', description: 'Your payment has been confirmed.', status: 'success' },
  { id: 2, time: '10:20', title: 'Packed', description: 'Warehouse packed your items.', status: 'info' },
  { id: 3, time: '13:05', title: 'Shipped', description: 'Courier picked up your order.', status: 'warning' },
];

export const accountTree = [
  {
    id: 'account-root',
    label: 'Account',
    children: [
      { id: 'account-profile', label: 'Profile' },
      { id: 'account-orders', label: 'Orders' },
      { id: 'account-addresses', label: 'Addresses' },
    ],
  },
];
