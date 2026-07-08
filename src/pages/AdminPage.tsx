import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { products as initialProducts, saveStoredProducts, Product } from "@/data/products";
import { addNotification } from "@/data/notifications";

// Mock Data Types
type Order = { id: string; user: string; total: number; status: string; payment: string; date: string };
type ReturnReq = { id: string; orderId: string; reason: string; status: string };
type Complaint = { id: string; user: string; issue: string; status: string; reply?: string };

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  
  // Mock State
  const [orders, setOrders] = useState<Order[]>([
    { id: "ORD-001", user: "john@example.com", total: 1250, status: "Pending", payment: "Unconfirmed", date: "2026-05-18" },
    { id: "ORD-002", user: "sarah@example.com", total: 450, status: "Shipped", payment: "Confirmed", date: "2026-05-19" },
  ]);
  
  const [returns, setReturns] = useState<ReturnReq[]>([
    { id: "RET-001", orderId: "ORD-001", reason: "Defective item", status: "Pending" }
  ]);
  
  const [complaints, setComplaints] = useState<Complaint[]>([
    { id: "CMP-001", user: "john@example.com", issue: "Delivery is delayed", status: "Open" }
  ]);
  
  // Product Form State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Sync products to local storage
  useEffect(() => {
    saveStoredProducts(products);
  }, [products]);

  // Product Handlers
  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success("Product deleted successfully");
  };

  const handleSaveProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProduct = {
      id: editingProduct ? editingProduct.id : Date.now(),
      name: formData.get("name") as string,
      price: Number(formData.get("price")),
      mrp: Number(formData.get("mrp")),
      category: formData.get("category") as string,
      inStock: formData.get("inStock") === "true",
      img: editingProduct?.img || "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg",
      rating: editingProduct?.rating || 4.5,
      reviews: editingProduct?.reviews || 0,
      badge: editingProduct?.badge || "New",
      tag: editingProduct?.tag || "Component",
      description: editingProduct?.description || "A new product",
      features: editingProduct?.features || ["Feature 1", "Feature 2"],
    };

    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? newProduct : p));
      toast.success("Product updated successfully");
    } else {
      setProducts([...products, newProduct]);
      toast.success("Product added successfully");
    }
    setIsProductModalOpen(false);
  };

  // Order Handlers
  const handleConfirmPayment = (id: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, payment: "Confirmed" } : o));
    addNotification({ type: 'payment', title: 'Payment Confirmed', message: `Your payment for order ${id} has been confirmed.` });
    toast.success(`Payment confirmed for ${id}. User notified.`);
  };

  const handleUpdateStatus = (id: string, status: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    addNotification({ type: 'shipping', title: `Order ${status}`, message: `Your order ${id} has been updated to ${status}.`, actionText: "Track Package" });
    toast.success(`Order ${id} status updated to ${status}. User notified.`);
  };

  // Return Handlers
  const handleReturnAction = (id: string, status: string) => {
    setReturns(returns.map(r => r.id === id ? { ...r, status } : r));
    addNotification({ type: 'refund', title: `Return ${status}`, message: `Your return request for ${id} was ${status}.` });
    toast.success(`Return request ${id} ${status}. User notified.`);
  };

  // Complaint Handlers
  const handleReplyComplaint = (id: string, reply: string) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status: "Resolved", reply } : c));
    addNotification({ type: 'support', title: 'Support Reply', message: `Admin replied to your complaint ${id}: ${reply}`, actionText: "View Reply" });
    toast.success(`Replied to complaint ${id}. User notified.`);
  };

  // Notification Handlers
  const handleSendNotification = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addNotification({ type: 'offer', title: formData.get("title") as string, message: formData.get("message") as string, actionText: "View Offer" });
    toast.success(`Notification sent to all users: ${formData.get("message")}`);
    e.currentTarget.reset();
  };

  return (
    <div className="container mx-auto py-10 px-4 mt-20">
      <h1 className="text-4xl font-bold mb-8 text-white">Admin Dashboard</h1>
      
      <Tabs defaultValue="products" className="w-full">
        <TabsList className="mb-8 flex flex-wrap gap-2 h-auto bg-black-surface">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="returns">Returns/Refunds</TabsTrigger>
          <TabsTrigger value="complaints">Complaints & Warranty</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        {/* PRODUCTS TAB */}
        <TabsContent value="products">
          <Card className="bg-black-surface border-cyan-glow/20 text-white">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Manage Products</CardTitle>
                <CardDescription>Add, update, or delete products.</CardDescription>
              </div>
              <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditingProduct(null)} className="bg-cyan-glow text-black hover:bg-cyan-glow/80">Add Product</Button>
                </DialogTrigger>
                <DialogContent className="bg-black-surface border-cyan-glow/20 text-white">
                  <DialogHeader>
                    <DialogTitle>{editingProduct ? "Edit Product" : "Add Product"}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSaveProduct} className="space-y-4">
                    <div>
                      <Label>Name</Label>
                      <Input name="name" defaultValue={editingProduct?.name} required className="bg-black border-white/10" />
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <Label>Price</Label>
                        <Input name="price" type="number" defaultValue={editingProduct?.price} required className="bg-black border-white/10" />
                      </div>
                      <div className="flex-1">
                        <Label>MRP</Label>
                        <Input name="mrp" type="number" defaultValue={editingProduct?.mrp} required className="bg-black border-white/10" />
                      </div>
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Input name="category" defaultValue={editingProduct?.category} required className="bg-black border-white/10" />
                    </div>
                    <div>
                      <Label>In Stock</Label>
                      <select name="inStock" defaultValue={String(editingProduct?.inStock ?? true)} className="w-full p-2 bg-black border border-white/10 rounded-md text-white">
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </select>
                    </div>
                    <Button type="submit" className="w-full bg-cyan-glow text-black hover:bg-cyan-glow/80">Save Product</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableHead className="text-white/60">ID</TableHead>
                    <TableHead className="text-white/60">Name</TableHead>
                    <TableHead className="text-white/60">Price</TableHead>
                    <TableHead className="text-white/60">Stock</TableHead>
                    <TableHead className="text-white/60 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.slice(0, 10).map((product) => (
                    <TableRow key={product.id} className="border-white/10 hover:bg-white/5">
                      <TableCell>{product.id}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>₹{product.price}</TableCell>
                      <TableCell>
                        <Badge variant={product.inStock ? "default" : "destructive"}>
                          {product.inStock ? "In Stock" : "Out of Stock"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button size="sm" variant="outline" className="border-cyan-glow text-cyan-glow hover:bg-cyan-glow/10" onClick={() => { setEditingProduct(product); setIsProductModalOpen(true); }}>Edit</Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDeleteProduct(product.id)}>Delete</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-white/50 text-sm mt-4 text-center">Showing top 10 products for brevity.</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ORDERS TAB */}
        <TabsContent value="orders">
          <Card className="bg-black-surface border-purple-glow/20 text-white">
            <CardHeader>
              <CardTitle>Manage Orders</CardTitle>
              <CardDescription>Confirm payments and update delivery status.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableHead className="text-white/60">Order ID</TableHead>
                    <TableHead className="text-white/60">User</TableHead>
                    <TableHead className="text-white/60">Total</TableHead>
                    <TableHead className="text-white/60">Payment</TableHead>
                    <TableHead className="text-white/60">Status</TableHead>
                    <TableHead className="text-white/60 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id} className="border-white/10 hover:bg-white/5">
                      <TableCell>{order.id}</TableCell>
                      <TableCell>{order.user}</TableCell>
                      <TableCell>₹{order.total}</TableCell>
                      <TableCell>
                        <Badge className={order.payment === "Confirmed" ? "bg-green-500" : "bg-yellow-500"}>{order.payment}</Badge>
                      </TableCell>
                      <TableCell>{order.status}</TableCell>
                      <TableCell className="text-right space-x-2">
                        {order.payment !== "Confirmed" && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-500 text-white" onClick={() => handleConfirmPayment(order.id)}>Confirm Pay</Button>
                        )}
                        {order.status !== "Shipped" && (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white" onClick={() => handleUpdateStatus(order.id, "Shipped")}>Mark Shipped</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* RETURNS TAB */}
        <TabsContent value="returns">
          <Card className="bg-black-surface border-orange-500/20 text-white">
            <CardHeader>
              <CardTitle>Returns & Refunds</CardTitle>
              <CardDescription>Manage user return and refund requests.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableHead className="text-white/60">Request ID</TableHead>
                    <TableHead className="text-white/60">Order ID</TableHead>
                    <TableHead className="text-white/60">Reason</TableHead>
                    <TableHead className="text-white/60">Status</TableHead>
                    <TableHead className="text-white/60 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {returns.map((req) => (
                    <TableRow key={req.id} className="border-white/10 hover:bg-white/5">
                      <TableCell>{req.id}</TableCell>
                      <TableCell>{req.orderId}</TableCell>
                      <TableCell>{req.reason}</TableCell>
                      <TableCell><Badge variant="outline" className="text-white border-white/20">{req.status}</Badge></TableCell>
                      <TableCell className="text-right space-x-2">
                        {req.status === "Pending" && (
                          <>
                            <Button size="sm" className="bg-green-600 hover:bg-green-500 text-white" onClick={() => handleReturnAction(req.id, "Approved")}>Approve</Button>
                            <Button size="sm" variant="destructive" onClick={() => handleReturnAction(req.id, "Rejected")}>Reject</Button>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* COMPLAINTS TAB */}
        <TabsContent value="complaints">
          <Card className="bg-black-surface border-red-500/20 text-white">
            <CardHeader>
              <CardTitle>Complaints & Warranty Claims</CardTitle>
              <CardDescription>Reply to user complaints and verify warranty claims.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complaints.map((comp) => (
                  <div key={comp.id} className="p-4 border border-white/10 rounded-lg bg-black">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-lg">{comp.id} - {comp.user}</h4>
                        <p className="text-white/70">{comp.issue}</p>
                      </div>
                      <Badge variant="outline" className="text-white border-white/20">{comp.status}</Badge>
                    </div>
                    {comp.status === "Open" ? (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        handleReplyComplaint(comp.id, formData.get("reply") as string);
                      }} className="mt-4 flex gap-2">
                        <Input name="reply" placeholder="Type your reply to the user..." className="bg-black border-white/10" required />
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white">Reply & Resolve</Button>
                      </form>
                    ) : (
                      <div className="mt-4 p-3 bg-white/5 rounded border border-white/10">
                        <p className="text-sm font-semibold text-cyan-glow">Your Reply:</p>
                        <p className="text-white/80">{comp.reply}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* NOTIFICATIONS TAB */}
        <TabsContent value="notifications">
          <Card className="bg-black-surface border-green-500/20 text-white">
            <CardHeader>
              <CardTitle>Send Notifications & Offers</CardTitle>
              <CardDescription>Broadcast messages, offers, and notifications to users.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendNotification} className="space-y-4 max-w-md">
                <div>
                  <Label>Notification Title</Label>
                  <Input name="title" placeholder="e.g. Flash Sale!" className="bg-black border-white/10" required />
                </div>
                <div>
                  <Label>Message</Label>
                  <Input name="message" placeholder="Type the notification message..." className="bg-black border-white/10" required />
                </div>
                <div>
                  <Label>Target Audience</Label>
                  <select name="audience" className="w-full p-2 bg-black border border-white/10 rounded-md text-white mt-1">
                    <option value="all">All Users</option>
                    <option value="newsletter">Newsletter Subscribers</option>
                    <option value="recent">Recent Buyers</option>
                  </select>
                </div>
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white">Send Notification</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
