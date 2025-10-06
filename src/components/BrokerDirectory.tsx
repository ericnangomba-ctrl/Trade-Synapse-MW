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
    <Card className="backdrop-blur-lg bg-white/60 dark:bg-background/60 shadow-xl rounded-xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight animate-gradient bg-gradient-to-r from-primary via-accent to-primary/60 bg-clip-text text-transparent">
          Licensed Brokers
          <span className="ml-2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">AI Directory</span>
        </CardTitle>
        <CardDescription>
          <span className="font-medium">Connect with MSE licensed brokerage firms</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          {brokers.map((broker) => (
            <Card key={broker.id} className="bg-card/50 backdrop-blur-lg shadow-lg rounded-lg transition-transform duration-300 hover:scale-102 hover:shadow-2xl group">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        {broker.name}
                        <span className="ml-1 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">AI Verified</span>
                      </h3>
                      {broker.experience_profile && (
                        <p className="text-sm text-muted-foreground">
                          {broker.experience_profile}
                        </p>
                      )}
                    </div>
                    {broker.average_rating > 0 && (
                      <div className="flex items-center gap-1 bg-primary/20 px-2 py-1 rounded-lg animate-pulse">
                        <Star className="h-4 w-4 text-primary fill-primary animate-bounce" />
                        <span className="text-sm font-semibold">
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
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Phone className="h-4 w-4 animate-pulse" />
                        <span>{broker.contact_phone}</span>
                      </div>
                    )}
                    {broker.contact_email && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Mail className="h-4 w-4 animate-pulse" />
                        <span>{broker.contact_email}</span>
                      </div>
                    )}
                  </div>

                  <Button className="w-full gap-2 rounded-full shadow" size="sm">
                    <ExternalLink className="h-4 w-4 animate-bounce" />
                    Access Broker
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
