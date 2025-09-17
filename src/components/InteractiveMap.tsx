import React, { useState } from 'react';
import worldMap from '@/assets/world-2d-map.png';

interface Validator {
  id: string;
  name: string;
  location: string;
  status: 'Active' | 'Inactive';
  stakedAmount: string;
  uptime: number;
  energySource: 'Solar' | 'Wind' | 'Hydro';
}

const orionDeployments: Validator[] = [
  {
    id: '1',
    name: 'Orion-BER-01',
    location: 'Berlin, Germany',
    status: 'Active',
    stakedAmount: '2.0M DIONE',
    uptime: 99.7,
    energySource: 'Wind',
  },
  {
    id: '2',
    name: 'Orion-MUN-01',
    location: 'Munich, Germany',
    status: 'Active',
    stakedAmount: '1.5M DIONE',
    uptime: 99.6,
    energySource: 'Solar',
  },
  {
    id: '3',
    name: 'Orion-SYD-01',
    location: 'Sydney, Australia',
    status: 'Active',
    stakedAmount: '2.2M DIONE',
    uptime: 99.8,
    energySource: 'Solar',
  },
];

const InteractiveMap = () => {
  const [hoveredValidator, setHoveredValidator] = useState<Validator | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const getMapPosition = (name: string) => {
    switch (name) {
      case 'Orion-BER-01': return { x: 52, y: 30 }; // Berlin
      case 'Orion-MUN-01': return { x: 53, y: 34 }; // Munich
      case 'Orion-SYD-01': return { x: 76, y: 75 }; // Sydney
      default: return { x: 50, y: 50 };
    }
  };

  return (
    <div className="fixed inset-0 z-0" onMouseMove={handleMouseMove}>
      {/* World map background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src={worldMap}
          alt="World Map"
          className="w-full h-full object-contain opacity-20 mix-blend-luminosity filter contrast-125"
        />
      </div>

      {/* Validator dots */}
      {orionDeployments.map((validator) => {
        const position = getMapPosition(validator.name);
        return (
          <div
            key={validator.id}
            className="absolute w-4 h-4 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 hover:scale-150 border-2 border-background bg-energy-green shadow-lg shadow-energy-green/50 animate-pulse"
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
            }}
            onMouseEnter={() => setHoveredValidator(validator)}
            onMouseLeave={() => setHoveredValidator(null)}
          />
        );
      })}

      {/* Tooltip */}
      {hoveredValidator && (
        <div
          className="fixed z-50 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-xl pointer-events-none"
          style={{
            left: mousePosition.x + 10,
            top: mousePosition.y - 10,
            transform: mousePosition.x > window.innerWidth / 2 ? 'translateX(-100%)' : 'translateX(0)',
          }}
        >
          <div className="space-y-1">
            <div className="font-semibold font-space text-sm">{hoveredValidator.name}</div>
            <div className="text-xs text-muted-foreground">{hoveredValidator.location}</div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-energy-green" />
              <span>{hoveredValidator.status}</span>
            </div>
            <div className="text-xs">
              <div>Staked: {hoveredValidator.stakedAmount}</div>
              <div>Uptime: {hoveredValidator.uptime}%</div>
              <div>Energy: {hoveredValidator.energySource}</div>
            </div>
          </div>
        </div>
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background/90 pointer-events-none" />
    </div>
  );
};

export default InteractiveMap;
