import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Security {
  ticker: string;
  name: string;
  price: number;
  volume: number;
  change: number;
}

// MSE Listed Securities with mock data
const SECURITIES: Security[] = [
  { ticker: "AIRTEL", name: "Airtel Malawi Plc", price: 245.50, volume: 12500, change: 2.3 },
  { ticker: "BHL", name: "Blantyre Hotels Limited", price: 189.00, volume: 8200, change: -1.2 },
  { ticker: "FDHB", name: "FDH Bank Plc", price: 567.25, volume: 15600, change: 3.7 },
  { ticker: "FMBCH", name: "FMB Capital Holdings Plc", price: 423.80, volume: 22100, change: 1.8 },
  { ticker: "ICON", name: "Icon Properties Plc", price: 312.50, volume: 5400, change: -0.5 },
  { ticker: "ILLOVO", name: "Illovo Sugar Limited", price: 678.90, volume: 18900, change: 4.2 },
  { ticker: "MPICO", name: "Malawi Property Investment Company", price: 298.30, volume: 7800, change: 0.9 },
  { ticker: "NBM", name: "National Bank of Malawi", price: 512.40, volume: 19500, change: -2.1 },
  { ticker: "NBS", name: "NBS Bank Limited", price: 445.60, volume: 14200, change: 1.5 },
  { ticker: "NICO", name: "National Insurance Company Holdings", price: 389.20, volume: 10300, change: 2.8 },
  { ticker: "NITL", name: "National Investment Trust Limited", price: 267.80, volume: 6900, change: -1.8 },
  { ticker: "OMU", name: "Old Mutual Limited", price: 534.50, volume: 16700, change: 3.2 },
  { ticker: "PCL", name: "Press Corporation Limited", price: 623.10, volume: 21400, change: 1.4 },
  { ticker: "STANDARD", name: "Standard Bank Malawi Limited", price: 489.70, volume: 13800, change: -0.7 },
  { ticker: "SUNBIRD", name: "Sunbird Tourism Limited", price: 156.20, volume: 4500, change: -2.5 },
  { ticker: "TNM", name: "Telekom Networks Malawi Limited", price: 378.90, volume: 11200, change: 2.1 },
];

const MarketDataTable = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSecurities = SECURITIES.filter(
    (security) =>
      security.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      security.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card className="p-6 backdrop-blur-xl bg-card/90 border-primary/20 shadow-2xl rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="relative space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Listed Securities
            <span className="ml-3 text-xs font-normal text-primary/60 group-hover:text-primary transition-colors">AI-Powered</span>
          </h2>
          <div className="relative w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
            <Input
              placeholder="Search ticker or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-full bg-input/50 border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-primary/20 overflow-hidden shadow-lg bg-card/50 backdrop-blur">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 border-b border-primary/20 hover:bg-gradient-to-r">
                <TableHead className="text-foreground font-semibold">Ticker</TableHead>
                <TableHead className="text-foreground font-semibold">Company Name</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Price (MWK)</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Volume</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Change %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSecurities.map((security) => (
                <TableRow key={security.ticker} className="border-b border-primary/10 hover:bg-primary/10 transition-all duration-200 group/row">
                  <TableCell className="font-bold text-primary group-hover/row:text-accent transition-colors">{security.ticker}</TableCell>
                  <TableCell className="group-hover/row:text-foreground/90">{security.name}</TableCell>
                  <TableCell className="text-right font-mono text-foreground/90">{security.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono text-muted-foreground">{security.volume.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className={`flex items-center justify-end gap-2 ${security.change >= 0 ? 'text-success' : 'text-secondary'} font-bold transition-all duration-300 group-hover/row:scale-110`}>
                      {security.change >= 0 ? (
                        <TrendingUp className="h-5 w-5" />
                      ) : (
                        <TrendingDown className="h-5 w-5" />
                      )}
                      <span className="font-mono text-lg">
                        {security.change >= 0 ? '+' : ''}{security.change.toFixed(1)}%
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  );
};

export default MarketDataTable;
