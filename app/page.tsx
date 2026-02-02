"use client";

import { Card } from "@/components/ui/card";
import { Users, Package, TrendingUp, DollarSign } from "lucide-react";
import { employees, products, sales } from "@/lib/mockData";

export default function DashboardPage() {
  // Calculate totals from mock data
  const totalEmployees = employees.length;
  const totalProducts = products.length;
  const totalSales = sales.reduce((sum, s) => sum + s.sellingValue, 0);
  const totalCommission = sales.reduce((sum, s) => sum + s.commission, 0);

  // Recent sales (last 5)
 

  const stats = [
    {
      label: "Total Employees",
      value: totalEmployees,
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Total Products",
      value: totalProducts,
      icon: Package,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      label: "Total Sales",
      value: `KES ${totalSales.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      label: "Total Commission",
      value: `KES ${totalCommission.toLocaleString()}`,
      icon: DollarSign,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Overview of your sales management system
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-lg p-3 ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Sales Table */}
      <Card className="border-0 shadow-sm">
        <div className="border-b p-6">
          <h2 className="text-lg font-semibold text-gray-800">Recent Sales</h2>
          <p className="text-sm text-gray-500 mt-1">
            Latest transactions from your employees
          </p>
        </div>
        
      </Card>
    </div>
  );
}