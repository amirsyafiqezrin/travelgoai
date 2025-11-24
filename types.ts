export enum TravelStyle {
  Solo = 'Solo',
  Couple = 'Couple',
  Family = 'Family',
  Adventure = 'Adventure',
  Relax = 'Relaxing',
  Cultural = 'Cultural',
}

export interface TripFormData {
  destination: string;
  month: string; // Changed from season string to Month selection
  duration: number;
  budget: number; // Changed from Enum to numeric
  currency: string;
  style: TravelStyle;
  interests: string[];
  isHalal: boolean; // New field
}

// Gemini Response Types
export interface GooglePlace {
  name: string;
  rating: string;
  priceLevel: string;
  address: string;
  googleUrl: string;
  description?: string;
}

export interface Activity extends GooglePlace {
  place: string; // Sometimes mapped from name
  travelTime: string;
}

export interface DailyMealPlan {
  breakfast?: GooglePlace & { cuisine: string };
  lunch?: GooglePlace & { cuisine: string };
  dinner?: GooglePlace & { cuisine: string };
  snack?: GooglePlace & { cuisine: string };
}

export interface DailyPlan {
  day: number;
  title: string;
  activities: Activity[];
  dailyEstimatedCost: string;
  meals: DailyMealPlan; // Detailed meal plan
}

export interface TransportGuide {
  type: string;
  cardName: string;
  costEstimate: string;
  tips: string[];
}

export interface TripItinerary {
  summary: string;
  seasonalNotes: string;
  overview: {
    bestTimeToVisit: string;
    localTransportation: TransportGuide; // Enhanced transport info
    estimatedTripBudget: string;
  };
  accommodation: {
    recommended: GooglePlace;
    alternativeAreas: { areaName: string; reason: string }[]; // For "More specific recommendations"
  };
  dailyPlan: DailyPlan[];
  tips: {
    visa: string;
    currency: string;
    etiquette: string;
    safety: string;
    packing: string;
    simCards: string;
  }; // Enhanced tips
}

export interface GenerateItineraryParams extends TripFormData {}