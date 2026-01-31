import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useStorefront } from '@/hooks/useStorefront';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Palette, ExternalLink, LogOut, Store, Globe } from 'lucide-react';

const Dashboard = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const { storefront, loading: storefrontLoading } = useStorefront();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  // Redirect to setup wizard if storefront not set up
  useEffect(() => {
    if (!storefrontLoading && storefront && !storefront.setup_completed) {
      navigate('/setup');
    }
  }, [storefront, storefrontLoading, navigate]);

  // Redirect to admin dashboard if setup is complete
  useEffect(() => {
    if (!storefrontLoading && storefront?.setup_completed) {
      navigate('/admin/dashboard');
    }
  }, [storefront, storefrontLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  if (authLoading || storefrontLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Store className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">Storefront Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user.email}
            </span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">
            Manage your storefront and make it look amazing.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Design Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-2">
                <Palette className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Design My Store</CardTitle>
              <CardDescription>
                Open the visual editor to customize your storefront's layout, sections, and theme.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                onClick={() => navigate('/editor')}
              >
                Open Editor
              </Button>
            </CardContent>
          </Card>

          {/* Preview Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-2">
                <ExternalLink className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Preview Store</CardTitle>
              <CardDescription>
                See how your storefront looks to customers with the current draft.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => window.open(`/store/${storefront?.slug}?preview=true`, '_blank')}
                disabled={!storefront?.slug}
              >
                Preview Draft
              </Button>
            </CardContent>
          </Card>

          {/* Published Store Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-2">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Published Store</CardTitle>
              <CardDescription>
                {storefront?.is_published 
                  ? `Your store is live at /store/${storefront.slug}`
                  : 'Your store is not published yet. Design it and publish when ready!'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => window.open(`/store/${storefront?.slug}`, '_blank')}
                disabled={!storefront?.is_published}
              >
                {storefront?.is_published ? 'View Live Store' : 'Not Published'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Store Info */}
        {storefront && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-lg">Store Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-sm text-muted-foreground">Store Name</p>
                  <p className="font-medium">{storefront.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">URL Slug</p>
                  <p className="font-medium">/store/{storefront.slug}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="font-medium">
                    {storefront.is_published ? (
                      <span className="text-green-600">Published</span>
                    ) : (
                      <span className="text-yellow-600">Draft</span>
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Updated</p>
                  <p className="font-medium">
                    {new Date(storefront.updated_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
