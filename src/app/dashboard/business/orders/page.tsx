"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
        <p className="text-muted-foreground">
          Manage your customer orders and tracking.
        </p>
      </div>

      <Card className="flex flex-col items-center justify-center py-20 text-center">
        <div className="rounded-full bg-primary/10 p-6 mb-6">
          <ShoppingBag className="h-12 w-12 text-primary" />
        </div>
        <CardHeader>
          <CardTitle>No orders yet</CardTitle>
          <CardDescription>
            When customers buy from your shop, their orders will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-secondary-foreground/60 max-w-xs mx-auto">
            Make sure your storefront is published and you have items in your inventory to start receiving orders.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
