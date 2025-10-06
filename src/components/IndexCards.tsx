import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity, Wallet } from "lucide-react";

interface IndexCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

const IndexCard = ({ title, value, change, icon }: IndexCardProps) => {
  const isPositive = change >= 0;
  return (
    <Card className="relative overflow-hidden backdrop-blur-lg bg-white/60 dark:bg-background/60 shadow-xl rounded-xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none animate-pulse" />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          {title}
          <span className="ml-1 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">AI Insight</span>
        </CardTitle>
        <div className="p-2 bg-primary/20 rounded-lg shadow">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight drop-shadow-lg">{value}</div>
        <div className={`flex items-center gap-1 text-sm mt-1 ${isPositive ? 'text-success' : 'text-destructive'} font-semibold transition-colors duration-300`}>
          {isPositive ? (
            <TrendingUp className="h-4 w-4 animate-bounce" />
          ) : (
            <TrendingDown className="h-4 w-4 animate-bounce" />
          )}
          <span>
            {isPositive ? '+' : ''}{change.toFixed(2)}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

const IndexCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <IndexCard
        title="MASI Index"
        value="12,456.78"
        change={2.34}
        icon={<Activity className="h-4 w-4 text-primary" />}
      />
      <IndexCard
        title="MASI Change"
        value="+284.50"
        change={2.34}
        icon={<TrendingUp className="h-4 w-4 text-primary" />}
      />
      <IndexCard
        title="YTD Change"
        value="15.67%"
        change={15.67}
        icon={<TrendingUp className="h-4 w-4 text-primary" />}
      />
      <IndexCard
        title="Market Cap"
        value="MWK 2.8T"
        change={3.12}
        icon={<Wallet className="h-4 w-4 text-primary" />}
      />
    </div>
  );
};

export default IndexCards;
