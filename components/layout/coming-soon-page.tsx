import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";

type ComingSoonPageProps = {
  title: string;
  description?: string;
  icon?: LucideIcon;
};

export function ComingSoonPage({ title, description, icon: Icon = Sparkles }: ComingSoonPageProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center rounded-card border border-dashed border-border/70 bg-card/80 p-6 text-center shadow-sm sm:p-8">
      <div className="max-w-md space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Icon className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Coming soon</p>
          <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground">This module is under development.</p>
          <p className="text-sm text-muted-foreground">
            {description ?? "This section is being prepared for the next release."}
          </p>
        </div>
      </div>
    </div>
  );
}
