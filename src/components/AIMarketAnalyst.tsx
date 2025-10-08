import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, RefreshCw, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const AIMarketAnalyst = () => {
  const [analysis, setAnalysis] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchAnalysis = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('market-analysis');

      if (error) {
        console.error('Error fetching analysis:', error);
        if (error.message.includes('429')) {
          toast.error('Rate limit exceeded. Please try again later.');
        } else if (error.message.includes('402')) {
          toast.error('Payment required. Please add credits to continue.');
        } else {
          toast.error('Failed to fetch market analysis');
        }
        return;
      }

      if (data?.analysis) {
        setAnalysis(data.analysis);
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('An error occurred while fetching analysis');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="relative overflow-hidden backdrop-blur-xl bg-card/90 border-2 border-primary/20 shadow-2xl rounded-2xl transition-all duration-300 hover:shadow-[0_0_50px_rgba(56,189,248,0.4)] group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/5 pointer-events-none" />
      <CardHeader className="relative">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <CardTitle className="flex items-center gap-3 text-2xl font-extrabold tracking-tight">
              <div className="p-3 bg-gradient-to-br from-primary/30 to-accent/20 rounded-xl shadow-lg border border-primary/30">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                AI Market Analyst
              </span>
              <span className="text-xs font-normal text-accent/60 group-hover:text-accent transition-colors">Powered by AI</span>
            </CardTitle>
            <CardDescription className="text-base">
              <span className="font-semibold text-foreground/70">Real-time market intelligence and projections</span>
            </CardDescription>
          </div>
          <Button
            onClick={fetchAnalysis}
            disabled={isLoading}
            size="lg"
            className="gap-2 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all font-bold"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'Analyzing...' : 'Generate'}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="relative">
        {analysis ? (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/15 via-accent/10 to-secondary/10 border-2 border-primary/30 shadow-xl animate-fade-in backdrop-blur-sm">
            <p className="text-foreground/95 leading-relaxed text-base">{analysis}</p>
          </div>
        ) : (
          <div className="flex items-center gap-4 text-muted-foreground p-6 bg-muted/30 rounded-2xl border border-primary/20 animate-fade-in">
            <AlertCircle className="h-6 w-6 flex-shrink-0 text-primary" />
            <p className="text-base font-medium">
              Click "Generate" to get AI-powered market insights and projections for the MASI index.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AIMarketAnalyst;
