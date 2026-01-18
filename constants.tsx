
import React from 'react';
import { Package, VipLevel } from './types';

// Note: Admin wallet addresses are now managed securely in utils/security.ts
// This prevents exposure of admin addresses in client-side constants

export const COLORS = {
  primary: '#3ECDB4', // Predix Teal
  secondary: '#3ECDB4', // Predix Teal
  background: '#0A0A0C',
  card: '#121214',
  text: '#FFFFFF',
  muted: '#A0A0A8'
};

export const PACKAGES: Package[] = [
  {
    id: 1,
    name: "LEVEL 1 PARTNER",
    price: 5000,
    level: VipLevel.BRONZE,
    affiliateFee: "40%",
    freeToken: "5,000U",
    rebate: "40%",
    earlyPoints: true,
  },
  {
    id: 2,
    name: "LEVEL 2 PARTNER",
    price: 10000,
    level: VipLevel.SILVER,
    affiliateFee: "50%",
    freeToken: "10,000U",
    rebate: "50%",
    earlyPoints: true,
  },
  {
    id: 3,
    name: "LEVEL 3 PARTNER",
    price: 20000,
    level: VipLevel.GOLD_STAR,
    affiliateFee: "60%",
    freeToken: "20,000U",
    rebate: "60%",
    earlyPoints: true,
    featured: true,
  }
];

export const PredixLogo: React.FC<{ className?: string }> = ({ className = "h-8" }) => (
  <img
    src="/logo.png"
    alt="predix"
    className={`${className} object-contain`}
  />
);

// Keep XOXLogo as alias for backward compatibility
export const XOXLogo = PredixLogo;
