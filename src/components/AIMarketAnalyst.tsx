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
    <Card className="relative overflow-hidden backdrop-blur-lg bg-white/60 dark:bg-background/60 shadow-xl rounded-xl transition-transform duration-300 hover:scale-102 hover:shadow-2xl group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 pointer-events-none animate-pulse" />
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-lg font-bold tracking-tight animate-gradient bg-gradient-to-r from-primary via-accent to-primary/60 bg-clip-text text-transparent">
              <div className="p-2 bg-primary/20 rounded-lg shadow">
                <Brain className="h-5 w-5 text-primary animate-bounce" />
              </div>
              AI Market Analyst
              <span className="ml-2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">AI Insight</span>
            </CardTitle>
            <CardDescription>
              <span className="font-medium">AI-powered market sentiment and projections</span>
            </CardDescription>
          </div>
          <Button
            onClick={fetchAnalysis}
            disabled={isLoading}
            size="sm"
            className="gap-2 rounded-full shadow"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'Analyzing...' : 'Generate'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {analysis ? (
          <div className="prose prose-sm dark:prose-invert max-w-none animate-fade-in">
            <p className="text-foreground leading-relaxed">{analysis}</p>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-muted-foreground p-4 bg-muted/30 rounded-lg animate-fade-in">
            <AlertCircle className="h-5 w-5 flex-shrink-0 animate-pulse" />
            <p className="text-sm">
              Click "Generate" to get AI-powered market insights and projections for the MASI index.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AIMarketAnalyst;
