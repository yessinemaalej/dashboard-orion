import { Button } from "@/components/ui/button";
import { WalletIcon, SatelliteIcon, EnergyIcon } from "@/components/icons/CustomIcons";

interface HeaderProps {
  isWalletConnected: boolean;
  onConnectWallet: () => void;
  walletAddress?: string;
}

export const Header = ({ 
  isWalletConnected, 
  onConnectWallet, 
  walletAddress 
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-primary">
              <EnergyIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-space bg-gradient-to-r from-primary to-energy-blue bg-clip-text text-transparent">
                Orion Validators
              </h1>
              <p className="text-xs text-muted-foreground font-mono">Odyssey chain - Renewable Energy Network</p>
            </div>
          </div>

          {/* Network Status */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
              <span className="text-muted-foreground">Network Active</span>
            </div>
            <div className="flex items-center gap-2">
              <SatelliteIcon className="h-4 w-4 text-starlink" />
              <span className="text-muted-foreground">Starlink Connected</span>
            </div>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center gap-4">
            {isWalletConnected ? (
              <div className="flex items-center gap-3 px-4 py-2 bg-secondary rounded-lg">
                <div className="w-2 h-2 bg-energy-green rounded-full" />
                <span className="text-sm font-medium font-mono">
                  {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
                </span>
              </div>
            ) : (
              <Button 
                onClick={onConnectWallet}
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300 font-space"
                size="sm"
              >
                <WalletIcon className="mr-2 h-4 w-4" />
                Connect Wallet
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};