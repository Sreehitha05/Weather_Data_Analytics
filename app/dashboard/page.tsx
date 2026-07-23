"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoPage } from "@/components/layout/demo-page";
import { RequireAuth } from "@/components/auth/require-auth";
import { getDashboardKPIs, getTemperatureTrend } from "@/lib/data";
import type { TimeSeriesPoint, WeatherKPI } from "@/lib/types";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const rangeOptions = ["1Y", "5Y", "10Y", "50Y", "Custom"] as const;

type RangeKey = (typeof rangeOptions)[number];

function Sparkline({ data }: { data: number[] }) {
  const sparkData = data.map((value, index) => ({ value, index }));

  return (
    <div className="h-16 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={sparkData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(14,165,233,0.75)" />
              <stop offset="100%" stopColor="rgba(14,165,233,0.12)" />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke="hsl(var(--accent))"
            fill="url(#sparkGradient)"
            strokeWidth={2}
            dot={false}
            activeDot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function formatMetric(value: number, unit: string) {
  return `${value.toLocaleString()}${unit}`;
}

function DashboardContent() {
  const [kpis, setKpis] = useState<WeatherKPI[] | null>(null);
  const [trendData, setTrendData] = useState<TimeSeriesPoint[] | null>(null);
  const [range, setRange] = useState<RangeKey>("1Y");

  useEffect(() => {
    getDashboardKPIs().then(setKpis);
  }, []);

  useEffect(() => {
    getTemperatureTrend(range).then(setTrendData);
  }, [range]);

  return (
    <DemoPage title="Dashboard" description="Weather intelligence at a glance (demo)">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {kpis === null
          ? Array.from({ length: 6 }).map((_, index) => (
              <Card key={index}>
                <CardContent className="h-36 animate-pulse bg-slate-950/5" />
              </Card>
            ))
          : kpis.map((kpi) => (
              <Card key={kpi.label}>
                <CardHeader>
                  <CardTitle>{kpi.label}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-3xl font-semibold text-foreground">
                        {formatMetric(kpi.value, kpi.unit)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {kpi.trendDirection === "up" ? "Improving" : "Softening"} {kpi.trendPercent}%
                      </p>
                    </div>
                    <div className={kpi.trendDirection === "up" ? "rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-400" : "rounded-full bg-red-500/10 px-3 py-1 text-sm font-semibold text-red-400"}>
                      {kpi.trendDirection === "up" ? "+" : "-"}{kpi.trendPercent}%
                    </div>
                  </div>
                  <Sparkline data={kpi.sparklineData} />
                </CardContent>
              </Card>
            ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>Weather trend</CardTitle>
              <p className="text-sm text-muted-foreground">Temperature, rainfall and humidity across the last {range.toLowerCase()}.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {rangeOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRange(option)}
                  className={`rounded-full border px-3 py-1 text-sm transition ${range === option ? "border-accent bg-accent/10 text-accent" : "border-border/70 bg-transparent text-muted-foreground hover:border-accent hover:text-foreground"}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </CardHeader>

          <CardContent>
            <div className="h-[320px] w-full">
              {trendData ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={trendData} margin={{ top: 16, right: 24, bottom: 8, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                    <XAxis dataKey="date" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} tickLine={false} axisLine={false} />
                    <YAxis yAxisId="left" orientation="left" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} tickLine={false} axisLine={false} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 16, border: "none", boxShadow: "0 12px 34px rgba(15, 23, 42, 0.15)", background: "rgba(15,23,42,0.98)" }} />
                    <Legend wrapperStyle={{ paddingTop: 8 }} />
                    <Area yAxisId="right" type="monotone" dataKey="rainfall" name="Rainfall (mm)" fill="rgba(14,165,233,0.18)" stroke="hsl(var(--chart-1))" strokeWidth={2} activeDot={{ r: 4 }} />
                    <Line yAxisId="left" type="monotone" dataKey="temperature" name="Temperature (°C)" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={{ r: 3 }} />
                    <Line yAxisId="left" type="monotone" dataKey="humidity" name="Humidity (%)" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">Loading chart…</div>
              )}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-border/70 bg-muted p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Peak temp</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">39.8°C</p>
                <p className="text-sm text-muted-foreground">Highest heat recorded this season</p>
              </div>
              <div className="rounded-3xl border border-border/70 bg-muted p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Rainfall total</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">847 mm</p>
                <p className="text-sm text-muted-foreground">Monsoon cumulative 30-day total</p>
              </div>
              <div className="rounded-3xl border border-border/70 bg-muted p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Humidity avg</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">68%</p>
                <p className="text-sm text-muted-foreground">Air moisture steady across regions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Forecast pulse</CardTitle>
            <p className="text-sm text-muted-foreground">Quick view of weather momentum and regional signals.</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData ?? []} margin={{ top: 12, right: 12, bottom: 8, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                  <XAxis dataKey="date" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 16, border: "none", boxShadow: "0 12px 34px rgba(15, 23, 42, 0.15)", background: "rgba(15,23,42,0.98)" }} />
                  <Bar dataKey="rainfall" name="Rainfall" fill="hsl(var(--chart-1))" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              <div className="rounded-3xl border border-border/70 bg-muted p-4">
                <p className="text-sm font-medium text-foreground">Monsoon strength</p>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-3 w-3/4 rounded-full bg-sky-500" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">75% of normal intensity, with stronger alerts along west coast.</p>
              </div>

              <div className="rounded-3xl border border-border/70 bg-muted p-4">
                <p className="text-sm font-medium text-foreground">Regional watch list</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>Rajasthan: Heatwave alert remains active</li>
                  <li>Kerala: Heavy rainfall expected next 48h</li>
                  <li>West Bengal: Thunderstorm probability 68%</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="border border-sky-500/15 bg-sky-500/5">
          <CardHeader>
            <CardTitle>Station coverage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-foreground">142</p>
            <p className="mt-2 text-sm text-muted-foreground">Active observing stations contributing hourly weather updates.</p>
          </CardContent>
        </Card>
        <Card className="border border-emerald-500/15 bg-emerald-500/5">
          <CardHeader>
            <CardTitle>Forecast confidence</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-foreground">92%</p>
            <p className="mt-2 text-sm text-muted-foreground">Model alignment across temperature, rainfall and humidity predictions.</p>
          </CardContent>
        </Card>
        <Card className="border border-violet-500/15 bg-violet-500/5">
          <CardHeader>
            <CardTitle>Actionable insight</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Watch for coastal heavy showers and inland heat spikes—schedule alerts and monitor humidity shifts.</p>
          </CardContent>
        </Card>
      </section>
    </DemoPage>
  );
}

export default function DashboardPage() {
  return (
    <RequireAuth>
      <DashboardContent />
    </RequireAuth>
  );
}
