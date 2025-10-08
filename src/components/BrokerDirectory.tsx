import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Phone, Mail, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Broker {
  id: string;
  name: string;
  contact_phone: string | null;
  contact_email: string | null;
  experience_profile: string | null;
  website_url: string | null;
  average_rating?: number;
  total_ratings?: number;
}

const BrokerDirectory = () => {
  const [brokers, setBrokers] = useState<Broker[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBrokers();
  }, []);

  const fetchBrokers = async () => {
    try {
      const { data: brokersData, error: brokersError } = await supabase
        .from('brokers')
        .select('*')
        .order('name');

      if (brokersError) throw brokersError;

      const { data: aggregatesData, error: aggregatesError } = await supabase
        .from('broker_aggregates')
        .select('*');

      if (aggregatesError) throw aggregatesError;

      const brokersWithRatings = (brokersData || []).map(broker => {
        const aggregate = (aggregatesData || []).find(agg => agg.broker_id === broker.id);
        return {
          ...broker,
          average_rating: aggregate?.average_rating || 0,
          total_ratings: aggregate?.total_ratings || 0,
        };
      });

      setBrokers(brokersWithRatings);
    } catch (error) {
      console.error('Error fetching brokers:', error);
      toast.error('Failed to load broker directory');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Card className="backdrop-blur-lg bg-white/60 dark:bg-background/60 shadow-xl rounded-xl animate-pulse">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">Loading brokers...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="backdrop-blur-xl bg-card/90 border-primary/20 shadow-2xl rounded-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5 pointer-events-none" />
      <CardHeader className="relative">
        <CardTitle className="text-2xl font-bold tracking-tight bg-gradient-to-r from-secondary via-accent to-primary bg-clip-text text-transparent">
          Licensed Brokers
          <span className="ml-3 text-xs font-normal text-secondary/60">AI-Verified Directory</span>
        </CardTitle>
        <CardDescription>
          <span className="font-medium text-foreground/70">Connect with MSE licensed brokerage firms</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="relative">
        <div className="grid gap-4">
          {brokers.map((broker) => (
            <Card key={broker.id} className="bg-card/70 backdrop-blur-lg border border-primary/20 shadow-lg rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,87,34,0.2)] hover:scale-[1.02] group/card">
              <CardContent className="p-5">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h3 className="font-bold text-xl flex items-center gap-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {broker.name}
                        <span className="text-xs text-primary/50 opacity-0 group-hover/card:opacity-100 transition-opacity">✓ Verified</span>
                      </h3>
                      {broker.experience_profile && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {broker.experience_profile}
                        </p>
                      )}
                    </div>
                    {broker.average_rating > 0 && (
                      <div className="flex items-center gap-2 bg-gradient-to-r from-accent/20 to-secondary/20 px-3 py-2 rounded-xl border border-accent/30 group-hover/card:border-accent/60 transition-all">
                        <Star className="h-5 w-5 text-accent fill-accent" />
                        <span className="text-base font-bold text-foreground">
                          {broker.average_rating.toFixed(1)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ({broker.total_ratings})
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    {broker.contact_phone && (
                      <div className="flex items-center gap-2 text-primary/80 bg-primary/10 px-3 py-1.5 rounded-lg">
                        <Phone className="h-4 w-4" />
                        <span className="font-medium">{broker.contact_phone}</span>
                      </div>
                    )}
                    {broker.contact_email && (
                      <div className="flex items-center gap-2 text-accent/80 bg-accent/10 px-3 py-1.5 rounded-lg">
                        <Mail className="h-4 w-4" />
                        <span className="font-medium">{broker.contact_email}</span>
                      </div>
                    )}
                  </div>

                  <Button 
                    className="w-full gap-2 rounded-xl h-11 bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-foreground font-semibold shadow-lg hover:shadow-xl transition-all" 
                    size="sm"
                    onClick={() => {
                      if (broker.website_url) {
                        window.open(broker.website_url, '_blank');
                      } else {
                        toast.error('Broker website not available');
                      }
                    }}
                  >
                    <ExternalLink className="h-5 w-5" />
                    Access Broker Platform
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default BrokerDirectory;
