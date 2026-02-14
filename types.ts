export enum RegionZone {
  NORTH = 'North India',
  SOUTH = 'South India',
  EAST = 'East India',
  WEST = 'West India',
  CENTRAL = 'Central India',
  NORTH_EAST = 'North East India',
  PAN_INDIA = 'Pan India'
}

export interface RawMaterial {
  id: string;
  name: string;
  originRegion: RegionZone;
  specificLocation: string; // e.g., "Assam Valley"
  seasonality: string; // e.g., "June-September"
}

export enum SupplyChainStage {
  SOURCING = 'Sourcing',
  PROCESSING = 'Processing',
  DISTRIBUTION = 'Distribution',
  RETAIL = 'Retail',
  CONSUMPTION = 'Consumption'
}

export interface SupplyChainNode {
  stage: SupplyChainStage;
  location: string;
  description: string;
  coordinates?: { lat: number; lng: number }; // For potential map viz
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  description: string;
  priceRange: string; // e.g., "₹50 - ₹120"
  
  // Relationships
  rawMaterials: RawMaterial[];
  supplyChain: SupplyChainNode[]; // The "A to Z" journey
  
  // Demographics / Analytics
  primaryConsumptionRegion: RegionZone;
  marketDemandScore: number; // 0-100
  annualGrowthRate: number; // Percentage
  
  imageUrl?: string;
}

export interface DashboardStats {
  totalProducts: number;
  topCategory: string;
  highestDemandRegion: RegionZone;
  activeSupplyRoutes: number;
}