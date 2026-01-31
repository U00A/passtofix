import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GlowButton } from '@/components/ui/glow-button';
import { Card, CardContent } from '@/components/ui/card';
import { GradientText } from '@/components/ui/gradient-text';
import { AnimatedBackground } from '@/components/ui/animated-background';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { 
  Store, 
  Palette, 
  Zap, 
  Globe, 
  Shield, 
  Sparkles,
  ArrowRight,
  Check,
  Star,
  ChevronRight
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: Palette,
      title: 'Beautiful Templates',
      description: 'Choose from 15+ professionally designed templates that make your store stand out.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized for speed with instant page loads and smooth animations.',
    },
    {
      icon: Globe,
      title: 'Multi-Language',
      description: 'Full RTL support for Arabic with seamless language switching.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee.',
    },
  ];

  const benefits = [
    'No coding required',
    'Mobile responsive',
    'SEO optimized',
    'Analytics built-in',
    '24/7 support',
    'Free SSL certificate',
  ];

  return (
    <AnimatedBackground variant="aurora" className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b backdrop-blur-xl bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-shadow">
              <Store className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">
              <GradientText variant="accent">Storefront</GradientText>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost" className="hidden sm:flex">Sign In</Button>
            </Link>
            <Link to="/auth">
              <GlowButton size="sm">
                Get Started
                <ArrowRight className="h-4 w-4 ml-1" />
              </GlowButton>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8 animate-fade-up">
              <Sparkles className="h-4 w-4 text-violet-500" />
              <span className="text-sm font-medium text-violet-600 dark:text-violet-400">
                New: AI-Powered Store Builder
              </span>
              <ChevronRight className="h-4 w-4 text-violet-500" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-up stagger-1">
              Build Your Dream
              <br />
              <GradientText variant="accent" animate className="inline-block mt-2">
                Online Store
              </GradientText>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up stagger-2">
              Create stunning e-commerce experiences in minutes. No coding required. 
              Beautiful templates, powerful features, and seamless Arabic support.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up stagger-3">
              <Link to="/auth">
                <GlowButton size="lg" shimmer className="text-base px-8">
                  Start Building Free
                  <ArrowRight className="h-5 w-5 ml-2" />
                </GlowButton>
              </Link>
              <Link to="/auth">
                <Button variant="outline" size="lg" className="text-base px-8">
                  View Templates
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-up stagger-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2">4.9/5 rating</span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-border" />
              <span>Trusted by 10,000+ merchants</span>
              <div className="hidden sm:block h-4 w-px bg-border" />
              <span>99.9% uptime</span>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/2 left-4 w-72 h-72 bg-violet-500/30 rounded-full blur-3xl animate-float -z-10" />
        <div className="absolute bottom-0 right-4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-float-slow -z-10" />
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to <GradientText variant="accent">Succeed</GradientText>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help you build, launch, and grow your online business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <SpotlightCard 
                key={feature.title}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-400">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent -z-10" />
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Launch Your Store in
                <br />
                <GradientText variant="accent">Minutes, Not Weeks</GradientText>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Skip the complexity. Our intuitive builder makes it easy to create a professional 
                storefront without any technical knowledge.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20">
                      <Check className="h-4 w-4 text-emerald-600" />
                    </div>
                    <span className="text-sm font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link to="/auth">
                  <GlowButton size="lg">
                    Start Your Free Trial
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </GlowButton>
                </Link>
              </div>
            </div>

            <div className="relative">
              <Card variant="gradient-border" className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-violet-500/10 via-fuchsia-500/10 to-cyan-500/10 flex items-center justify-center">
                    <div className="text-center p-8">
                      <Store className="h-16 w-16 text-violet-500 mx-auto mb-4 animate-bounce-subtle" />
                      <p className="text-muted-foreground">Interactive Demo Coming Soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 p-4 rounded-xl bg-background/80 backdrop-blur-sm border shadow-elevated animate-float">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-sm font-medium">Store Online</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 p-4 rounded-xl bg-background/80 backdrop-blur-sm border shadow-elevated animate-float-slow">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium">99ms load time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <Card variant="glass" className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
            <CardContent className="relative z-10 py-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to <GradientText variant="accent">Get Started?</GradientText>
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                Join thousands of successful merchants who chose our platform to grow their business.
              </p>
              <Link to="/auth">
                <GlowButton size="lg" shimmer>
                  Create Your Store Now
                  <ArrowRight className="h-5 w-5 ml-2" />
                </GlowButton>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 backdrop-blur-sm bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600">
                <Store className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold">Storefront Builder</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Storefront. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </AnimatedBackground>
  );
};

export default Index;
