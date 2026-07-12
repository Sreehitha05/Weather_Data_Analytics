"use client";

import { formatDistanceToNow } from "date-fns";
import dynamic from "next/dynamic";
import { Droplets, Gauge, Sparkles, Thermometer, TrendingDown, TrendingUp } from "lucide-react";
import type { Layout } from "plotly.js";
import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getAIInsights, getDashboardKPIs, getRecentUploads, getStateMapData, getTemperatureTrend } from "@/lib/data";
import type { InsightItem, StateMapData, TimeSeriesPoint, UploadRecord, WeatherKPI } from "@/lib/types";
import { cn } from "@/lib/utils";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

type MetricKey = "temperature" | "rainfall" | "humidity";

type RangeKey = "1Y" | "5Y" | "10Y" | "50Y" | "Custom";

const rangeOptions: RangeKey[] = ["1Y", "5Y", "10Y", "50Y", "Custom"];

const metricColors: Record<MetricKey, string> = {
  temperature: "hsl(var(--accent))",
  rainfall: "hsl(var(--success))",
  humidity: "hsl(var(--warning))",
};

const mapMetricMeta: Record<MetricKey, { title: string; unit: string; accentColor: string }> = {
  temperature: { title: "Temperature", unit: "°C", accentColor: "#f59e0b" },
  rainfall: { title: "Rainfall", unit: "mm", accentColor: "#06b6d4" },
  humidity: { title: "Humidity", unit: "%", accentColor: "#8b5cf6" },
};

const indiaGeoJson = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      id: "IN-RJ",
      properties: { name: "Rajasthan" },
      geometry: { type: "Polygon", coordinates: [[[69.5, 30.1], [71.2, 31.3], [75.7, 30.2], [74.8, 27.5], [71.7, 24.1], [69.2, 25.6], [69.5, 30.1]]] },
    },
    {
      type: "Feature",
      id: "IN-GJ",
      properties: { name: "Gujarat" },
      geometry: { type: "Polygon", coordinates: [[[68.2, 24.0], [71.2, 24.8], [73.6, 23.2], [73.2, 20.8], [70.8, 20.2], [68.8, 22.0], [68.2, 24.0]]] },
    },
    {
      type: "Feature",
      id: "IN-MH",
      properties: { name: "Maharashtra" },
      geometry: { type: "Polygon", coordinates: [[[72.0, 22.3], [75.1, 23.0], [78.6, 20.9], [77.7, 16.8], [74.1, 15.6], [71.5, 18.8], [72.0, 22.3]]] },
    },
    {
      type: "Feature",
      id: "IN-KA",
      properties: { name: "Karnataka" },
      geometry: { type: "Polygon", coordinates: [[[74.0, 18.0], [77.7, 18.8], [79.3, 16.0], [78.4, 12.7], [75.3, 12.3], [73.0, 14.6], [74.0, 18.0]]] },
    },
    {
      type: "Feature",
      id: "IN-TN",
      properties: { name: "Tamil Nadu" },
      geometry: { type: "Polygon", coordinates: [[[76.0, 13.7], [80.5, 14.7], [80.0, 9.5], [77.8, 8.1], [75.6, 10.5], [76.0, 13.7]]] },
    },
    {
      type: "Feature",
      id: "IN-KL",
      properties: { name: "Kerala" },
      geometry: { type: "Polygon", coordinates: [[[74.8, 12.7], [77.6, 13.0], [77.2, 8.4], [75.4, 8.6], [74.8, 12.7]]] },
    },
    {
      type: "Feature",
      id: "IN-WB",
      properties: { name: "West Bengal" },
      geometry: { type: "Polygon", coordinates: [[[85.7, 27.2], [89.6, 27.2], [89.2, 22.8], [86.2, 21.6], [84.7, 24.0], [85.7, 27.2]]] },
    },
    {
      type: "Feature",
      id: "IN-UP",
      properties: { name: "Uttar Pradesh" },
      geometry: { type: "Polygon", coordinates: [[[77.0, 30.8], [81.8, 30.8], [82.3, 24.9], [78.6, 24.2], [76.2, 26.6], [77.0, 30.8]]] },
    },
    {
      type: "Feature",
      id: "IN-MP",
      properties: { name: "Madhya Pradesh" },
      geometry: { type: "Polygon", coordinates: [[[74.4, 26.9], [79.7, 26.4], [81.0, 22.6], [77.1, 20.3], [74.9, 22.1], [74.4, 26.9]]] },
    },
    {
      type: "Feature",
      id: "IN-OR",
      properties: { name: "Odisha" },
      geometry: { type: "Polygon", coordinates: [[[81.2, 22.6], [86.2, 22.7], [86.6, 18.6], [82.6, 17.0], [80.4, 19.1], [81.2, 22.6]]] },
    },
    {
      type: "Feature",
      id: "IN-PB",
      properties: { name: "Punjab" },
      geometry: { type: "Polygon", coordinates: [[[73.2, 32.8], [76.4, 32.8], [76.4, 29.3], [73.5, 29.7], [73.2, 32.8]]] },
    },
    {
      type: "Feature",
      id: "IN-HP",
      properties: { name: "Himachal Pradesh" },
      geometry: { type: "Polygon", coordinates: [[[75.8, 33.2], [78.4, 33.2], [78.0, 30.7], [76.1, 30.8], [75.8, 33.2]]] },
    },
  ],
} as const;

function formatMetricValue(value: number, unit: string) {
  if (unit === "%") {
    return `${value.toFixed(0)}${unit}`;
  }

  if (unit === "°C") {
    return `${value.toFixed(1)}${unit}`;
  }

  if (unit === "mm") {
    return `${value.toLocaleString()}${unit}`;
  }

  return `${value.toFixed(0)}${unit}`;
}

function getTrendTone(label: string, direction: "up" | "down") {
  const isPositive = label.toLowerCase().includes("humidity") ? direction === "down" : direction === "up";

  if (isPositive) {
    return {
      className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      icon: TrendingUp,
    };
  }

  return {
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    icon: TrendingDown,
  };
}

function getSparklinePath(values: number[]) {
  if (!values.length) return "";
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;

  return values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * 100;
      const y = 100 - ((value - min) / span) * 100;
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

function EmptyState({ title, description, icon: Icon }: { title: string; description: string; icon: typeof Sparkles }) {
  return (
    <div className="flex min-h-[180px] flex-col items-center justify-center rounded-card border border-dashed border-border/70 bg-muted/20 px-6 py-8 text-center">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export default function DashboardPage() {
  const [kpis, setKpis] = useState<WeatherKPI[]>([]);
  const [trend, setTrend] = useState<TimeSeriesPoint[]>([]);
  const [recentUploads, setRecentUploads] = useState<UploadRecord[]>([]);
  const [insights, setInsights] = useState<InsightItem[]>([]);
  const [range, setRange] = useState<RangeKey>("1Y");
  const [metric, setMetric] = useState<MetricKey>("temperature");
  const [mapData, setMapData] = useState<StateMapData[]>([]);
  const [loading, setLoading] = useState(true);
  const [mapLoading, setMapLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      const [kpiData, trendData, uploadsData, insightsData] = await Promise.all([
        getDashboardKPIs(),
        getTemperatureTrend(range),
        getRecentUploads(),
        getAIInsights(),
      ]);

      setKpis(kpiData);
      setTrend(trendData);
      setRecentUploads(uploadsData);
      setInsights(insightsData);
      setLoading(false);
    }

    loadDashboard();
  }, [range]);

  useEffect(() => {
    async function loadStateMap() {
      setMapLoading(true);
      const stateData = await getStateMapData(metric);
      setMapData(stateData);
      setMapLoading(false);
    }

    loadStateMap();
  }, [metric]);

  const titleMap = useMemo(
    () => ({
      temperature: "Temperature",
      rainfall: "Rainfall",
      humidity: "Humidity",
    }),
    []
  );

  const trendData = useMemo(() => {
    const currentMetric = metric;

    return trend.map((point) => ({
      ...point,
      value: currentMetric === "temperature" ? point.temperature : currentMetric === "rainfall" ? point.rainfall : point.humidity,
    }));
  }, [metric, trend]);

  const mapMetricConfig = mapMetricMeta[metric];

  const mapValueRange = useMemo(() => {
    if (!mapData.length) {
      return { min: 0, max: 1 };
    }

    const values = mapData.map((entry) => entry.value);
    return {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  }, [mapData]);

  const mapTrace = useMemo(() => {
    if (!mapData.length) {
      return null;
    }

    return {
      type: "choropleth" as const,
      locationmode: "geojson-id" as const,
      locations: mapData.map((entry) => entry.geoId),
      z: mapData.map((entry) => entry.value),
      zmin: mapValueRange.min,
      zmax: mapValueRange.max,
      colorscale: [[0, "#f8fafc"], [1, mapMetricConfig.accentColor]],
      hovertemplate: `<b>%{customdata}</b><br>${mapMetricConfig.title}: %{z:${mapMetricConfig.unit === "%" ? "0" : ".1f"}}${mapMetricConfig.unit}<extra></extra>`,
      customdata: mapData.map((entry) => entry.stateName),
      marker: {
        line: { color: "rgba(15, 23, 42, 0.35)", width: 1 },
      },
      geojson: indiaGeoJson,
      featureidkey: "id",
      showscale: false,
    };
  }, [mapData, mapMetricConfig.accentColor, mapMetricConfig.title, mapMetricConfig.unit, mapValueRange.max, mapValueRange.min]);

  const mapLayout = useMemo<Partial<Layout>>(
    () => ({
      margin: { l: 0, r: 0, t: 0, b: 0 },
      paper_bgcolor: "rgba(0,0,0,0)",
      plot_bgcolor: "rgba(0,0,0,0)",
      hovermode: "closest",
      geo: {
        projection: { type: "mercator" },
        showframe: false,
        showcoastlines: false,
        showland: true,
        landcolor: "rgba(15, 23, 42, 0.06)",
        countrycolor: "rgba(148, 163, 184, 0.25)",
        bgcolor: "rgba(0,0,0,0)",
        fitbounds: "locations",
      },
    }),
    []
  );

  return (
    <div className="space-y-6 animate-[fadeIn_0.35s_ease-out]">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Operations overview</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Weather intelligence at a glance</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Monitor the latest weather metrics, rainfall patterns, and operational signals across India.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-6">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <Card key={`kpi-skeleton-${index}`} className="animate-[fadeIn_0.35s_ease-out]">
                <CardContent className="p-5">
                  <Skeleton className="mb-3 h-10 w-10 rounded-full" />
                  <Skeleton className="mb-3 h-4 w-24" />
                  <Skeleton className="mb-3 h-8 w-20" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="mt-4 h-8 w-full" />
                </CardContent>
              </Card>
            ))
          : kpis.length > 0
            ? kpis.map((kpi, index) => {
              const tone = getTrendTone(kpi.label, kpi.trendDirection);
              const Icon = tone.icon;
              const iconMap = {
                "Avg Temperature": Thermometer,
                "Max Temperature": Thermometer,
                "Min Temperature": Thermometer,
                "Total Rainfall": Droplets,
                "Avg Humidity": Droplets,
                "Avg Pressure": Gauge,
              } as const;
              const CategoryIcon = iconMap[kpi.label as keyof typeof iconMap] ?? Sparkles;
              const accentClass = kpi.label.includes("Temperature") ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : kpi.label.includes("Rainfall") ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" : kpi.label.includes("Humidity") ? "bg-violet-500/10 text-violet-600 dark:text-violet-400" : "bg-accent/10 text-accent";
              return (
                <Card key={kpi.label} className="animate-[fadeIn_0.35s_ease-out]" style={{ animationDelay: `${index * 80}ms` }}>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", accentClass)}>
                        <CategoryIcon className="h-4 w-4" />
                      </div>
                      <div className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium", tone.className)}>
                        <Icon className="h-3.5 w-3.5" />
                        {kpi.trendPercent > 0 ? "+" : ""}
                        {kpi.trendPercent.toFixed(1)}%
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground">{kpi.label}</p>
                      <p className={cn("mt-1 text-2xl font-semibold text-foreground font-numeric")}>{formatMetricValue(kpi.value, kpi.unit)}</p>
                    </div>
                    <div className="mt-4 h-8">
                      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
                        <path d={getSparklinePath(kpi.sparklineData)} stroke="currentColor" strokeWidth="2.5" fill="none" className="text-accent/70" />
                      </svg>
                    </div>
                  </CardContent>
                </Card>
              );
            })
            : <div className="sm:col-span-2 md:col-span-3 2xl:col-span-6"><EmptyState title="No KPI data yet" description="Add a data feed to populate the dashboard summary cards." icon={Sparkles} /></div>}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <Card className="animate-[fadeIn_0.35s_ease-out]">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 pb-4">
            <div>
              <CardTitle>Weather trend</CardTitle>
              <p className="text-sm text-muted-foreground">{titleMap[metric]} over time</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-full border border-border/70 bg-muted/40 p-1">
                {(["temperature", "rainfall", "humidity"] as MetricKey[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setMetric(value)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                      metric === value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
                    )}
                  >
                    {value === "temperature" ? "Temperature" : value === "rainfall" ? "Rainfall" : "Humidity"}
                  </button>
                ))}
              </div>
              <div className="flex rounded-full border border-border/70 bg-muted/40 p-1">
                {rangeOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setRange(option)}
                    className={cn(
                      "rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors",
                      range === option ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-[320px] w-full" />
            ) : trend.length > 0 ? (
              <div className="h-[320px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke={metricColors[metric]} strokeWidth={2.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState title="No trend data yet" description="Historical weather values will appear here once the dataset is available." icon={Sparkles} />
            )}
          </CardContent>
        </Card>

        <Card className="animate-[fadeIn_0.35s_ease-out]">
          <CardHeader>
            <CardTitle>State-wise Overview</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-[320px] w-full" />
            ) : mapLoading ? (
              <Skeleton className="h-[320px] w-full" />
            ) : mapData.length > 0 ? (
              <div className="space-y-3">
                <div className="h-[320px] w-full overflow-hidden rounded-card border border-border/70 bg-muted/10">
                  <Plot
                    data={mapTrace ? [mapTrace] : []}
                    layout={mapLayout}
                    config={{ displayModeBar: false, responsive: true }}
                    onClick={(event) => {
                      const stateName = event.points?.[0]?.customdata;
                      if (stateName) {
                        console.log("Selected state:", stateName);
                        // TODO: navigate to Explore Data pre-filtered when routing is wired up.
                      }
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full rounded-full" style={{ background: `linear-gradient(90deg, #f8fafc 0%, ${mapMetricConfig.accentColor} 100%)` }} />
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>{formatMetricValue(mapValueRange.min, mapMetricConfig.unit)}</span>
                    <span>{formatMetricValue(mapValueRange.max, mapMetricConfig.unit)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <EmptyState title="No map data yet" description="State values will appear here once the metric feed is populated." icon={Sparkles} />
            )}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="animate-[fadeIn_0.35s_ease-out] lg:col-span-1">
          <CardHeader>
            <CardTitle>Rainfall by month</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-[260px] w-full" />
            ) : trend.length > 0 ? (
              <div className="h-[260px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trend.slice(0, 6).map((point, index) => ({ month: point.date.slice(0, 7), rainfall: point.rainfall, index }))}>
                    <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="rainfall" fill="hsl(var(--success))" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState title="No rainfall data yet" description="Monthly rainfall values will appear here once the dataset is available." icon={Sparkles} />
            )}
          </CardContent>
        </Card>

        <Card className="animate-[fadeIn_0.35s_ease-out] lg:col-span-1">
          <CardHeader>
            <CardTitle>Humidity vs Pressure</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-[260px] w-full" />
            ) : trend.length > 0 ? (
              <div className="h-[260px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
                    <XAxis dataKey="humidity" name="Humidity" type="number" domain={[40, 90]} tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <YAxis dataKey="pressure" name="Pressure" type="number" domain={[980, 1030]} tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                    <Scatter data={trend.slice(0, 8)} fill="hsl(var(--accent))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState title="No humidity data yet" description="Humidity and pressure comparisons will appear here once data is available." icon={Sparkles} />
            )}
          </CardContent>
        </Card>

        <Card className="animate-[fadeIn_0.35s_ease-out] lg:col-span-1">
          <CardHeader>
            <CardTitle>Cloud Cover Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState title="No heatmap data yet" description="Cloud-cover insights will appear here once the dataset is available." icon={Sparkles} />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="animate-[fadeIn_0.35s_ease-out]">
          <CardHeader>
            <CardTitle>Recent Uploads</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {loading ? (
              Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-14 w-full" />)
            ) : recentUploads.length > 0 ? (
              recentUploads.map((upload) => {
                const statusClasses = {
                  validated: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                  processing: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                  failed: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
                };

                return (
                  <div key={upload.id} className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border/70 bg-muted/20 px-3 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{upload.filename}</p>
                      <p className="text-xs text-muted-foreground">{upload.rowCount.toLocaleString()} rows • {formatDistanceToNow(new Date(upload.uploadedAt), { addSuffix: true })}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium", statusClasses[upload.status])}>{upload.status}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <EmptyState title="No uploads yet" description="Uploads and validation status will appear here as soon as data is imported." icon={Sparkles} />
            )}
          </CardContent>
        </Card>

        <Card className="animate-[fadeIn_0.35s_ease-out]">
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {loading ? (
              Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-14 w-full" />)
            ) : insights.length > 0 ? (
              insights.map((insight) => (
                <div key={insight.id} className="flex gap-3 rounded-card border border-border/70 bg-muted/20 p-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{insight.text}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{insight.category}</p>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState title="No insights yet" description="Insights generated from incoming data will show up here automatically." icon={Sparkles} />
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
