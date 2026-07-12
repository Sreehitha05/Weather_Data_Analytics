import type {
  AlertItem,
  InsightItem,
  StateMapData,
  TimeSeriesPoint,
  UploadRecord,
  WeatherKPI,
} from "@/lib/types";

export const MOCK_KPIS: WeatherKPI[] = [
  {
    label: "Avg Temperature",
    value: 31.4,
    unit: "°C",
    trendPercent: 2.3,
    trendDirection: "up",
    sparklineData: [28.2, 29.1, 30.4, 29.8, 31.0, 31.4, 32.1],
  },
  {
    label: "Max Temperature",
    value: 39.8,
    unit: "°C",
    trendPercent: 4.8,
    trendDirection: "up",
    sparklineData: [34.1, 35.4, 36.2, 37.3, 38.1, 38.8, 39.8],
  },
  {
    label: "Min Temperature",
    value: 24.2,
    unit: "°C",
    trendPercent: 1.5,
    trendDirection: "up",
    sparklineData: [21.6, 22.1, 22.5, 23.2, 23.7, 24.0, 24.2],
  },
  {
    label: "Total Rainfall",
    value: 847,
    unit: "mm",
    trendPercent: 18.6,
    trendDirection: "up",
    sparklineData: [412, 538, 621, 704, 763, 812, 847],
  },
  {
    label: "Avg Humidity",
    value: 68,
    unit: "%",
    trendPercent: 4.1,
    trendDirection: "down",
    sparklineData: [74, 72, 71, 70, 69, 68, 67],
  },
  {
    label: "Avg Pressure",
    value: 1009.4,
    unit: "hPa",
    trendPercent: 0.8,
    trendDirection: "down",
    sparklineData: [1011.2, 1010.8, 1010.4, 1010.1, 1009.8, 1009.6, 1009.4],
  },
];

const TEMPERATURE_TREND_BASE: TimeSeriesPoint[] = [
  { date: "2025-01-01", temperature: 19.2, rainfall: 3.4, humidity: 58 },
  { date: "2025-02-01", temperature: 22.8, rainfall: 8.1, humidity: 54 },
  { date: "2025-03-01", temperature: 28.6, rainfall: 12.7, humidity: 49 },
  { date: "2025-04-01", temperature: 34.1, rainfall: 18.3, humidity: 42 },
  { date: "2025-05-01", temperature: 38.7, rainfall: 24.6, humidity: 47 },
  { date: "2025-06-01", temperature: 33.4, rainfall: 186.2, humidity: 78 },
  { date: "2025-07-01", temperature: 30.9, rainfall: 312.5, humidity: 84 },
  { date: "2025-08-01", temperature: 29.6, rainfall: 278.4, humidity: 82 },
  { date: "2025-09-01", temperature: 30.2, rainfall: 194.7, humidity: 76 },
  { date: "2025-10-01", temperature: 28.4, rainfall: 62.3, humidity: 68 },
  { date: "2025-11-01", temperature: 24.1, rainfall: 14.8, humidity: 61 },
  { date: "2025-12-01", temperature: 20.3, rainfall: 5.2, humidity: 57 },
];

export function getMockTemperatureTrend(range: string): TimeSeriesPoint[] {
  const normalizedRange = range.toLowerCase();

  switch (normalizedRange) {
    case "1y":
      return TEMPERATURE_TREND_BASE;
    case "5y":
      return TEMPERATURE_TREND_BASE.map((point, index) => ({
        ...point,
        temperature: point.temperature + index * 0.4,
        rainfall: point.rainfall + index * 8,
        humidity: point.humidity + (index % 2 === 0 ? 1 : -1),
      }));
    case "10y":
      return TEMPERATURE_TREND_BASE.map((point, index) => ({
        ...point,
        temperature: point.temperature + index * 0.6,
        rainfall: point.rainfall + index * 10,
        humidity: point.humidity + (index % 3 === 0 ? 2 : -1),
      }));
    case "50y":
      return TEMPERATURE_TREND_BASE.map((point, index) => ({
        ...point,
        temperature: point.temperature + index * 0.8,
        rainfall: point.rainfall + index * 14,
        humidity: point.humidity + (index % 4 === 0 ? 2 : -2),
      }));
    case "custom":
      return TEMPERATURE_TREND_BASE.slice(-6);
    default:
      return TEMPERATURE_TREND_BASE;
  }
}

export const MOCK_STATE_MAP: Record<string, StateMapData[]> = {
  temperature: [
    { stateName: "Rajasthan", value: 38.6, geoId: "IN-RJ", coordinates: [74.2, 27.0] },
    { stateName: "Gujarat", value: 36.2, geoId: "IN-GJ", coordinates: [71.2, 22.3] },
    { stateName: "Maharashtra", value: 33.8, geoId: "IN-MH", coordinates: [75.7, 19.8] },
    { stateName: "Karnataka", value: 29.4, geoId: "IN-KA", coordinates: [76.6, 15.3] },
    { stateName: "Tamil Nadu", value: 31.7, geoId: "IN-TN", coordinates: [78.7, 11.1] },
    { stateName: "Kerala", value: 28.3, geoId: "IN-KL", coordinates: [76.3, 10.5] },
    { stateName: "West Bengal", value: 32.1, geoId: "IN-WB", coordinates: [87.9, 22.6] },
    { stateName: "Uttar Pradesh", value: 34.9, geoId: "IN-UP", coordinates: [80.9, 26.8] },
    { stateName: "Madhya Pradesh", value: 35.4, geoId: "IN-MP", coordinates: [78.7, 23.5] },
    { stateName: "Odisha", value: 33.2, geoId: "IN-OR", coordinates: [85.1, 20.9] },
    { stateName: "Punjab", value: 33.6, geoId: "IN-PB", coordinates: [75.3, 31.1] },
    { stateName: "Himachal Pradesh", value: 22.8, geoId: "IN-HP", coordinates: [77.2, 31.1] },
  ],
  rainfall: [
    { stateName: "Meghalaya", value: 2847, geoId: "IN-ML", coordinates: [91.9, 25.5] },
    { stateName: "Kerala", value: 2314, geoId: "IN-KL", coordinates: [76.3, 10.5] },
    { stateName: "Karnataka", value: 1186, geoId: "IN-KA", coordinates: [76.6, 15.3] },
    { stateName: "Maharashtra", value: 1043, geoId: "IN-MH", coordinates: [75.7, 19.8] },
    { stateName: "West Bengal", value: 1628, geoId: "IN-WB", coordinates: [87.9, 22.6] },
    { stateName: "Odisha", value: 1387, geoId: "IN-OR", coordinates: [85.1, 20.9] },
    { stateName: "Gujarat", value: 624, geoId: "IN-GJ", coordinates: [71.2, 22.3] },
    { stateName: "Rajasthan", value: 312, geoId: "IN-RJ", coordinates: [74.2, 27.0] },
    { stateName: "Punjab", value: 487, geoId: "IN-PB", coordinates: [75.3, 31.1] },
    { stateName: "Tamil Nadu", value: 942, geoId: "IN-TN", coordinates: [78.7, 11.1] },
    { stateName: "Uttar Pradesh", value: 876, geoId: "IN-UP", coordinates: [80.9, 26.8] },
    { stateName: "Himachal Pradesh", value: 1134, geoId: "IN-HP", coordinates: [77.2, 31.1] },
  ],
  humidity: [
    { stateName: "Kerala", value: 84, geoId: "IN-KL", coordinates: [76.3, 10.5] },
    { stateName: "West Bengal", value: 79, geoId: "IN-WB", coordinates: [87.9, 22.6] },
    { stateName: "Odisha", value: 76, geoId: "IN-OR", coordinates: [85.1, 20.9] },
    { stateName: "Maharashtra", value: 68, geoId: "IN-MH", coordinates: [75.7, 19.8] },
    { stateName: "Karnataka", value: 71, geoId: "IN-KA", coordinates: [76.6, 15.3] },
    { stateName: "Tamil Nadu", value: 66, geoId: "IN-TN", coordinates: [78.7, 11.1] },
    { stateName: "Gujarat", value: 58, geoId: "IN-GJ", coordinates: [71.2, 22.3] },
    { stateName: "Rajasthan", value: 42, geoId: "IN-RJ", coordinates: [74.2, 27.0] },
    { stateName: "Punjab", value: 61, geoId: "IN-PB", coordinates: [75.3, 31.1] },
    { stateName: "Uttar Pradesh", value: 64, geoId: "IN-UP", coordinates: [80.9, 26.8] },
    { stateName: "Madhya Pradesh", value: 59, geoId: "IN-MP", coordinates: [78.7, 23.5] },
    { stateName: "Himachal Pradesh", value: 67, geoId: "IN-HP", coordinates: [77.2, 31.1] },
  ],
};

export const MOCK_ALERTS: AlertItem[] = [
  {
    id: "alert-001",
    severity: "high",
    title: "Heavy rainfall warning — Konkan & Goa coast",
    region: "Maharashtra / Goa",
    timestamp: "2025-07-12T06:30:00+05:30",
  },
  {
    id: "alert-002",
    severity: "high",
    title: "Heatwave alert for western Rajasthan",
    region: "Rajasthan",
    timestamp: "2025-07-11T14:15:00+05:30",
  },
  {
    id: "alert-003",
    severity: "medium",
    title: "Thunderstorm with lightning — Gangetic West Bengal",
    region: "West Bengal",
    timestamp: "2025-07-11T09:45:00+05:30",
  },
  {
    id: "alert-004",
    severity: "medium",
    title: "Flood watch along Brahmaputra basin",
    region: "Assam",
    timestamp: "2025-07-10T18:20:00+05:30",
  },
  {
    id: "alert-005",
    severity: "low",
    title: "Dense fog advisory — Indo-Gangetic plains",
    region: "Uttar Pradesh / Bihar",
    timestamp: "2025-07-10T05:00:00+05:30",
  },
  {
    id: "alert-006",
    severity: "medium",
    title: "Cyclonic circulation over Bay of Bengal",
    region: "Andhra Pradesh / Odisha coast",
    timestamp: "2025-07-09T16:40:00+05:30",
  },
];

export const MOCK_INSIGHTS: InsightItem[] = [
  {
    id: "insight-001",
    text: "Monsoon onset over Kerala was 4 days earlier than the 30-year normal, suggesting above-average June rainfall for the western coast.",
    category: "Seasonal Trend",
  },
  {
    id: "insight-002",
    text: "Rajasthan recorded 3 consecutive days above 42°C — the longest heatwave spell in the region since 2019.",
    category: "Temperature Anomaly",
  },
  {
    id: "insight-003",
    text: "North-east monsoon deficit in Tamil Nadu stands at 12% below LPA; reservoir levels in Cauvery basin remain adequate.",
    category: "Rainfall Deficit",
  },
  {
    id: "insight-004",
    text: "Humidity levels in Mumbai dropped 8% week-on-week despite stable temperatures, indicating drier westerly winds.",
    category: "Humidity Pattern",
  },
];

export const MOCK_UPLOADS: UploadRecord[] = [
  {
    id: "upload-001",
    filename: "imd_station_daily_2025_q2.csv",
    status: "validated",
    uploadedAt: "2025-07-11T11:22:00+05:30",
    rowCount: 18420,
  },
  {
    id: "upload-002",
    filename: "rainfall_gridded_june2025.xlsx",
    status: "validated",
    uploadedAt: "2025-07-10T09:08:00+05:30",
    rowCount: 8760,
  },
  {
    id: "upload-003",
    filename: "aws_humidity_maharashtra_jul.csv",
    status: "processing",
    uploadedAt: "2025-07-12T07:45:00+05:30",
    rowCount: 0,
  },
  {
    id: "upload-004",
    filename: "district_temp_anomaly_2024.csv",
    status: "failed",
    uploadedAt: "2025-07-09T16:30:00+05:30",
    rowCount: 0,
  },
  {
    id: "upload-005",
    filename: "imd_alerts_archive_h1_2025.csv",
    status: "validated",
    uploadedAt: "2025-07-08T13:55:00+05:30",
    rowCount: 2143,
  },
];
