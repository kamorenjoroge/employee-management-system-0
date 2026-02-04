"use client";

import { useState } from "react";
import { products as mockProducts, Product } from "@/lib/mockData";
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
import { Form } from "@/components/common/Form";
import { Search, PackagePlus, Edit, Trash2, Package, Tag, DollarSign, Hash } from "lucide-react";
import { toast } from "sonner";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  // Filter products by name
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Add product handler
  const handleAddProduct = (data: Record<string, string>) => {
    const newProduct: Product = {
      id: products.length + 1,
      name: data.name,
      costPrice: parseFloat(data.costPrice),
      sellingPrice: parseFloat(data.sellingPrice),
      quantity: parseInt(data.quantity),
      status: data.status as "in-stock" | "out-of-stock" | "low-stock",
    };

    setProducts([newProduct, ...products]);
    setIsAddOpen(false);
    toast.success("Product added successfully");
  };

  // Edit product handler
  const handleEditProduct = (data: Record<string, string>) => {
    if (!editProduct) return;

    const updatedProducts = products.map((p) =>
      p.id === editProduct.id
        ? {
            ...p,
            name: data.name,
            costPrice: parseFloat(data.costPrice),
            sellingPrice: parseFloat(data.sellingPrice),
            quantity: parseInt(data.quantity),
            status: data.status as "in-stock" | "out-of-stock" | "low-stock",
          }
        : p
    );

    setProducts(updatedProducts);
    setEditProduct(null);
    toast.success("Product updated successfully");
  };

  // Delete product handler
  const handleDeleteProduct = (id: number, name: string) => {
    setProducts(products.filter((p) => p.id !== id));
    toast.success(`${name} deleted successfully`);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls: Search + Add */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Search bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search by name or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Add Product button */}
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 w-full sm:w-auto">
              <PackagePlus className="h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>
                Fill in the product details below
              </DialogDescription>
            </DialogHeader>

            <Form
              fields={[
                { 
                  name: "name", 
                  label: "Product Name", 
                  type: "text", 
                  required: true 
                },
                { 
                  name: "costPrice", 
                  label: "Cost Price (KES)", 
                  type: "number", 
                  required: true 
                },
                { 
                  name: "sellingPrice", 
                  label: "Selling Price (KES)", 
                  type: "number", 
                  required: true 
                },
                { 
                  name: "quantity", 
                  label: "Quantity", 
                  type: "number", 
                  required: true 
                },
                {
                  name: "status",
                  label: "Status",
                  type: "select",
                  required: true,
                  options: [
                    { value: "in-stock", label: "In Stock" },
                    { value: "low-stock", label: "Low Stock" },
                    { value: "out-of-stock", label: "Out of Stock" },
                  ],
                },
              ]}
              onSubmit={handleAddProduct}
              submitLabel="Add Product"
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Mobile View - Card Layout */}
      <div className="sm:hidden space-y-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Card key={product.id} className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-base">{product.name}</h3>
                  {product.name && (
                    <div className="flex items-center gap-1 mt-1">
                      <Tag className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{product.name}</span>
                    </div>
                  )}
                </div>
                <div>
                  <Badge
                    variant={
                      product.status === "in-stock"
                        ? "default"
                        : product.status === "low-stock"
                        ? "secondary"
                        : "destructive"
                    }
                    className={
                      product.status === "in-stock"
                        ? "bg-success text-white"
                        : product.status === "low-stock"
                        ? "bg-warning text-white"
                        : "bg-destructive text-white"
                    }
                  >
                    {product.status}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Cost</div>
                      <div className="font-medium">KES {product.costPrice.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Quantity</div>
                      <div className="font-medium">{product.quantity}</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <div>
                      <div className="text-xs text-gray-500">Selling Price</div>
                      <div className="font-medium text-success">KES {product.sellingPrice.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-blue-500" />
                    <div>
                      <div className="text-xs text-gray-500">Profit</div>
                      <div className="font-medium text-blue-600">
                        KES {(product.sellingPrice - product.costPrice).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Dialog
                  open={editProduct?.id === product.id}
                  onOpenChange={(open) => !open && setEditProduct(null)}
                >
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 px-3"
                      onClick={() => setEditProduct(product)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>

                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Edit Product</DialogTitle>
                      <DialogDescription>
                        Update product information
                      </DialogDescription>
                    </DialogHeader>

                    <Form
                      fields={[
                        { 
                          name: "name", 
                          label: "Product Name", 
                          type: "text", 
                          required: true 
                        },
                        { 
                          name: "costPrice", 
                          label: "Cost Price (KES)", 
                          type: "number", 
                          required: true 
                        },
                        { 
                          name: "sellingPrice", 
                          label: "Selling Price (KES)", 
                          type: "number", 
                          required: true 
                        },
                        { 
                          name: "quantity", 
                          label: "Quantity", 
                          type: "number", 
                          required: true 
                        },
                        { 
                          name: "name", 
                          label: "name", 
                          type: "text", 
                          required: true 
                        },
                        {
                          name: "status",
                          label: "Status",
                          type: "select",
                          required: true,
                          options: [
                            { value: "in-stock", label: "In Stock" },
                            { value: "low-stock", label: "Low Stock" },
                            { value: "out-of-stock", label: "Out of Stock" },
                          ],
                        },
                      ]}
                      initialData={editProduct || {}}
                      onSubmit={handleEditProduct}
                      submitLabel="Update Product"
                    />
                  </DialogContent>
                </Dialog>

                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 px-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => handleDeleteProduct(product.id, product.name)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-500">No products found</p>
          </Card>
        )}
      </div>

      {/* Desktop View - Table Layout */}
      <div className="hidden sm:block">
        <Card className="border-0 shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>name</TableHead>
                  <TableHead>Cost Price</TableHead>
                  <TableHead>Selling Price</TableHead>
                  <TableHead>Profit</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.name || "-"}</TableCell>
                      <TableCell>KES {product.costPrice.toLocaleString()}</TableCell>
                      <TableCell className="font-medium">
                        KES {product.sellingPrice.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-success font-medium">
                        KES {(product.sellingPrice - product.costPrice).toLocaleString()}
                      </TableCell>
                      <TableCell>{product.quantity}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            product.status === "in-stock"
                              ? "default"
                              : product.status === "low-stock"
                              ? "secondary"
                              : "destructive"
                          }
                          className={
                            product.status === "in-stock"
                              ? "bg-success text-white"
                              : product.status === "low-stock"
                              ? "bg-warning text-white"
                              : "bg-destructive text-white"
                          }
                        >
                          {product.status.replace("-", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Dialog
                            open={editProduct?.id === product.id}
                            onOpenChange={(open) => !open && setEditProduct(null)}
                          >
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setEditProduct(product)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>

                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Edit Product</DialogTitle>
                                <DialogDescription>
                                  Update product information
                                </DialogDescription>
                              </DialogHeader>

                              <Form
                                fields={[
                                  { 
                                    name: "name", 
                                    label: "Product Name", 
                                    type: "text", 
                                    required: true 
                                  },
                                  { 
                                    name: "costPrice", 
                                    label: "Cost Price (KES)", 
                                    type: "number", 
                                    required: true 
                                  },
                                  { 
                                    name: "sellingPrice", 
                                    label: "Selling Price (KES)", 
                                    type: "number", 
                                    required: true 
                                  },
                                  { 
                                    name: "quantity", 
                                    label: "Quantity", 
                                    type: "number", 
                                    required: true 
                                  },
                                  { 
                                    name: "name", 
                                    label: "name", 
                                    type: "text", 
                                    required: true 
                                  },
                                  {
                                    name: "status",
                                    label: "Status",
                                    type: "select",
                                    required: true,
                                    options: [
                                      { value: "in-stock", label: "In Stock" },
                                      { value: "low-stock", label: "Low Stock" },
                                      { value: "out-of-stock", label: "Out of Stock" },
                                    ],
                                  },
                                ]}
                                initialData={editProduct || {}}
                                onSubmit={handleEditProduct}
                                submitLabel="Update Product"
                              />
                            </DialogContent>
                          </Dialog>

                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDeleteProduct(product.id, product.name)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8">
                      <p className="text-gray-500">No products found</p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      {/* Summary Footer */}
      <div className="text-sm text-gray-500">
        Showing {filteredProducts.length} of {products.length} products
      </div>
    </div>
  );
}