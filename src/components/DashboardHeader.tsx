import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WalletIcon, SatelliteIcon, EnergyIcon } from "@/components/icons/CustomIcons";

interface DashboardHeaderProps {
  isWalletConnected: boolean;
  onConnectWallet: () => void;
  walletAddress?: string;
}

export const DashboardHeader = ({ 
  isWalletConnected, 
  onConnectWallet, 
  walletAddress 
}: DashboardHeaderProps) => {
  return (
    <header className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent" />
      
      <div className="relative container mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
              <div className="p-2 rounded-full bg-gradient-primary">
                <EnergyIcon className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold font-space bg-gradient-to-r from-primary to-energy-blue bg-clip-text text-transparent">
                My Validator
              </h1>
            </div>
            
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
              Sustainable blockchain validation powered by renewable energy and Starlink connectivity. 
              Monitor your validator performance and environmental impact.
            </p>
            
            <div className="flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
                100% Renewable Energy
              </div>
              <div className="flex items-center gap-2">
                <SatelliteIcon className="h-4 w-4 text-starlink" />
                Starlink Connected
              </div>
            </div>
          </div>
          
          <Card className="p-6 shadow-card bg-gradient-card">
            <div className="text-center">
              <h3 className="font-semibold mb-4 font-space">Connect Your Wallet</h3>
              {isWalletConnected ? (
                <div className="space-y-2">
                  <div className="p-3 bg-secondary rounded-lg">
                    <p className="text-sm font-medium font-space">Connected</p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
                    </p>
                  </div>
                  <div className="flex items-center justify-center text-sm text-energy-green">
                    <div className="w-2 h-2 bg-energy-green rounded-full mr-2" />
                    Active
                  </div>
                </div>
              ) : (
                <Button 
                  onClick={onConnectWallet}
                  className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 font-space"
                >
                  <WalletIcon className="mr-2 h-4 w-4" />
                  Connect Wallet
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </header>
  );
};