import { Product, RegionZone, SupplyChainStage, RawMaterial, DashboardStats } from '../types';

// Initial Database State with Robust Indian Context
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Premium Basmati Rice',
    category: 'Staples',
    subCategory: 'Grains',
    description: 'Long-grain aromatic rice, aged for 2 years. Essential for Biryani and Pulao.',
    priceRange: '₹120 - ₹200 / kg',
    primaryConsumptionRegion: RegionZone.PAN_INDIA,
    marketDemandScore: 95,
    annualGrowthRate: 8.5,
    imageUrl: 'https://picsum.photos/400/300?random=1',
    rawMaterials: [
      {
        id: 'mat_1',
        name: 'Paddy (Basmati Variety)',
        originRegion: RegionZone.NORTH,
        specificLocation: 'Karnal, Haryana',
        seasonality: 'Kharif (July-Nov)'
      }
    ],
    supplyChain: [
      { stage: SupplyChainStage.SOURCING, location: 'Karnal & Kurukshetra, Haryana', description: 'Procured directly from farmers in Mandis.' },
      { stage: SupplyChainStage.PROCESSING, location: 'Sonipat, Haryana', description: 'Milling, polishing, and aging in silos.' },
      { stage: SupplyChainStage.DISTRIBUTION, location: 'Delhi NCR Hub', description: 'Packed and dispatched to national depots.' },
      { stage: SupplyChainStage.RETAIL, location: 'Pan India', description: 'Available in Kirana stores and Supermarkets.' },
      { stage: SupplyChainStage.CONSUMPTION, location: 'Urban Metros (Delhi, Mumbai, Hyderabad)', description: 'Highest consumption in affluent urban households.' }
    ]
  },
  {
    id: 'prod_2',
    name: 'Virgin Coconut Oil',
    category: 'Personal Care',
    subCategory: 'Hair & Skin',
    description: 'Cold-pressed pure coconut oil. Used for hair care in North, cooking in South.',
    priceRange: '₹250 - ₹400 / L',
    primaryConsumptionRegion: RegionZone.SOUTH,
    marketDemandScore: 88,
    annualGrowthRate: 12.0,
    imageUrl: 'https://picsum.photos/400/300?random=2',
    rawMaterials: [
      {
        id: 'mat_2',
        name: 'Copra (Dried Coconut)',
        originRegion: RegionZone.SOUTH,
        specificLocation: 'Kozhikode, Kerala',
        seasonality: 'Year-round'
      }
    ],
    supplyChain: [
      { stage: SupplyChainStage.SOURCING, location: 'Kozhikode, Kerala', description: 'Sourced from coconut plantations.' },
      { stage: SupplyChainStage.PROCESSING, location: 'Cochin, Kerala', description: 'Cold pressing and filtration.' },
      { stage: SupplyChainStage.DISTRIBUTION, location: 'Chennai Logistics Hub', description: 'Transported via rail/road to North and East.' },
      { stage: SupplyChainStage.CONSUMPTION, location: 'Kerala & Tamil Nadu', description: 'Daily dietary and cosmetic staple.' }
    ]
  },
  {
    id: 'prod_3',
    name: 'Darjeeling Tea (First Flush)',
    category: 'Beverages',
    subCategory: 'Tea',
    description: 'The Champagne of teas. Delicate aroma and light color.',
    priceRange: '₹800 - ₹1500 / kg',
    primaryConsumptionRegion: RegionZone.EAST,
    marketDemandScore: 75,
    annualGrowthRate: 5.2,
    imageUrl: 'https://picsum.photos/400/300?random=3',
    rawMaterials: [
      {
        id: 'mat_3',
        name: 'Green Tea Leaf',
        originRegion: RegionZone.EAST,
        specificLocation: 'Darjeeling, West Bengal',
        seasonality: 'March-April'
      }
    ],
    supplyChain: [
      { stage: SupplyChainStage.SOURCING, location: 'Darjeeling Estates', description: 'Hand-plucked leaves.' },
      { stage: SupplyChainStage.PROCESSING, location: 'Estate Factory', description: 'Withering, rolling, and oxidation.' },
      { stage: SupplyChainStage.DISTRIBUTION, location: 'Kolkata Auction Center', description: 'Auctioned to premium buyers.' },
      { stage: SupplyChainStage.CONSUMPTION, location: 'Export & Metro Cities', description: 'Consumed by tea connoisseurs.' }
    ]
  },
  {
    id: 'prod_4',
    name: 'Alphonso Mango Pulp',
    category: 'Processed Foods',
    subCategory: 'Fruit Concentrates',
    description: 'Canned pulp of Ratnagiri Alphonso mangoes.',
    priceRange: '₹150 - ₹250 / tin',
    primaryConsumptionRegion: RegionZone.WEST,
    marketDemandScore: 92,
    annualGrowthRate: 7.0,
    imageUrl: 'https://picsum.photos/400/300?random=4',
    rawMaterials: [
      {
        id: 'mat_4',
        name: 'Fresh Alphonso Mango',
        originRegion: RegionZone.WEST,
        specificLocation: 'Ratnagiri, Maharashtra',
        seasonality: 'Summer (April-June)'
      }
    ],
    supplyChain: [
      { stage: SupplyChainStage.SOURCING, location: 'Ratnagiri & Devgad', description: 'Sourced during peak season.' },
      { stage: SupplyChainStage.PROCESSING, location: 'Pune Food Park', description: 'Pulp extraction and canning.' },
      { stage: SupplyChainStage.DISTRIBUTION, location: 'Mumbai Port & Domestic Hubs', description: 'Exported and sent to retail chains.' },
      { stage: SupplyChainStage.CONSUMPTION, location: 'Gujarat & Maharashtra', description: 'Used in Aamras and desserts.' }
    ]
  },
  {
    id: 'prod_5',
    name: 'Turmeric Powder (High Curcumin)',
    category: 'Spices',
    subCategory: 'Masala',
    description: 'Bright yellow turmeric powder with high medicinal value.',
    priceRange: '₹200 - ₹300 / kg',
    primaryConsumptionRegion: RegionZone.PAN_INDIA,
    marketDemandScore: 98,
    annualGrowthRate: 9.5,
    imageUrl: 'https://picsum.photos/400/300?random=5',
    rawMaterials: [
      {
        id: 'mat_5',
        name: 'Raw Turmeric Rhizomes',
        originRegion: RegionZone.SOUTH,
        specificLocation: 'Erode, Tamil Nadu',
        seasonality: 'Jan-March'
      }
    ],
    supplyChain: [
      { stage: SupplyChainStage.SOURCING, location: 'Erode, Tamil Nadu', description: 'Sourced from the "Turmeric City".' },
      { stage: SupplyChainStage.PROCESSING, location: 'Salem, Tamil Nadu', description: 'Boiling, drying, and polishing.' },
      { stage: SupplyChainStage.DISTRIBUTION, location: 'Nagpur Central Hub', description: 'Ideally located for Pan-India distribution.' },
      { stage: SupplyChainStage.CONSUMPTION, location: 'All Indian Households', description: 'Essential daily cooking ingredient.' }
    ]
  }
];

// Helper class to mimic DB operations
export class DatabaseService {
  private products: Product[] = [...INITIAL_PRODUCTS];

  getAllProducts(): Product[] {
    return this.products;
  }

  getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  getDashboardStats(): DashboardStats {
    const regionCounts = this.products.reduce((acc, curr) => {
      acc[curr.primaryConsumptionRegion] = (acc[curr.primaryConsumptionRegion] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topRegion = Object.entries(regionCounts).sort((a, b) => b[1] - a[1])[0][0];

    return {
      totalProducts: this.products.length,
      topCategory: 'Staples', // Simplified for mock
      highestDemandRegion: topRegion as RegionZone,
      activeSupplyRoutes: this.products.reduce((acc, curr) => acc + curr.supplyChain.length, 0)
    };
  }
}

export const db = new DatabaseService();