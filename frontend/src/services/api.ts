import { Crop, JournalEntry, MarketplaceListing, Task, Weather } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

let mockCrops: Crop[] = [];
try {
  const stored = localStorage.getItem('mockCrops');
  if (stored) {
    mockCrops = JSON.parse(stored);
  } else {
    mockCrops = [
      { id: '1', name: 'Tomatoes (Heirloom)', plantingDate: '2023-10-01', location: 'Greenhouse B', farmSize: 200, farmSizeUnit: 'sqm', stage: 'Vegetative', daysSincePlanting: 15, expectedHarvestDate: '2023-12-15', healthStatus: 'Excellent' },
      { id: '2', name: 'Corn (Sweet)', plantingDate: '2023-09-15', location: 'Field 4', farmSize: 2, farmSizeUnit: 'acres', stage: 'Flowering', daysSincePlanting: 30, expectedHarvestDate: '2023-11-20', healthStatus: 'Good' },
    ];
    localStorage.setItem('mockCrops', JSON.stringify(mockCrops));
  }
} catch (e) {
  mockCrops = [
    { id: '1', name: 'Tomatoes (Heirloom)', plantingDate: '2023-10-01', location: 'Greenhouse B', farmSize: 200, farmSizeUnit: 'sqm', stage: 'Vegetative', daysSincePlanting: 15, expectedHarvestDate: '2023-12-15', healthStatus: 'Excellent' },
    { id: '2', name: 'Corn (Sweet)', plantingDate: '2023-09-15', location: 'Field 4', farmSize: 2, farmSizeUnit: 'acres', stage: 'Flowering', daysSincePlanting: 30, expectedHarvestDate: '2023-11-20', healthStatus: 'Good' },
  ];
}

const saveCrops = () => {
  try {
    localStorage.setItem('mockCrops', JSON.stringify(mockCrops));
  } catch (e) {
    console.error('Failed to save crops to localStorage', e);
  }
};

export const api = {
  crops: {
    getAll: async () => { await delay(500); return mockCrops; },
    getById: async (id: string) => { await delay(500); return mockCrops.find(c => c.id === id) || null; },
    create: async (data: Partial<Crop>) => {
      await delay(800);
      const newCrop: Crop = {
        id: Date.now().toString(),
        name: data.name || 'New Crop',
        plantingDate: data.plantingDate || new Date().toISOString().split('T')[0],
        location: data.location || 'Unknown Location',
        farmSize: Number(data.farmSize) || 0,
        farmSizeUnit: data.farmSizeUnit || 'sqm',
        stage: data.stage || 'Seedling',
        daysSincePlanting: Number(data.daysSincePlanting) || 1,
        expectedHarvestDate: data.expectedHarvestDate || new Date(Date.now() + 60*24*60*60*1000).toISOString().split('T')[0],
        healthStatus: data.healthStatus || 'Excellent'
      };
      mockCrops.push(newCrop);
      saveCrops();
      return newCrop;
    }
  },
  weather: {
    get: async (cropId?: string): Promise<Weather> => {
      await delay(400);
      return { temperature: 24, humidity: 65, rainfall: 0, condition: 'Partly Cloudy', recommendation: 'Increase watering frequency by 10% today due to lower humidity.' };
    }
  },
  dashboard: {
    get: async () => {
      await delay(600);
      return {
        activeCrops: mockCrops.length,
        pendingTasks: 3,
        weatherAlerts: 1,
        weeklyActivity: [4, 6, 3, 7, 5, 8, 4]
      };
    }
  },
  journal: {
    getByCrop: async (cropId: string): Promise<JournalEntry[]> => {
      await delay(500);
      return [
        { id: '1', cropId, date: '2023-10-10', observation: 'Leaves look healthy, stems thickening.', heightCm: 15 },
        { id: '2', cropId, date: '2023-10-15', observation: 'First sign of lateral branching.', heightCm: 22 }
      ];
    },
    create: async (data: Partial<JournalEntry>) => { await delay(800); return { id: Date.now().toString(), ...data } as JournalEntry; }
  },
  marketplace: {
    getAll: async (): Promise<MarketplaceListing[]> => {
      await delay(600);
      return [
        { id: '1', cropName: 'Organic Potatoes', quantity: 50, unit: 'kg', price: 120, description: 'Freshly dug organic potatoes.', sellerId: 's1', sellerName: 'Green Acres Farm', pickupLocation: 'North Gate' },
        { id: '2', cropName: 'Cherry Tomatoes', quantity: 15, unit: 'kg', price: 80, description: 'Sweet and ripe cherry tomatoes.', sellerId: 's2', sellerName: 'Sunny Side Farms', pickupLocation: 'Market St. Dropoff' },
      ];
    },
    create: async (data: Partial<MarketplaceListing>) => { await delay(1000); return { id: Date.now().toString(), ...data } as MarketplaceListing; }
  },
  ai: {
    detectDisease: async (file: File) => {
      await delay(1500);
      return { disease: 'Early Blight', confidence: 92, recommendation: 'Apply copper-based fungicide. Remove infected lower leaves to improve airflow.' };
    },
    chat: async (message: string) => {
      await delay(1000);
      return { reply: `Based on current agricultural data, handling "${message}" requires monitoring moisture levels closely and standardizing fertilizer application over the next 2 weeks.` };
    }
  }
};
