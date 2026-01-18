
export enum VipLevel {
  NONE = 0,
  BRONZE = 3,
  SILVER = 4,
  GOLD_STAR = 5
}

export interface Package {
  id: number;
  name: string;
  price: number;
  level: VipLevel;
  affiliateFee: string;
  freeToken: string;
  rebate: string;
  earlyPoints: boolean;
  featured?: boolean;
}

export interface SubscriptionRecord {
  id: string;
  userAddress: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  packageName: string;
  amount: number;
  timestamp: number;
  txHash: string;
  network?: string; // ETH, BNB, or TRX
}

export type AppState = 'LANDING' | 'DASHBOARD' | 'SUCCESS' | 'ADMIN';
