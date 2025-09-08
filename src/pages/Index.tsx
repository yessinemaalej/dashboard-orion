import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { MetricsGrid } from "@/components/MetricsGrid";
import { NetworkStats } from "@/components/NetworkStats";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>();
  const { toast } = useToast();

  // Mock validator metrics - in real app, this would come from API
  const mockMetrics = {
    stakingAmount: "1,250,000 ODSY",
    totalRewards: "45,320 ODSY",
    uptime: 99.8,
    delegators: 1247,
    energyEfficiency: 95,
    carbonOffset: "2.5 tons CO2",
    starlinkLatency: 28,
    networkParticipation: 98.5
  };

  const handleConnectWallet = () => {
    // Mock wallet connection
    setTimeout(() => {
      setIsWalletConnected(true);
      setWalletAddress("0x742d35Cc6634Cf532793a8B2e3E");
      toast({
        title: "Wallet Connected",
        description: "Successfully connected to your validator dashboard.",
      });
    }, 1000);
    
    toast({
      title: "Connecting Wallet",
      description: "Please confirm the connection in your wallet...",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader 
        isWalletConnected={isWalletConnected}
        onConnectWallet={handleConnectWallet}
        walletAddress={walletAddress}
      />
      
      <main className="container mx-auto px-6 py-8 space-y-8">
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Validator Metrics</h2>
            {isWalletConnected && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
                Real-time data
              </div>
            )}
          </div>
          
          <MetricsGrid 
            metrics={mockMetrics}
            isWalletConnected={isWalletConnected}
          />
        </section>
        
        <section>
          <NetworkStats 
            totalValidators={5847}
            activeValidators={5832}
            totalStaked="145.2M ODSY"
            networkUptime={99.97}
            renewablePercentage={100}
            starlinkNodes={2341}
          />
        </section>
      </main>
    </div>
  );
};

export default Index;