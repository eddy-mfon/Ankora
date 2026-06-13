export type Crop = {
  id: string;
  name: string;
  plantingDate: string;
  location: string;
  farmSize: number;
  farmSizeUnit: string;
  stage: string;
  daysSincePlanting: number;
  expectedHarvestDate: string;
  healthStatus: 'Excellent' | 'Good' | 'Needs Attention' | 'Critical';
};

export type Weather = {
  temperature: number;
  humidity: number;
  rainfall: number;
  condition: string;
  recommendation: string;
};

export type Task = {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
};

export type JournalEntry = {
  id: string;
  cropId: string;
  date: string;
  observation: string;
  heightCm: number;
  image?: string;
};

export type MarketplaceListing = {
  id: string;
  cropName: string;
  quantity: number;
  unit: string;
  price: number;
  description: string;
  sellerId: string;
  sellerName: string;
  pickupLocation: string;
  image?: string;
};
