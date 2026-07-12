/**
 * Data access layer — mock implementations today, FastAPI tomorrow.
 *
 * Replace the body of each function with a fetch() call to the FastAPI backend
 * when ready. Function signatures and return types should not need to change.
 *
 * Example migration:
 *   export async function getDashboardKPIs(): Promise<WeatherKPI[]> {
 *     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/kpis`);
 *     if (!res.ok) throw new Error("Failed to fetch KPIs");
 *     return res.json();
 *   }
 */

import type {
  AlertItem,
  InsightItem,
  StateMapData,
  TimeSeriesPoint,
  UploadRecord,
  WeatherKPI,
} from "@/lib/types";

import {
  MOCK_ALERTS,
  MOCK_INSIGHTS,
  MOCK_KPIS,
  MOCK_STATE_MAP,
  MOCK_UPLOADS,
  getMockTemperatureTrend,
} from "./mock";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getDashboardKPIs(): Promise<WeatherKPI[]> {
  await delay(380);
  return MOCK_KPIS;
}

export async function getTemperatureTrend(
  range: string
): Promise<TimeSeriesPoint[]> {
  await delay(420);
  return getMockTemperatureTrend(range);
}

export async function getStateMapData(metric: string): Promise<StateMapData[]> {
  await delay(350);
  return MOCK_STATE_MAP[metric] ?? MOCK_STATE_MAP.temperature;
}

export async function getRecentAlerts(): Promise<AlertItem[]> {
  await delay(310);
  return MOCK_ALERTS;
}

export async function getAIInsights(): Promise<InsightItem[]> {
  await delay(460);
  return MOCK_INSIGHTS;
}

export async function getRecentUploads(): Promise<UploadRecord[]> {
  await delay(340);
  return MOCK_UPLOADS;
}
