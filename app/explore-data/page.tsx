"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequireAuth } from "@/components/auth/require-auth";

function ExploreDataContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Explore Data</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Weather Data Catalog</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Browse and explore weather station data, satellite imagery, and radar observations from the IMD network.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Station Catalog</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Browse 5,000+ weather stations across India with historical data.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Browse Stations</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Satellite Data</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Access INSAT satellite imagery and cloud cover data.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">View Satellite</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Radar Data</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Doppler radar observations for precipitation tracking.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">View Radar</button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Data Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/10">
              <div>
                <p className="text-sm font-medium text-foreground">Delhi Station - Temperature</p>
                <p className="text-xs text-muted-foreground">Updated 5 minutes ago</p>
              </div>
              <span className="text-xs text-green-600 font-medium">Live</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/10">
              <div>
                <p className="text-sm font-medium text-foreground">Mumbai Coastal - Rainfall</p>
                <p className="text-xs text-muted-foreground">Updated 12 minutes ago</p>
              </div>
              <span className="text-xs text-green-600 font-medium">Live</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/10">
              <div>
                <p className="text-sm font-medium text-foreground">Kolkata - Humidity</p>
                <p className="text-xs text-muted-foreground">Updated 8 minutes ago</p>
              </div>
              <span className="text-xs text-green-600 font-medium">Live</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ExploreDataPage() {
  return (
    <RequireAuth>
      <ExploreDataContent />
    </RequireAuth>
  );
}
