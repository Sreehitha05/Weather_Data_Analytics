"use client";

import { getCurrentUser, updateProfile } from "@/lib/auth";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<{ username: string; email?: string; name?: string } | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    const u = getCurrentUser();
    setUser(u);
    setName(u?.name ?? "");
  }, []);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      const updated = updateProfile({ name });
      setUser(updated);
      alert("Profile saved");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Unable to save");
    }
  }

  if (!user) {
    return <div>Please sign in to view your profile. <a href="/login" className="text-accent">Sign in</a></div>;
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h2 className="text-2xl font-semibold text-foreground">Profile</h2>
      <div className="rounded-card border border-border/70 bg-card p-4 space-y-2">
        <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Username:</span> {user.username}</p>
        <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Email:</span> {user.email ?? "-"}</p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Full name</label>
          <input 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            className="w-full rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" 
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <button className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent/90 transition-colors" type="submit">Save changes</button>
        </div>
      </form>
    </div>
  );
}
