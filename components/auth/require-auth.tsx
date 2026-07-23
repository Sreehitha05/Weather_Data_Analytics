"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const u = getCurrentUser();
      if (!u) {
        router.push("/login");
      }
    } catch {
      router.push("/login");
    } finally {
      setChecked(true);
    }
  }, [router]);

  if (!checked) {
    return <div className="mx-auto max-w-md">Checking authentication…</div>;
  }

  return <>{children}</>;
}
