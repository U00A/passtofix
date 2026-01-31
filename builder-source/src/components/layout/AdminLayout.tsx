import { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { StorefrontProvider, useStorefrontContext } from '@/contexts/StorefrontContext';
import { Loader2 } from 'lucide-react';

const AdminLayoutContent = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const { storefront, loading: storefrontLoading } = useStorefrontContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    // Redirect to setup wizard if storefront not set up
    if (!storefrontLoading && storefront && !storefront.setup_completed) {
      navigate('/setup');
    }
  }, [storefront, storefrontLoading, navigate]);

  if (authLoading || storefrontLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        storeName={storefront?.name}
        storeSlug={storefront?.slug}
      />
      <div className="flex-1 flex flex-col">
        <AdminHeader />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export const AdminLayout = () => {
  return (
    <StorefrontProvider>
      <AdminLayoutContent />
    </StorefrontProvider>
  );
};
