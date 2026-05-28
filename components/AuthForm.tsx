"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, LockKeyhole, Mail, Scissors, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import { useAuth } from "@/lib/auth";

type Mode = "login" | "register" | "admin";

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const { loginAdmin, loginCustomer, registerCustomer } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });

  const copy = useMemo(() => {
    if (mode === "admin") {
      return {
        label: "Admin access",
        title: "Salon command login",
        subtitle: "Admin accounts are created manually in Firebase and checked against Firestore roles.",
        cta: "Enter admin dashboard",
        footer: "Customer login",
        footerHref: "/login"
      };
    }
    if (mode === "register") {
      return {
        label: "Customer registration",
        title: "Create your Cutting Edge profile",
        subtitle: "Book appointments, track visits, manage membership and collect loyalty rewards.",
        cta: "Create customer account",
        footer: "Already registered?",
        footerHref: "/login"
      };
    }
    return {
      label: "Customer login",
      title: "Welcome back to your salon profile",
      subtitle: "Continue to bookings, membership, loyalty points and receipts.",
      cta: "Open customer dashboard",
      footer: "New customer?",
      footerHref: "/register"
    };
  }, [mode]);

  function validate() {
    if (mode === "register" && form.name.trim().length < 2) return "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Enter a valid email address.";
    if (form.password.length < 6) return "Password must be at least 6 characters.";
    if (mode === "register" && form.password !== form.confirmPassword) return "Passwords do not match.";
    return "";
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const validation = validate();
    if (validation) {
      setError(validation);
      return;
    }
    setLoading(true);
    try {
      if (mode === "admin") {
        await loginAdmin(form.email, form.password);
        setSuccess("Admin verified. Opening dashboard...");
        router.push("/dashboard/admin");
      } else if (mode === "register") {
        await registerCustomer(form.name, form.email, form.password);
        setSuccess("Customer profile created. Opening dashboard...");
        router.push("/dashboard/customer");
      } else {
        await loginCustomer(form.email, form.password);
        setSuccess("Login successful. Opening dashboard...");
        router.push("/dashboard/customer");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="paper-grain min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-48px)] max-w-6xl items-center">
        <div className="grid w-full overflow-hidden rounded-[8px] border border-salon-line bg-white/74 shadow-luxury backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr]">
          <motion.section
            className="relative hidden min-h-[680px] overflow-hidden bg-salon-ink p-10 text-white lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 opacity-70">
              <Image
                alt="Premium salon authentication"
                className="size-full object-cover"
                fill
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=85"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/20" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <Link className="flex items-center gap-3" href="/">
                <span className="grid size-11 place-items-center rounded-full bg-white text-salon-ink">
                  <Scissors size={19} />
                </span>
                <span>
                  <span className="block font-display text-3xl font-semibold leading-none">Cutting Edge</span>
                  <span className="text-[11px] uppercase tracking-[0.28em] text-white/70">Varanasi</span>
                </span>
              </Link>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-salon-gold">{copy.label}</p>
                <h1 className="mt-4 max-w-md font-display text-6xl font-semibold leading-none">{copy.title}</h1>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/78">{copy.subtitle}</p>
              </div>
            </div>
          </motion.section>

          <section className="p-5 sm:p-8 lg:p-12">
            <Link className="mb-10 flex items-center gap-3 lg:hidden" href="/">
              <span className="grid size-10 place-items-center rounded-full bg-salon-ink text-white">
                <Scissors size={18} />
              </span>
              <span className="font-display text-3xl font-semibold">Cutting Edge</span>
            </Link>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-salon-goldDark">{copy.label}</p>
              <h2 className="mt-3 font-display text-5xl font-semibold leading-tight text-salon-ink">{copy.title}</h2>
              <p className="mt-4 text-sm leading-7 text-salon-muted">{copy.subtitle}</p>

              <form className="mt-8 grid gap-4" onSubmit={submit}>
                {mode === "register" ? (
                  <label className="grid gap-2 text-sm font-semibold">
                    Full Name
                    <span className="relative">
                      <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-salon-muted" size={18} />
                      <input
                        className="min-h-12 w-full rounded-full border border-salon-line bg-white px-4 pl-12 outline-none transition focus:border-salon-gold"
                        onChange={(event) => setForm({ ...form, name: event.target.value })}
                        placeholder="Deepak Chaubey"
                        value={form.name}
                      />
                    </span>
                  </label>
                ) : null}

                <label className="grid gap-2 text-sm font-semibold">
                  Email
                  <span className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-salon-muted" size={18} />
                    <input
                      className="min-h-12 w-full rounded-full border border-salon-line bg-white px-4 pl-12 outline-none transition focus:border-salon-gold"
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      placeholder="you@example.com"
                      type="email"
                      value={form.email}
                    />
                  </span>
                </label>

                <label className="grid gap-2 text-sm font-semibold">
                  Password
                  <span className="relative">
                    <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-salon-muted" size={18} />
                    <input
                      className="min-h-12 w-full rounded-full border border-salon-line bg-white px-4 pl-12 pr-12 outline-none transition focus:border-salon-gold"
                      onChange={(event) => setForm({ ...form, password: event.target.value })}
                      placeholder="Minimum 6 characters"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                    />
                    <button
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-salon-muted"
                      onClick={() => setShowPassword(!showPassword)}
                      type="button"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </span>
                </label>

                {mode === "register" ? (
                  <label className="grid gap-2 text-sm font-semibold">
                    Confirm Password
                    <input
                      className="min-h-12 rounded-full border border-salon-line bg-white px-4 outline-none transition focus:border-salon-gold"
                      onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })}
                      placeholder="Repeat password"
                      type={showPassword ? "text" : "password"}
                      value={form.confirmPassword}
                    />
                  </label>
                ) : null}

                {error ? <p className="rounded-[8px] border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
                {success ? <p className="rounded-[8px] border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">{success}</p> : null}

                <button
                  className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-salon-ink px-6 text-sm font-semibold text-white shadow-soft transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={loading}
                  type="submit"
                >
                  {loading ? "Please wait..." : copy.cta}
                </button>
              </form>

              <div className="mt-6 flex flex-col gap-3 text-sm text-salon-muted sm:flex-row sm:items-center sm:justify-between">
                <Link className="font-semibold text-salon-ink luxury-link" href={copy.footerHref}>
                  {copy.footer}
                </Link>
                <Link className="font-semibold text-salon-ink luxury-link" href={mode === "admin" ? "/" : "/dashboard/admin/login"}>
                  {mode === "admin" ? "Back to salon" : "Admin login"}
                </Link>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </main>
  );
}
