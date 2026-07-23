"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { loginUser } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      loginUser(username.trim(), password);
      alert("Logged in — redirecting to dashboard");
      router.push("/dashboard");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Login failed");
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-sm font-semibold text-accent mx-auto">
          IMD
        </div>
        <h2 className="text-2xl font-semibold text-foreground">Sign in</h2>
        <p className="text-sm text-muted-foreground">Enter your credentials to access the dashboard</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Username</label>
          <input 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            className="w-full rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" 
            placeholder="Enter your username"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            className="w-full rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" 
            placeholder="Enter your password"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <button className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent/90 transition-colors" type="submit">Sign in</button>
        </div>
        
        <div className="text-center">
          <a href="/register" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Don&apos;t have an account? Create account</a>
        </div>
      </form>
    </div>
  );
}
