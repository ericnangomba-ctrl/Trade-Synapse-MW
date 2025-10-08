import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { toast } from "sonner";
import IndexCards from "@/components/IndexCards";
import MarketDataTable from "@/components/MarketDataTable";
import AIMarketAnalyst from "@/components/AIMarketAnalyst";
import BrokerDirectory from "@/components/BrokerDirectory";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import type { User } from "@supabase/supabase-js";
import { useTheme } from "next-themes";

const Dashboard = () => {
  // Theme switcher logic
  const { theme, setTheme } = useTheme();
  const themeOptions = [
    { value: 'system', label: 'System' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'warm', label: 'Warm' },
    { value: 'wallstreet', label: 'Wall Street' },
  ];
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      setIsLoading(false);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'SIGNED_OUT') {
          navigate("/auth");
        } else if (session) {
          setUser(session.user);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Error signing out");
    } else {
      toast.success("Signed out successfully");
      navigate("/auth");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="animate-pulse">
            <div className="h-12 w-12 bg-primary/20 rounded-full mx-auto" />
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header - AI-Inspired Modern Design */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/90 backdrop-blur-2xl shadow-2xl shadow-primary/10">
        <div className="container flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                  <Menu className="h-6 w-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-card/95 backdrop-blur-xl border-primary/20">
                <nav className="flex flex-col gap-6 mt-10">
                  <Button variant="ghost" className="justify-start text-lg font-semibold hover:bg-primary/10 hover:text-primary">
                    Dashboard
                  </Button>
                  <Button variant="ghost" className="justify-start text-lg font-semibold hover:bg-accent/10 hover:text-accent">
                    Market Data
                  </Button>
                  <Button variant="ghost" className="justify-start text-lg font-semibold hover:bg-secondary/10 hover:text-secondary">
                    Brokers
                  </Button>
                  <Button variant="ghost" className="justify-start text-lg font-semibold hover:bg-destructive/10 hover:text-destructive" onClick={handleSignOut}>
                    Sign Out
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-3xl font-extrabold text-transparent tracking-tight">
              Trade Synapse MW
            </span>
            <div className="ml-4 hidden lg:block">
              <div className="relative">
                <select
                  value={theme}
                  onChange={e => setTheme(e.target.value)}
                  className="rounded-xl px-4 py-2 text-sm font-semibold shadow-lg bg-card/90 border-2 border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 pr-10 text-foreground cursor-pointer hover:border-primary/50 transition-all"
                  aria-label="Select theme"
                >
                  {themeOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-base text-primary/80 hidden md:inline font-semibold">
              {user?.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="gap-2 hidden md:flex rounded-xl border-2 border-secondary/30 hover:border-secondary hover:bg-secondary/10 text-secondary font-semibold shadow-lg transition-all"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-10">
        <div className="space-y-10">
          {/* Welcome Section */}
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Market Overview
            </h2>
            <p className="text-lg text-foreground/70 font-medium">
              Real-time AI-powered data from the Malawi Stock Exchange
            </p>
          </div>

          {/* Index Cards */}
          <IndexCards />

          {/* AI Market Analyst */}
          <AIMarketAnalyst />

          {/* Market Data Table */}
          <MarketDataTable />

          {/* Broker Directory */}
          <BrokerDirectory />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/20 mt-20 bg-card/30 backdrop-blur">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-foreground/60 font-medium">
            © 2025 Trade Synapse MW • AI-Powered Real-time Market Intelligence for the Malawi Stock Exchange
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
