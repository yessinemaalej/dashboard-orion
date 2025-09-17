import { useState } from "react";
import { Header } from "@/components/Header";
import { DashboardHeader } from "@/components/DashboardHeader";
import { MetricsGrid } from "@/components/MetricsGrid";
import { NetworkStats } from "@/components/NetworkStats";
import { ValidatorsTable } from "@/components/ValidatorsTable";
import { Footer } from "@/components/Footer";
import InteractiveMap from "@/components/InteractiveMap";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>();
  const { toast } = useToast();

  // Mock validator metrics - in real app, this would come from API
  const mockMetrics = {
    stakingAmount: "1,250,000 DIONE",
    totalRewards: "45,320 DIONE",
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
      setWalletAddress("dione1742d35Cc6634Cf532793a8B2e3E");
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
    <div className="min-h-screen bg-background text-foreground relative">
      <InteractiveMap />
      
      <div className="relative z-10">
        <Header 
          isWalletConnected={isWalletConnected}
          onConnectWallet={handleConnectWallet}
          walletAddress={walletAddress}
        />
        
        {isWalletConnected ? (
          // Connected wallet view - show user's validator performance
          <>
            <DashboardHeader 
              isWalletConnected={isWalletConnected}
              onConnectWallet={handleConnectWallet}
              walletAddress={walletAddress}
            />
            
            <main className="container mx-auto px-6 py-8 space-y-8">
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold font-space">Your Validator Metrics</h2>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
                    Real-time data
                  </div>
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
                  totalStaked="145.2M DIONE"
                  networkUptime={99.97}
                  renewablePercentage={100}
                  starlinkNodes={2341}
                  orionStaked={22}
                  totalValidatorStake={79}
                />
              </section>
              
              <section>
                <ValidatorsTable />
              </section>
            </main>
          </>
        ) : (
          // No wallet connected - show all validators table
          <main className="container mx-auto px-6 py-8 space-y-8">
            <section className="text-center py-12">
              <h1 className="text-4xl font-bold font-space mb-4 bg-gradient-to-r from-primary to-energy-blue bg-clip-text text-transparent">
                Odyssey Network Dashboard
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Monitor all Orion validators on the Odyssey chain. Connect your wallet to view your personal validator performance and metrics.
              </p>
            </section>
            
            <section>
              <NetworkStats 
                totalValidators={3}
                activeValidators={3}
                totalStaked="22.2M DIONE"
                networkUptime={99.97}
                renewablePercentage={100}
                starlinkNodes={3}
                orionStaked={22}
                totalValidatorStake={79}
              />
            </section>
            
            <section>
              <ValidatorsTable />
            </section>
          </main>
        )}
        
        <Footer />
      </div>
    </div>
  );
};

export default Index;