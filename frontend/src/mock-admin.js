// Mock data for admin dashboard

export const salesData = [
  { month: 'Jan', revenue: 45000, orders: 156 },
  { month: 'Feb', revenue: 52000, orders: 178 },
  { month: 'Mar', revenue: 48000, orders: 165 },
  { month: 'Apr', revenue: 61000, orders: 203 },
  { month: 'May', revenue: 55000, orders: 189 },
  { month: 'Jun', revenue: 67000, orders: 224 },
  { month: 'Jul', revenue: 72000, orders: 245 },
  { month: 'Aug', revenue: 78000, orders: 268 }
];

export const dashboardStats = {
  todayRevenue: 8450,
  pendingOrders: 23,
  totalOrders: 268,
  totalProducts: 45,
  totalCustomers: 1247,
  conversionRate: 3.2
};

export const recentOrders = [
  {
    id: 'THINK-87654321',
    customer: 'Priya Sharma',
    items: 'English Mastery Workbook (x2)',
    total: 598,
    status: 'pending',
    date: '2025-08-27',
    customized: true
  },
  {
    id: 'THINK-87654320',
    customer: 'Rajesh Kumar',
    items: 'Mathematics Logic Builder, Science Explorer Kit',
    total: 748,
    status: 'processing',
    date: '2025-08-27',
    customized: false
  },
  {
    id: 'THINK-87654319',
    customer: 'Anita Desai',
    items: 'Foundation Skills KG (x3)',
    total: 747,
    status: 'shipped',
    date: '2025-08-26',
    customized: true
  },
  {
    id: 'THINK-87654318',
    customer: 'Vikram Singh',
    items: 'History Through Stories',
    total: 329,
    status: 'delivered',
    date: '2025-08-26',
    customized: false
  },
  {
    id: 'THINK-87654317',
    customer: 'Meera Patel',
    items: 'Geography World Explorer, Civics & Citizenship',
    total: 618,
    status: 'delivered',
    date: '2025-08-25',
    customized: false
  },
  {
    id: 'THINK-87654316',
    customer: 'Arjun Reddy',
    items: 'English Advanced Writing (x2)',
    total: 698,
    status: 'processing',
    date: '2025-08-25',
    customized: true
  }
];

export const productStats = [
  { name: 'English Mastery', sales: 124, revenue: 37076, stock: 45 },
  { name: 'Mathematics Logic', sales: 156, revenue: 54444, stock: 32 },
  { name: 'Science Explorer', sales: 98, revenue: 39102, stock: 28 },
  { name: 'Foundation Skills', sales: 203, revenue: 50547, stock: 67 },
  { name: 'History Stories', sales: 87, revenue: 28623, stock: 41 }
];
