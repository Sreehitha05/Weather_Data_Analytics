"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequireAuth } from "@/components/auth/require-auth";

function SettingsContent() {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Settings</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Workspace Settings</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Configure your dashboard preferences, notification settings, and account options.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Update your personal information, profile picture, and contact details.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Edit Profile</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Configure email and in-app notifications for weather alerts and updates.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Manage Notifications</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Display Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Customize dashboard layout, theme, and data visualization preferences.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Customize Display</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Set default units (Celsius/Fahrenheit), time zones, and data refresh intervals.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Configure Data</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Update password, enable two-factor authentication, and manage sessions.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Security Settings</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Access</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Manage API keys and configure external integrations.</p>
            <button className="w-full rounded-lg bg-accent/10 text-accent px-3 py-2 text-sm font-medium hover:bg-accent/20 transition-colors">Manage API Keys</button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <RequireAuth>
      <SettingsContent />
    </RequireAuth>
  );
}
