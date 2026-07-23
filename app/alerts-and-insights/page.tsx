"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequireAuth } from "@/components/auth/require-auth";

function AlertsAndInsightsContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Alerts & Insights</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Weather Alerts and Insights</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Monitor weather alerts, anomalies, and AI-powered insights from the weather data analysis system.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                <div>
                  <p className="text-sm font-medium text-foreground">Heavy Rainfall Warning</p>
                  <p className="text-xs text-muted-foreground">Kerala Region • 2 hours ago</p>
                </div>
                <span className="text-xs text-red-600 font-medium">Critical</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <div>
                  <p className="text-sm font-medium text-foreground">Heat Wave Advisory</p>
                  <p className="text-xs text-muted-foreground">North India • 5 hours ago</p>
                </div>
                <span className="text-xs text-orange-600 font-medium">Warning</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Anomaly Detection</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">AI-powered detection of unusual weather patterns and data anomalies.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">View Anomalies</button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-muted/10">
              <p className="text-sm font-medium text-foreground mb-1">Monsoon Onset Prediction</p>
              <p className="text-xs text-muted-foreground">Based on current oceanic conditions, monsoon onset is predicted to be normal this year with slight delay in eastern regions.</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/10">
              <p className="text-sm font-medium text-foreground mb-1">Temperature Trend Analysis</p>
              <p className="text-xs text-muted-foreground">North India showing 0.5°C above normal temperature trend for the past 30 days. Monitor for potential heat wave conditions.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AlertsAndInsightsPage() {
  return (
    <RequireAuth>
      <AlertsAndInsightsContent />
    </RequireAuth>
  );
}
