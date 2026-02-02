// ==========================
// Types / Interfaces
// ==========================

export interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  commissionRate: number; // percentage e.g. 10 = 10%
  totalGoodsAssigned: number;
  totalSales: number;
  commissionEarned: number;
  status: "active" | "inactive";
  joinedDate: string;
}

export interface Product {
  id: number;
  name: string;
  costPrice: number;
  sellingPrice: number;
  quantity: number;
  status: "in-stock" | "low-stock" | "out-of-stock";
}

export interface Sale {
  id: number;
  employeeId: number;
  employeeName: string;
  productId: number;
  productName: string;
  quantity: number;
  costValue: number;
  sellingValue: number;
  profit: number;
  commission: number;
  date: string;
}


// ==========================
// Mock Employees
// ==========================

export const employees: Employee[] = [
  {
    id: 1,
    name: "James Webb",
    email: "james@example.com",
    phone: "0712345678",
    commissionRate: 10,
    totalGoodsAssigned: 10000,
    totalSales: 12000,
    commissionEarned: 200,
    status: "active",
    joinedDate: "2024-01-10",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "0798765432",
    commissionRate: 8,
    totalGoodsAssigned: 8000,
    totalSales: 9500,
    commissionEarned: 120,
    status: "active",
    joinedDate: "2024-02-05",
  },
];


// ==========================
// Mock Products
// ==========================

export const products: Product[] = [
  {
    id: 1,
    name: "Product A",
    costPrice: 1000,
    sellingPrice: 1200,
    quantity: 50,
    status: "in-stock",
  },
  {
    id: 2,
    name: "Product B",
    costPrice: 500,
    sellingPrice: 750,
    quantity: 5,
    status: "low-stock",
  },
];


// ==========================
// Mock Sales
// ==========================

export const sales: Sale[] = [
  {
    id: 1,
    employeeId: 1,
    employeeName: "James Webb",
    productId: 1,
    productName: "Product A",
    quantity: 10,
    costValue: 10000,
    sellingValue: 12000,
    profit: 2000,
    commission: 200,
    date: "2024-03-01",
  },
];

// ==========================
// Dashboard Stats
// ==========================

export const dashboardStats = {
  totalEmployees: employees.length,
  totalProducts: products.length,
  totalSales: sales.reduce((sum, s) => sum + s.sellingValue, 0),
  totalCommission: sales.reduce((sum, s) => sum + s.commission, 0),
};
