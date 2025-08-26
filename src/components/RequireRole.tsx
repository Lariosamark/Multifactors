"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

type Role = "admin" | "employee" | "user";

export default function RequireRole({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles: Role[];
}) {
  const { profile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!profile) {
      router.push("/login"); // not logged in
    } else if (!allowedRoles.includes(profile.role)) {
      router.push("/unauthorized"); // custom page for "no access"
    }
  }, [profile, router, allowedRoles]);

  // Don’t render until we know the role
  if (!profile) return null;

  return <>{children}</>;
}
