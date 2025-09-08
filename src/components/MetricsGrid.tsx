import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  RewardsIcon,
  UptimeIcon,
  ValidatorIcon,
  EcoIcon,
  SatelliteIcon,
  EnergyIcon
} from "@/components/icons/CustomIcons";

interface ValidatorMetrics {
  stakingAmount: string;
  totalRewards: string;
  uptime: number;
  delegators: number;
  energyEfficiency: number;
  carbonOffset: string;
  starlinkLatency: number;
  networkParticipation: number;
}

interface MetricsGridProps {
  metrics: ValidatorMetrics;
  isWalletConnected: boolean;
}

export const MetricsGrid = ({ metrics, isWalletConnected }: MetricsGridProps) => {
  const metricsData = [
    {
      title: "Total Staked",
      value: metrics.stakingAmount,
      icon: RewardsIcon,
      gradient: "from-primary to-primary/70",
      change: "+5.2%"
    },
    {
      title: "Total Rewards",
      value: metrics.totalRewards,
      icon: RewardsIcon,
      gradient: "from-energy-green to-energy-green/70",
      change: "+12.1%"
    },
    {
      title: "Validator Uptime",
      value: `${metrics.uptime}%`,
      icon: UptimeIcon,
      gradient: "from-energy-blue to-energy-blue/70",
      progress: metrics.uptime
    },
    {
      title: "Active Delegators",
      value: metrics.delegators.toLocaleString(),
      icon: ValidatorIcon,
      gradient: "from-secondary to-secondary/70"
    },
    {
      title: "Energy Efficiency",
      value: `${metrics.energyEfficiency}%`,
      icon: EcoIcon,
      gradient: "from-energy-green to-accent",
      progress: metrics.energyEfficiency,
      badge: "Renewable"
    },
    {
      title: "Carbon Offset",
      value: metrics.carbonOffset,
      icon: EnergyIcon,
      gradient: "from-accent to-energy-green",
      badge: "Net Zero"
    },
    {
      title: "Starlink Latency",
      value: `${metrics.starlinkLatency}ms`,
      icon: SatelliteIcon,
      gradient: "from-starlink to-primary",
      status: metrics.starlinkLatency < 50 ? "Excellent" : "Good"
    },
    {
      title: "Network Participation",
      value: `${metrics.networkParticipation}%`,
      icon: ValidatorIcon,
      gradient: "from-primary to-starlink",
      progress: metrics.networkParticipation
    }
  ];

  if (!isWalletConnected) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricsData.map((_, index) => (
          <Card key={index} className="shadow-card bg-gradient-card opacity-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-center h-32">
                <div className="text-center">
                  <div className="w-12 h-12 bg-muted rounded-lg mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">Connect wallet to view</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metricsData.map((metric, index) => (
        <Card key={index} className="shadow-card bg-gradient-card hover:shadow-elevated transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
            <div className={`p-2 rounded-lg bg-gradient-to-r ${metric.gradient}`}>
              <metric.icon className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{metric.value}</span>
                {metric.change && (
                  <span className="text-sm text-energy-green font-medium">
                    {metric.change}
                  </span>
                )}
              </div>
              
              {metric.progress !== undefined && (
                <div className="space-y-1">
                  <Progress value={metric.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    {metric.progress}% efficiency
                  </p>
                </div>
              )}
              
              {metric.badge && (
                <Badge 
                  variant="secondary" 
                  className="bg-energy-green/10 text-energy-green border-energy-green/20"
                >
                  {metric.badge}
                </Badge>
              )}
              
              {metric.status && (
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    metric.status === 'Excellent' ? 'bg-energy-green' : 'bg-energy-blue'
                  }`} />
                  <span className="text-xs text-muted-foreground">{metric.status}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};