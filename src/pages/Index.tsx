import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TrendingUp, BarChart3, Users, Shield } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await (await import("@/integrations/supabase/client")).supabase.auth.getSession();
      if (session) {
        navigate("/dashboard");
      }
    };
    checkAuth();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="container relative mx-auto px-4 py-24">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Professional Trading Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Trade Synapse <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">MW</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your definitive portal to the Malawi Stock Exchange. Access real-time market data, 
              AI-powered insights, and connect with licensed brokers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" onClick={() => navigate("/auth")} className="gap-2">
                Get Started
                <TrendingUp className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/auth")}>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4 p-6 rounded-lg border bg-card">
            <div className="p-3 bg-primary/20 rounded-lg w-fit">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Real-Time Data</h3>
            <p className="text-muted-foreground">
              Access live market data for all MSE listed securities with instant updates and comprehensive analytics.
            </p>
          </div>

          <div className="space-y-4 p-6 rounded-lg border bg-card">
            <div className="p-3 bg-primary/20 rounded-lg w-fit">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold">AI-Powered Insights</h3>
            <p className="text-muted-foreground">
              Get intelligent market analysis and projections powered by advanced AI technology.
            </p>
          </div>

          <div className="space-y-4 p-6 rounded-lg border bg-card">
            <div className="p-3 bg-primary/20 rounded-lg w-fit">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Licensed Brokers</h3>
            <p className="text-muted-foreground">
              Connect directly with MSE licensed brokers for seamless trading execution.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24">
        <div className="max-w-3xl mx-auto text-center space-y-8 p-12 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border">
          <h2 className="text-4xl font-bold">Ready to Start Trading?</h2>
          <p className="text-xl text-muted-foreground">
            Join Trade Synapse MW today and access professional-grade tools for the Malawi Stock Exchange.
          </p>
          <Button size="lg" onClick={() => navigate("/auth")} className="gap-2">
            Create Account
            <TrendingUp className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 Trade Synapse MW. Professional trading platform for the Malawi Stock Exchange.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
