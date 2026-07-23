"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequireAuth } from "@/components/auth/require-auth";

function DataUploadContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Data Upload</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Upload Weather Data</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Upload weather station data in CSV, NetCDF, or other supported formats. Data will be validated and processed for analysis.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>CSV Upload</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Upload weather station data in CSV format with standard column headers.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Select CSV File</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>NetCDF Upload</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Upload gridded weather data in NetCDF format for spatial analysis.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Select NetCDF File</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Batch Upload</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Upload multiple files at once with automatic validation and processing.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Batch Upload</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Integration</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Configure automatic data ingestion from external weather APIs.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Configure API</button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/10">
              <div>
                <p className="text-sm font-medium text-foreground">station_data_jan2024.csv</p>
                <p className="text-xs text-muted-foreground">Uploaded on Jan 15, 2024 • 2.4 MB</p>
              </div>
              <span className="text-xs text-green-600 font-medium">Completed</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/10">
              <div>
                <p className="text-sm font-medium text-foreground">regional_rainfall.nc</p>
                <p className="text-xs text-muted-foreground">Uploaded on Jan 10, 2024 • 15.8 MB</p>
              </div>
              <span className="text-xs text-green-600 font-medium">Completed</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DataUploadPage() {
  return (
    <RequireAuth>
      <DataUploadContent />
    </RequireAuth>
  );
}
