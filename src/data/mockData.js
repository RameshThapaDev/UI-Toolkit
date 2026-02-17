export const roles = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

export const categories = [
  { value: 'apparel', label: 'Apparel' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'home', label: 'Home' },
  { value: 'sports', label: 'Sports' },
];

export const skills = ['React', 'Node.js', 'Design', 'Testing', 'Accessibility', 'DevOps'];

export const products = [
  { id: 1, name: 'Wireless Keyboard', sku: 'KB-100', category: 'electronics', price: 49.99, stock: 'In Stock' },
  { id: 2, name: 'Running Shoes', sku: 'SH-210', category: 'sports', price: 89.0, stock: 'Low Stock' },
  { id: 3, name: 'Cotton Hoodie', sku: 'HD-430', category: 'apparel', price: 59.5, stock: 'In Stock' },
  { id: 4, name: 'Desk Lamp', sku: 'HM-300', category: 'home', price: 39.0, stock: 'Out of Stock' },
  { id: 5, name: 'Noise Cancelling Headphones', sku: 'HP-900', category: 'electronics', price: 139.99, stock: 'In Stock' },
  { id: 6, name: 'Yoga Mat', sku: 'SP-640', category: 'sports', price: 29.99, stock: 'In Stock' },
  { id: 7, name: 'Ceramic Mug Set', sku: 'HM-188', category: 'home', price: 24.95, stock: 'Low Stock' },
  { id: 8, name: 'Slim Fit Jeans', sku: 'AP-741', category: 'apparel', price: 79.99, stock: 'In Stock' },
  { id: 9, name: 'Smart Watch', sku: 'EL-555', category: 'electronics', price: 219.0, stock: 'In Stock' },
  { id: 10, name: 'Backpack', sku: 'AP-129', category: 'apparel', price: 64.5, stock: 'Out of Stock' },
  { id: 11, name: 'Portable Speaker', sku: 'EL-771', category: 'electronics', price: 99.9, stock: 'In Stock' },
  { id: 12, name: 'Foam Roller', sku: 'SP-332', category: 'sports', price: 19.99, stock: 'In Stock' },
];

export const users = [
  { id: 1, name: 'Ava Johnson', email: 'ava@example.com', role: 'admin', status: 'Active' },
  { id: 2, name: 'Liam Carter', email: 'liam@example.com', role: 'editor', status: 'Inactive' },
  { id: 3, name: 'Mia Parker', email: 'mia@example.com', role: 'viewer', status: 'Active' },
  { id: 4, name: 'Noah Wright', email: 'noah@example.com', role: 'editor', status: 'Active' },
  { id: 5, name: 'Ella Brooks', email: 'ella@example.com', role: 'viewer', status: 'Active' },
  { id: 6, name: 'James Harris', email: 'james@example.com', role: 'admin', status: 'Inactive' },
  { id: 7, name: 'Sophia Green', email: 'sophia@example.com', role: 'editor', status: 'Active' },
  { id: 8, name: 'Benjamin Lee', email: 'ben@example.com', role: 'viewer', status: 'Active' },
  { id: 9, name: 'Charlotte Hall', email: 'charlotte@example.com', role: 'admin', status: 'Active' },
  { id: 10, name: 'Lucas Scott', email: 'lucas@example.com', role: 'viewer', status: 'Inactive' },
];

export const featureCards = [
  { title: 'Reusable Components', description: 'Copy-ready MUI components with consistent props and styles.' },
  { title: 'Form Toolkit', description: 'RHF + Zod wrappers for robust validation and clean inputs.' },
  { title: 'Table Patterns', description: 'Data table and DataGrid demos with practical interactions.' },
];

export const trustedLogos = ['Northstar', 'Apex Labs', 'Orchid', 'BlueHill', 'Horizon', 'Craftline'];

export const timelineItems = [
  { id: 1, time: '09:12 AM', title: 'Order placed', description: 'Order #2049 confirmed.', status: 'info' },
  { id: 2, time: '10:08 AM', title: 'Packed', description: 'Items packed and checked.', status: 'warning' },
  { id: 3, time: '11:35 AM', title: 'Out for delivery', description: 'Courier picked up package.', status: 'success' },
];

export const treeNodes = [
  {
    id: 'src',
    label: 'src',
    children: [
      { id: 'src-components', label: 'components', children: [{ id: 'button', label: 'ButtonSet.jsx' }] },
      { id: 'src-pages', label: 'pages', children: [{ id: 'dashboard', label: 'DashboardPage.jsx' }] },
    ],
  },
];
