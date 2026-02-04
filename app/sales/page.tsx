"use client";

import { useState } from "react";
import { employees, products, sales as mockSales, Sale,  } from "@/lib/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Form, FieldConfig } from "@/components/common/Form";
import {
  Search,
  ShoppingCart,
  Edit,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

export default function SalesPage() {
  const [search, setSearch] = useState("");
  const [sales, setSales] = useState<Sale[]>(mockSales);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editSale, setEditSale] = useState<Sale | null>(null);

  // -----------------------------
  // Filter sales by employee or product name
  // -----------------------------
  const filteredSales = sales.filter(
    (s) =>
      s.employeeName.toLowerCase().includes(search.toLowerCase()) ||
      s.products.some((p) => p.productName.toLowerCase().includes(search.toLowerCase()))
  );

  // -----------------------------
  // Form fields for single product at a time (can extend to multi-product later)
  // -----------------------------
  const saleFormFields: FieldConfig[] = [
    {
      name: "employeeId",
      label: "Employee",
      type: "select",
      required: true,
      options: employees.map((e) => ({ value: e.id.toString(), label: e.name })),
    },
    {
      name: "productId",
      label: "Product",
      type: "select",
      required: true,
      options: products.map((p) => ({ value: p.id.toString(), label: p.name })),
    },
    { name: "quantity", label: "Quantity", type: "number", required: true },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      options: [
        { value: "completed", label: "Completed" },
        { value: "pending", label: "Pending" },
        { value: "cancelled", label: "Cancelled" },
      ],
    },
  ];

  // -----------------------------
  // Helpers
  // -----------------------------
  const formatCurrency = (value: number) => `KES ${value.toLocaleString()}`;

  const getSaleTotal = (sale: Sale) =>
    sale.products.reduce((sum, p) => sum + p.sellingValue * p.quantity, 0);

  const getCommissionTotal = (sale: Sale) =>
    sale.products.reduce((sum, p) => sum + p.commission * p.quantity, 0);

  // -----------------------------
  // Handlers
  // -----------------------------
  const handleAddSale = (data: Record<string, string>) => {
    const employee = employees.find((e) => e.id === Number(data.employeeId));
    const product = products.find((p) => p.id === Number(data.productId));
    const quantity = Number(data.quantity);

    if (!employee || !product) return;

    const costValue = product.costPrice * quantity;
    const sellingValue = product.sellingPrice * quantity;
    const profit = sellingValue - costValue;
    const commission = profit * (employee.commissionRate / 100);

    const newSale: Sale = {
      id: sales.length + 1,
      employeeId: employee.id,
      employeeName: employee.name,
      products: [
        {
          productId: product.id,
          productName: product.name,
          quantity,
          costValue,
          sellingValue,
          profit,
          commission,
        },
      ],
      date: new Date().toISOString().split("T")[0],
      status: data.status as "completed" | "pending" | "cancelled",
    };

    setSales([newSale, ...sales]);
    setIsAddOpen(false);
    toast.success("Sale added successfully");
  };

  const handleEditSale = (data: Record<string, string>) => {
    if (!editSale) return;

    const employee = employees.find((e) => e.id === Number(data.employeeId));
    const product = products.find((p) => p.id === Number(data.productId));
    const quantity = Number(data.quantity);

    if (!employee || !product) return;

    const costValue = product.costPrice * quantity;
    const sellingValue = product.sellingPrice * quantity;
    const profit = sellingValue - costValue;
    const commission = profit * (employee.commissionRate / 100);

    setSales(
      sales.map((s) =>
        s.id === editSale.id
          ? {
              ...s,
              employeeId: employee.id,
              employeeName: employee.name,
              products: [
                {
                  productId: product.id,
                  productName: product.name,
                  quantity,
                  costValue,
                  sellingValue,
                  profit,
                  commission,
                },
              ],
              status: data.status as "completed" | "pending" | "cancelled",
            }
          : s
      )
    );

    setEditSale(null);
    toast.success("Sale updated successfully");
  };

  const handleDeleteSale = (id: number) => {
    setSales(sales.filter((s) => s.id !== id));
    toast.success(`Sale #${id} deleted successfully`);
  };

  // -----------------------------
  // Render
  // -----------------------------
  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search by employee or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 w-full sm:w-auto">
              <ShoppingCart className="h-4 w-4" />
              Add Sale
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Sale</DialogTitle>
              <DialogDescription>Record a new sales transaction</DialogDescription>
            </DialogHeader>

            <Form fields={saleFormFields} onSubmit={handleAddSale} submitLabel="Add Sale" />
          </DialogContent>
        </Dialog>
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block">
        <Card className="border-0 shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Products</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Selling Value</TableHead>
                  <TableHead>Profit</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSales.length ? (
                  filteredSales.map((sale: Sale) => (
                    <TableRow key={sale.id}>
                      <TableCell className="font-medium">#{sale.id}</TableCell>
                      <TableCell>{sale.date}</TableCell>
                      <TableCell>{sale.employeeName}</TableCell>
                      <TableCell>{sale.products.map((p) => p.productName).join(", ")}</TableCell>
                      <TableCell>{sale.products.reduce((sum, p) => sum + p.quantity, 0)}</TableCell>
                      <TableCell>{formatCurrency(getSaleTotal(sale))}</TableCell>
                      <TableCell className="text-success font-medium">{formatCurrency(getSaleTotal(sale) - sale.products.reduce((sum, p) => sum + p.costValue, 0))}</TableCell>
                      <TableCell className="text-yellow-600 font-medium">{formatCurrency(getCommissionTotal(sale))}</TableCell>
                      <TableCell>
                        <Badge variant={sale.status}>{sale.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right flex justify-end gap-2">
                        <Dialog open={editSale?.id === sale.id} onOpenChange={() => setEditSale(null)}>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="ghost" onClick={() => setEditSale(sale)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>

                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle>Edit Sale</DialogTitle>
                              <DialogDescription>Update sale information</DialogDescription>
                            </DialogHeader>

                            <Form
                              fields={saleFormFields}
                              initialData={{
                                employeeId: sale.employeeId.toString(),
                                productId: sale.products[0].productId.toString(),
                                quantity: sale.products[0].quantity.toString(),
                                status: sale.status,
                              }}
                              onSubmit={handleEditSale}
                              submitLabel="Update Sale"
                            />
                          </DialogContent>
                        </Dialog>

                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive/80"
                          onClick={() => handleDeleteSale(sale.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                      No sales found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
}
