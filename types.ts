
export interface FinancingObligation {
  hasFinancing: boolean;
  bank: string;
  accountNumber: string;
  amount: number;
}

export interface OtherObligation {
  id: string;
  type: string;
  accountNumber: string;
  amount: number;
}

export interface DailyObligations {
  dailyAllowance: number;
  fuel: number;
  coffee: number;
  pleasure: number;
  desire: number;
}

export interface ClothingSizes {
  tops: string;
  bottoms: string;
  underwear: string;
  shoes: string;
  belts: string;
  rings: string;
  perfumes: string;
  accessories: string;
  penisSize: string;
}

export interface AppState {
  financing1: FinancingObligation;
  financing2: FinancingObligation;
  leaseFinancing: FinancingObligation;
  daily: DailyObligations;
  others: OtherObligation[];
  sizes: ClothingSizes;
}
