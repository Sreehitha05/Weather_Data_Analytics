"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequireAuth } from "@/components/auth/require-auth";

function ForecastingContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Forecasting</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Weather Forecasting Models</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Run numerical weather prediction models and generate short-term and long-term forecasts for any region.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Short-term Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Generate 3-7 day weather forecasts with high resolution.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Run Forecast</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Extended Range</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Seasonal and extended range predictions (15-30 days).</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Run Forecast</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scenario Simulator</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Model different weather scenarios and their impacts.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Run Simulation</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ensemble Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Run multiple model ensembles for probability-based forecasts.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Run Ensemble</button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Forecasts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/10">
              <div>
                <p className="text-sm font-medium text-foreground">North India Monsoon Forecast</p>
                <p className="text-xs text-muted-foreground">Valid until Jun 30, 2024</p>
              </div>
              <span className="text-xs text-blue-600 font-medium">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/10">
              <div>
                <p className="text-sm font-medium text-foreground">Coastal Cyclone Alert</p>
                <p className="text-xs text-muted-foreground">Valid until May 15, 2024</p>
              </div>
              <span className="text-xs text-orange-600 font-medium">Warning</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ForecastingPage() {
  return (
    <RequireAuth>
      <ForecastingContent />
    </RequireAuth>
  );
}
