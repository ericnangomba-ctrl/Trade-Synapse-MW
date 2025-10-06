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
      {/* Header - Glassmorphism, Animated Gradient Logo, Theme Switcher */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl shadow-lg supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <nav className="flex flex-col gap-6 mt-10">
                  <Button variant="ghost" className="justify-start text-lg font-semibold">
                    Dashboard
                  </Button>
                  <Button variant="ghost" className="justify-start text-lg font-semibold">
                    Market Data
                  </Button>
                  <Button variant="ghost" className="justify-start text-lg font-semibold">
                    Brokers
                  </Button>
                  <Button variant="ghost" className="justify-start text-lg font-semibold" onClick={handleSignOut}>
                    Sign Out
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
            <span className="animate-gradient bg-gradient-to-r from-primary via-accent to-primary/60 bg-clip-text text-3xl font-extrabold text-transparent drop-shadow-lg tracking-tight">
              Trade Synapse MW
            </span>
            {/* Theme Switcher Placeholder */}
            <div className="ml-4">
              <div className="relative">
                <select
                  value={theme}
                  onChange={e => setTheme(e.target.value)}
                  className="rounded-full px-4 py-1 text-xs font-medium shadow bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary pr-8"
                  aria-label="Select theme"
                >
                  {themeOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none animate-spin text-primary">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeDasharray="60" strokeDashoffset="40"/></svg>
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-base text-muted-foreground hidden md:inline font-medium">
              {user?.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="gap-2 hidden md:flex rounded-full shadow"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Market Overview</h2>
            <p className="text-muted-foreground">
              Real-time data from the Malawi Stock Exchange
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
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 Trade Synapse MW. Real-time market data for the Malawi Stock Exchange.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
