"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoPage } from "@/components/layout/demo-page";
import { RequireAuth } from "@/components/auth/require-auth";

type KPI = { id: string; label: string; value: string };

function DashboardContent() {
  const [kpis, setKpis] = useState<KPI[] | null>(null);

  useEffect(() => {
    // load dummy KPI data for demo
    setTimeout(() => {
      setKpis([
        { id: "1", label: "Avg Temperature", value: "28.4°C" },
        { id: "2", label: "Total Rainfall (30d)", value: "124 mm" },
        { id: "3", label: "Avg Humidity", value: "67%" },
      ]);
    }, 500);
  }, []);

  return (
    <DemoPage title="Dashboard" description="Weather intelligence at a glance (demo)">
      <section className="grid gap-4 sm:grid-cols-3">
        {kpis === null
          ? Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">Loading…</CardContent>
              </Card>
            ))
          : kpis.map((kpi) => (
              <Card key={kpi.id}>
                <CardHeader>
                  <CardTitle>{kpi.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">{kpi.value}</div>
                </CardContent>
              </Card>
            ))}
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
