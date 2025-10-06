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
    <Card className="p-8 backdrop-blur-lg bg-white/60 dark:bg-background/60 shadow-xl rounded-xl transition-transform duration-300 hover:scale-102 hover:shadow-2xl group">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight animate-gradient bg-gradient-to-r from-primary via-accent to-primary/60 bg-clip-text text-transparent">
            Listed Securities
            <span className="ml-2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">AI Table</span>
          </h2>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by ticker or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-full shadow"
            />
          </div>
        </div>

        <div className="rounded-xl border overflow-hidden shadow-lg">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-primary/10 to-accent/10">
                <TableHead>Ticker</TableHead>
                <TableHead>Company Name</TableHead>
                <TableHead className="text-right">Price (MWK)</TableHead>
                <TableHead className="text-right">Volume</TableHead>
                <TableHead className="text-right">Change %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSecurities.map((security) => (
                <TableRow key={security.ticker} className="hover:bg-primary/5 transition-all duration-200">
                  <TableCell className="font-bold text-primary">{security.ticker}</TableCell>
                  <TableCell>{security.name}</TableCell>
                  <TableCell className="text-right font-mono">{security.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono">{security.volume.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className={`flex items-center justify-end gap-1 ${security.change >= 0 ? 'text-success' : 'text-destructive'} font-semibold transition-colors duration-300`}>
                      {security.change >= 0 ? (
                        <TrendingUp className="h-4 w-4 animate-bounce" />
                      ) : (
                        <TrendingDown className="h-4 w-4 animate-bounce" />
                      )}
                      <span className="font-mono">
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
