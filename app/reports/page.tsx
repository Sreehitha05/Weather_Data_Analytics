"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequireAuth } from "@/components/auth/require-auth";

function ReportsContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Reports</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Weather Data Reports</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Generate comprehensive reports from weather station data, including monthly summaries, annual trends, and custom analysis.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Generate monthly weather reports with temperature, rainfall, and humidity statistics.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Generate Report</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Annual Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Year-over-year analysis of weather patterns and climate trends.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Generate Report</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Station Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Detailed analysis for specific weather stations or regions.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Generate Report</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Extreme Events</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Reports on extreme weather events and anomalies.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Generate Report</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Custom Export</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Export data in CSV, PDF, or Excel formats with custom parameters.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Create Export</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scheduled Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Set up automated report generation and delivery schedules.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Configure Schedule</button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  return (
    <RequireAuth>
      <ReportsContent />
    </RequireAuth>
  );
}
