import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BlockchainIcon, ValidatorIcon, EnergyIcon, SatelliteIcon, UptimeIcon } from "@/components/icons/CustomIcons";

interface NetworkStatsProps {
  totalValidators: number;
  activeValidators: number;
  totalStaked: string;
  networkUptime: number;
  renewablePercentage: number;
  starlinkNodes: number;
}

export const NetworkStats = ({
  totalValidators,
  activeValidators,
  totalStaked,
  networkUptime,
  renewablePercentage,
  starlinkNodes
}: NetworkStatsProps) => {
  const stats = [
    {
      title: "Network Overview",
      items: [
        { label: "Total Validators", value: totalValidators.toLocaleString(), icon: ValidatorIcon },
        { label: "Active Validators", value: activeValidators.toLocaleString(), icon: BlockchainIcon },
        { label: "Total Staked", value: totalStaked, icon: UptimeIcon },
        { label: "Network Uptime", value: `${networkUptime}%`, icon: EnergyIcon }
      ]
    },
    {
      title: "Sustainability Metrics",
      items: [
        { 
          label: "Renewable Energy", 
          value: `${renewablePercentage}%`, 
          icon: EnergyIcon,
          badge: "Carbon Neutral"
        },
        { 
          label: "Starlink Nodes", 
          value: starlinkNodes.toLocaleString(), 
          icon: SatelliteIcon,
          badge: "Low Latency"
        }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-space">Network Statistics</h2>
        <Badge className="bg-energy-green/10 text-energy-green border-energy-green/20">
          Live Data
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {stats.map((section, sectionIndex) => (
          <Card key={sectionIndex} className="shadow-card bg-gradient-card">
            <CardHeader>
              <CardTitle className="text-lg">{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-primary">
                      <item.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">{item.value}</span>
                    {item.badge && (
                      <Badge 
                        variant="outline" 
                        className="text-xs bg-energy-green/10 text-energy-green border-energy-green/20"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};