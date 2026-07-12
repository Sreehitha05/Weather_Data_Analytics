export interface WeatherKPI {
  label: string;
  value: number;
  unit: string;
  trendPercent: number;
  trendDirection: "up" | "down";
  sparklineData: number[];
}

export interface TimeSeriesPoint {
  date: string;
  temperature: number;
  rainfall: number;
  humidity: number;
}

export interface StateMapData {
  stateName: string;
  value: number;
  geoId: string;
  coordinates: [number, number];
}

export interface AlertItem {
  id: string;
  severity: "low" | "medium" | "high";
  title: string;
  region: string;
  timestamp: string;
}

export interface InsightItem {
  id: string;
  text: string;
  category: string;
}

export interface UploadRecord {
  id: string;
  filename: string;
  status: "validated" | "processing" | "failed";
  uploadedAt: string;
  rowCount: number;
}

export interface ReportRecord {
  id: string;
  title: string;
  type: "monthly" | "yearly" | "seasonal" | "custom";
  createdAt: string;
  format: "pdf" | "excel" | "csv";
}
