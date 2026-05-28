"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { LockKeyhole, Scissors } from "lucide-react";
import { useAuth, type UserRole } from "@/lib/auth";

export default function ProtectedRoute({
  children,
  role
}: {
  children: React.ReactNode;
  role: UserRole;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { loading, profile, user } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace(role === "admin" ? `/dashboard/admin/login?next=${encodeURIComponent(pathname)}` : `/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, pathname, role, router, user]);

  if (loading || (!profile && user)) {
    return (
      <main className="grid min-h-screen place-items-center bg-salon-paper px-4">
        <div className="rounded-[8px] border border-salon-line bg-white p-8 text-center shadow-soft">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-salon-ink text-white">
            <Scissors size={20} />
          </div>
          <p className="mt-5 font-display text-3xl font-semibold">Preparing your secure salon space</p>
          <p className="mt-2 text-sm text-salon-muted">Checking session and role permissions...</p>
        </div>
      </main>
    );
  }

  if (!user) return null;

  if (profile?.role !== role) {
    return (
      <main className="paper-grain grid min-h-screen place-items-center px-4">
        <section className="max-w-lg rounded-[8px] border border-salon-line bg-white/84 p-8 text-center shadow-luxury backdrop-blur-xl">
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-salon-ink text-white">
            <LockKeyhole size={22} />
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-salon-goldDark">Access denied</p>
          <h1 className="mt-3 font-display text-5xl font-semibold">This area is reserved</h1>
          <p className="mt-4 text-sm leading-7 text-salon-muted">
            Your current account does not have permission to open this dashboard.
          </p>
          <Link className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-salon-ink px-6 text-sm font-semibold text-white" href="/">
            Return to salon
          </Link>
        </section>
      </main>
    );
  }

  return children;
}
