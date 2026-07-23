"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DemoPage({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="space-y-6 animate-[fadeIn_0.35s_ease-out]">
      <div className="rounded-card border border-border/70 bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Demo preview</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>}
      </div>

      <section className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">This is a demo preview of the section. It contains sample cards and dummy data to illustrate UI and flows.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Upload station CSV</li>
              <li>View recent uploads</li>
              <li>Run forecast simulation</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {children}
    </div>
  );
}
