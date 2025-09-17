import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { SatelliteIcon, SolarIcon, WindIcon, EcoIcon, UptimeIcon } from "@/components/icons/CustomIcons";
import { Button } from "./ui/button";

interface Validator {
  id: string;
  name: string;
  address: string;
  stakedAmount: string;
  uptime: number;
  delegators: number;
  commission: number;
  startDate?: string;
  endDate?: string; 
  energySource: 'Solar' | 'Wind' | 'Hydro' | 'Mixed';
  starlinkLatency: number;
  status: 'Active' | 'Inactive' | 'Jailed';
}

const mockValidators: Validator[] = [
  {
    id: "1",
    name: "NodeID-HwborZyTWNw28AetAFy8gDXHbh1vSBVkC",
    address: "O-dione1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0",
    stakedAmount: "5,000,000",
    uptime: 99.8,
    delegators: 0,
    commission: 10.0,
    startDate: "Wed, 09 Jul 2025 13:33:43 GMT",
    endDate: "Sun, 09 Jul 2028 13:20:00 GMT",
    energySource: 'Solar',
    starlinkLatency: 28,
    status: 'Active',
  },
{
    id: "2",
    name: "NodeID-G7gCACWmDGZUYikL3erFvfVm4WSsdGgkH",
    address: "O-dione1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0",
    stakedAmount: "5,000,000",
    uptime: 99.53,
    delegators: 0,
    commission: 10.0,
    startDate: "	Wed, 09 Jul 2025 13:35:47 GMT",
    endDate: "Sun, 09 Jul 2028 13:20:00 GMT",
    energySource: 'Solar',
    starlinkLatency: 28,
    status: 'Active',
  },
  {
    id: "3",
    name: "NodeID-JqQvzKisEv8bP8LojpJx8ZAGSss57rbKD",
    address: "O-dione1v5h8q0psmhr0evhszq4ts2hnyj6dv2e7gwvrs9",
    stakedAmount: "12,000,000",
    uptime: 12.4754,
    delegators: 0,
    commission: 10.0,
    startDate: "Wed Feb 12 2025 20:37:16 GMT",
    endDate: "	Sat Feb 12 2028 20:36:56 GMT",
    energySource: 'Solar',
    starlinkLatency: 14,
    status: 'Active',
  },
];

export const ValidatorsTable = () => {
  const getEnergyIcon = (source: string) => {
    switch (source) {
      case 'Solar': return <SolarIcon className="h-4 w-4 text-yellow-500" />;
      case 'Wind': return <WindIcon className="h-4 w-4 text-blue-500" />;
      case 'Hydro': return <UptimeIcon className="h-4 w-4 text-blue-600" />;
      default: return <EcoIcon className="h-4 w-4 text-energy-green" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-energy-green/10 text-energy-green border-energy-green/20';
      case 'Inactive': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Jailed': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="shadow-card bg-gradient-card">
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-space">Network Orions (Remote Validators)</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                All validators running on renewable energy with Starlink connectivity
              </p>
            </div>
          <Badge className="bg-energy-green/10 text-energy-green border-energy-green/20">
            {mockValidators.filter(v => v.status === 'Active').length} Active
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Validator</TableHead>
                <TableHead>Dione Staked</TableHead>
                <TableHead>Uptime</TableHead>
                <TableHead>Delegators</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Start date</TableHead>
                <TableHead>End date</TableHead>
                <TableHead>Energy Source</TableHead>
                <TableHead>Latency</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>

              </TableRow>
            </TableHeader>
            <TableBody>
              {mockValidators.map((validator) => (
                <TableRow key={validator.id} className="hover:bg-secondary/30 transition-colors">
                  <TableCell>
                    <div>
                      <div className="font-medium">{validator.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {validator.address.slice(0, 12)}...{validator.address.slice(-8)}
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="font-medium">{validator.stakedAmount}</div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{validator.uptime}%</span>
                      </div>
                      <Progress value={validator.uptime} className="h-1 w-16" />
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <span className="text-sm">{validator.delegators.toLocaleString()}</span>
                  </TableCell>
                  
                  <TableCell>
                    <span className="text-sm">{validator.commission}%</span>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium ">
                        {validator.startDate}
                      </span>
                    </div>
                  </TableCell>
                                    <TableCell>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium ">
                        {validator.endDate}
                      </span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getEnergyIcon(validator.energySource)}
                      <span className="text-sm">{validator.energySource}</span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <SatelliteIcon className="h-3 w-3 text-starlink" />
                      <span className="text-sm">{validator.starlinkLatency}ms</span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <Badge className={getStatusColor(validator.status)}>
                      {validator.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button 
                      size="sm" 
                      className="bg-primary hover:bg-primary/90"
                      disabled={validator.status !== 'Active'}
                    >
                      Delegate
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};