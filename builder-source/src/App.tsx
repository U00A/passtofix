import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./components/providers/ThemeProvider";
import { CartProvider } from "./contexts/CartContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Editor from "./pages/Editor";
import StorePage from "./pages/StorePage";
import CheckoutPage from "./pages/CheckoutPage";
import SetupWizard from "./pages/SetupWizard";
import NotFound from "./pages/NotFound";

// Admin Layout and Pages
import { AdminLayout } from "./components/layout/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminProducts from "./pages/admin/AdminProducts";
import ProductFormPage from "./pages/admin/ProductFormPage";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminCollections from "./pages/admin/AdminCollections";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminMarketing from "./pages/admin/AdminMarketing";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/editor" element={<Editor />} />
              <Route path="/setup" element={<SetupWizard />} />
              <Route path="/setup-wizard" element={<SetupWizard />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="products/new" element={<ProductFormPage />} />
                <Route path="products/:productId" element={<ProductFormPage />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="collections" element={<AdminCollections />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="marketing" element={<AdminMarketing />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="builder" element={<Editor />} />
              </Route>
              
              {/* Public Storefront Routes */}
              <Route path="/store/:slug" element={<StorePage />} />
              <Route path="/store/:slug/shop" element={<StorePage />} />
              <Route path="/store/:slug/about" element={<StorePage />} />
              <Route path="/store/:slug/contact" element={<StorePage />} />
              <Route path="/store/:slug/blog" element={<StorePage />} />
              <Route path="/store/:slug/checkout" element={<CheckoutPage />} />
              <Route path="/store/:slug/legal/terms" element={<StorePage />} />
              <Route path="/store/:slug/legal/privacy" element={<StorePage />} />
              <Route path="/store/:slug/legal/returns" element={<StorePage />} />
              
              {/* Customer Portal Routes (placeholders) */}
              <Route path="/store/:slug/account/*" element={<StorePage />} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
