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
    <Card className="relative overflow-hidden backdrop-blur-xl bg-card/90 border-2 border-primary/20 shadow-2xl rounded-2xl transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_50px_rgba(56,189,248,0.4)] group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/5 pointer-events-none" />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative">
        <CardTitle className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-primary/80">
          {title}
          <span className="ml-1 text-xs font-normal text-accent/60 opacity-0 group-hover:opacity-100 transition-opacity">AI</span>
        </CardTitle>
        <div className="p-3 bg-gradient-to-br from-primary/30 to-accent/20 rounded-xl shadow-lg border border-primary/30 group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </CardHeader>
      <CardContent className="relative">
        <div className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{value}</div>
        <div className={`flex items-center gap-2 text-base mt-2 ${isPositive ? 'text-success' : 'text-secondary'} font-bold transition-all duration-300 group-hover:scale-110`}>
          {isPositive ? (
            <TrendingUp className="h-5 w-5" />
          ) : (
            <TrendingDown className="h-5 w-5" />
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
