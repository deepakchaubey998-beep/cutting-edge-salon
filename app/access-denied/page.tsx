import Link from "next/link";
import { LockKeyhole } from "lucide-react";

export default function AccessDeniedPage() {
  return (
    <main className="paper-grain grid min-h-screen place-items-center px-4">
      <section className="max-w-lg rounded-[8px] border border-salon-line bg-white/84 p-8 text-center shadow-luxury backdrop-blur-xl">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-salon-ink text-white">
          <LockKeyhole size={22} />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-salon-goldDark">Access denied</p>
        <h1 className="mt-3 font-display text-5xl font-semibold">This area is reserved</h1>
        <p className="mt-4 text-sm leading-7 text-salon-muted">
          Please sign in with the correct Cutting Edge role to continue.
        </p>
        <Link className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-salon-ink px-6 text-sm font-semibold text-white" href="/">
          Return to salon
        </Link>
      </section>
    </main>
  );
}
