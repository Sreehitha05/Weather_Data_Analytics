"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequireAuth } from "@/components/auth/require-auth";

function VisualizationsContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Visualizations</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Data Visualizations</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Create interactive charts, maps, and visualizations to explore weather patterns and trends.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Time Series Charts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Plot temperature, rainfall, and other variables over time.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Create Chart</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Heat Maps</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Visualize spatial data with color-coded heat maps.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Create Heat Map</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Wind Rose</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Display wind direction and speed distribution.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Create Wind Rose</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spatial Maps</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Interactive maps with station locations and data overlays.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Create Map</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scatter Plots</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Analyze correlations between different weather variables.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Create Plot</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Custom Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Build custom dashboards with multiple visualizations.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Build Dashboard</button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function VisualizationsPage() {
  return (
    <RequireAuth>
      <VisualizationsContent />
    </RequireAuth>
  );
}
