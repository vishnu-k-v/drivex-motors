export interface Vehicle {
  id: string;
  stockId: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  estimatedMonthly: number;
  mileage: number;
  transmission: 'Automatic' | 'Manual' | 'Dual-Clutch';
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  bodyStyle: 'SUV' | 'Sedan' | 'Coupe' | 'Sports' | 'Convertible' | 'Hatchback';
  drivetrain: 'AWD' | 'RWD' | 'FWD';
  horsepower: number;
  engineSize: string;
  exteriorColor: string;
  interiorColor: string;
  images: string[];
  features: string[];
  status: 'Available' | 'Reserved' | 'Sold';
  views: number;
  leads: number;
  accidentHistory: 'Clean History' | 'Minor Repaired' | 'None Reported';
  serviceRecords: 'Full Franchise History' | 'Regular Verified' | 'Part History';
  description: string;
  createdAt: string;
}

export type FilterCategory = 'All' | 'SUVs' | 'Under $20k' | 'Electric/Hybrid' | 'Sedans' | 'Sports';

export interface FilterState {
  keyword: string;
  category: FilterCategory;
  priceRange: [number, number];
  mileageRange: [number, number];
  yearRange: [number, number];
  fuelTypes: string[];
  transmissions: string[];
  sortBy: 'featured' | 'price_low' | 'price_high' | 'year_new' | 'mileage_low';
}
