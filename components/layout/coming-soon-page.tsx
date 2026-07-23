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
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Demo preview</p>
          <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground">{description ?? "This section is being prepared for the next release."}</p>
          <p className="text-sm text-muted-foreground">To view more, please <a href="/login" className="text-accent underline">sign in</a> or <a href="/register" className="text-accent underline">create an account</a>.</p>
        </div>
      </div>
    </div>
  );
}
