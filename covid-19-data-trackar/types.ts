export interface TimelinePoint {
  date: string;
  activeCases: number;
  newCases: number;
  deaths: number;
}

export interface CountryStats {
  country: string;
  isoCode: string;
  totalCases: number;
  activeCases: number;
  recovered: number;
  deaths: number;
  vaccinationRate?: number;
  timeline: TimelinePoint[];
}

export interface GlobalData {
  totalCases: number;
  activeCases: number;
  recovered: number;
  deaths: number;
  lastUpdated: string;
}

export interface DashboardData {
  global: GlobalData;
  timeline: TimelinePoint[];
  topCountries: CountryStats[];
}

export interface SearchResult {
  answer: string;
  sources: { title: string; uri: string }[];
}