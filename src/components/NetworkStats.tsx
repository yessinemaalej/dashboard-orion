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
  orionStaked: number; // in millions
  totalValidatorStake: number; // in millions
}

export const NetworkStats = ({
  totalValidators,
  activeValidators,
  totalStaked,
  networkUptime,
  renewablePercentage,
  starlinkNodes,
  orionStaked,
  totalValidatorStake
}: NetworkStatsProps) => {
  const decentralizationPercentage = Math.round((orionStaked / totalValidatorStake) * 100);
  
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
      title: "Decentralization & Sustainability",
      items: [
        {
          label: "Orion Decentralization",
          value: `${decentralizationPercentage}%`,
          icon: BlockchainIcon,
          badge: "Distributed",
          cardStyle: "bg-gradient-card-purple"
        },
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
          <Card key={sectionIndex} className={`shadow-card ${sectionIndex === 1 ? 'bg-gradient-card-purple' : 'bg-gradient-card'}`}>
            <CardHeader>
              <CardTitle className="text-lg">{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className={`flex items-center justify-between p-4 rounded-lg ${
                  item.label === 'Orion Decentralization' 
                    ? 'bg-gradient-to-r from-primary/10 to-energy-green/10 border border-primary/20' 
                    : 'bg-secondary/30'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-primary">
                      <item.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {item.label === 'Orion Decentralization' ? (
                      <>
                        <div className="relative">
                          <div className="w-12 h-12 rounded-full border-4 border-primary/20 flex items-center justify-center relative">
                            <div 
                              className="absolute top-0 left-0 w-12 h-12 rounded-full border-4 border-transparent"
                              style={{
                                borderTopColor: 'hsl(var(--primary))',
                                borderRightColor: decentralizationPercentage > 25 ? 'hsl(var(--primary))' : 'transparent',
                                borderBottomColor: decentralizationPercentage > 50 ? 'hsl(var(--primary))' : 'transparent',
                                borderLeftColor: decentralizationPercentage > 75 ? 'hsl(var(--primary))' : 'transparent',
                                transform: `rotate(${(decentralizationPercentage / 100) * 360}deg)`,
                                transition: 'transform 0.5s ease-in-out'
                              }}
                            />
                            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold bg-gradient-to-r from-primary to-energy-green bg-clip-text text-transparent">
                            {item.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {orionStaked}M of {totalValidatorStake}M
                          </div>
                        </div>
                      </>
                    ) : (
                      <span className="text-xl font-bold">{item.value}</span>
                    )}
                    {item.badge && (
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          item.badge === 'Distributed' 
                            ? 'bg-primary/10 text-primary border-primary/20'
                            : 'bg-energy-green/10 text-energy-green border-energy-green/20'
                        }`}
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