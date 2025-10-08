import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Security {
  ticker: string;
  name: string;
  openPrice: number;
  closePrice: number;
  change: number;
  volume: number;
  turnover: number;
}

// MSE Listed Securities with mock data
const SECURITIES: Security[] = [
  { ticker: "AIRTEL", name: "Airtel Malawi Plc", openPrice: 240.00, closePrice: 245.50, volume: 12500, change: 2.3, turnover: 3068750 },
  { ticker: "BHL", name: "Blantyre Hotels Limited", openPrice: 191.30, closePrice: 189.00, volume: 8200, change: -1.2, turnover: 1549800 },
  { ticker: "FDHB", name: "FDH Bank Plc", openPrice: 547.00, closePrice: 567.25, volume: 15600, change: 3.7, turnover: 8849100 },
  { ticker: "FMBCH", name: "FMB Capital Holdings Plc", openPrice: 416.30, closePrice: 423.80, volume: 22100, change: 1.8, turnover: 9365980 },
  { ticker: "ICON", name: "Icon Properties Plc", openPrice: 314.07, closePrice: 312.50, volume: 5400, change: -0.5, turnover: 1687500 },
  { ticker: "ILLOVO", name: "Illovo Sugar Limited", openPrice: 651.50, closePrice: 678.90, volume: 18900, change: 4.2, turnover: 12831210 },
  { ticker: "MPICO", name: "Malawi Property Investment Company", openPrice: 295.62, closePrice: 298.30, volume: 7800, change: 0.9, turnover: 2326740 },
  { ticker: "NBM", name: "National Bank of Malawi", openPrice: 523.40, closePrice: 512.40, volume: 19500, change: -2.1, turnover: 9991800 },
  { ticker: "NBS", name: "NBS Bank Limited", openPrice: 438.99, closePrice: 445.60, volume: 14200, change: 1.5, turnover: 6327520 },
  { ticker: "NICO", name: "National Insurance Company Holdings", openPrice: 378.60, closePrice: 389.20, volume: 10300, change: 2.8, turnover: 4008760 },
  { ticker: "NITL", name: "National Investment Trust Limited", openPrice: 272.75, closePrice: 267.80, volume: 6900, change: -1.8, turnover: 1847820 },
  { ticker: "OMU", name: "Old Mutual Limited", openPrice: 517.85, closePrice: 534.50, volume: 16700, change: 3.2, turnover: 8926150 },
  { ticker: "PCL", name: "Press Corporation Limited", openPrice: 614.50, closePrice: 623.10, volume: 21400, change: 1.4, turnover: 13334340 },
  { ticker: "STANDARD", name: "Standard Bank Malawi Limited", openPrice: 493.14, closePrice: 489.70, volume: 13800, change: -0.7, turnover: 6757860 },
  { ticker: "SUNBIRD", name: "Sunbird Tourism Limited", openPrice: 160.25, closePrice: 156.20, volume: 4500, change: -2.5, turnover: 702900 },
  { ticker: "TNM", name: "Telekom Networks Malawi Limited", openPrice: 371.10, closePrice: 378.90, volume: 11200, change: 2.1, turnover: 4243680 },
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
                <TableHead className="text-right text-foreground font-semibold">Open Price (MK)</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Close Price (MK)</TableHead>
                <TableHead className="text-right text-foreground font-semibold">% Change</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Volume</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Turnover (MK)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSecurities.map((security) => (
                <TableRow key={security.ticker} className="border-b border-primary/10 hover:bg-primary/10 transition-all duration-200 group/row">
                  <TableCell className="font-bold text-primary group-hover/row:text-accent transition-colors">{security.ticker}</TableCell>
                  <TableCell className="group-hover/row:text-foreground/90">{security.name}</TableCell>
                  <TableCell className="text-right font-mono text-foreground/90">MK {security.openPrice.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono text-foreground/90">MK {security.closePrice.toFixed(2)}</TableCell>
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
                  <TableCell className="text-right font-mono text-muted-foreground">{security.volume.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono text-foreground/80">MK {security.turnover.toLocaleString()}</TableCell>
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
