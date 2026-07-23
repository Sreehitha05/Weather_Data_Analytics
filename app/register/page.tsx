"use client";

import Link from "next/link";
import { useState } from "react";
import { registerUser } from "@/lib/auth";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      registerUser({ username: username.trim(), password, name });
      window.location.href = "/dashboard";
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Registration failed");
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <Card className="w-full max-w-md overflow-hidden border border-border/70 bg-card shadow-lg">
        <div className="bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-500 px-8 py-10 text-center text-white">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-white/15 text-lg font-semibold tracking-[0.1em]">IMD</div>
          <CardTitle className="text-3xl text-white">Create account</CardTitle>
          <p className="mt-2 text-sm text-slate-100/80">Sign up to explore weather analytics with real-time charts and insights.</p>
        </div>
        <CardContent className="space-y-6 px-8 py-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Username</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                placeholder="Choose a username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                placeholder="Create a password"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-md shadow-accent/10 transition hover:bg-accent/90"
            >
              Create account
            </button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-accent hover:text-accent/80">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
