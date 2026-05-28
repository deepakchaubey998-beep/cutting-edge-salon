"use client";

import { useState } from "react";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "@/lib/auth";

export default function CustomerProfile() {
  const { profile, updateCustomerProfile } = useAuth();
  const [form, setForm] = useState({
    name: profile?.name || "",
    phone: profile?.phone || "",
    gender: profile?.gender || "Unspecified"
  });
  const [message, setMessage] = useState("");

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await updateCustomerProfile(form);
    setMessage("Profile updated successfully.");
  }

  return (
    <ProtectedRoute role="customer">
      <main className="min-h-screen bg-salon-paper px-4 py-10 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-3xl rounded-[8px] border border-salon-line bg-white p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-salon-goldDark">Customer profile</p>
          <h1 className="mt-3 font-display text-5xl font-semibold">Edit your details</h1>
          <form className="mt-8 grid gap-4" onSubmit={save}>
            <input className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Full name" value={form.name} />
            <input className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone" value={form.phone} />
            <select className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setForm({ ...form, gender: event.target.value })} value={form.gender}>
              <option>Unspecified</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            {message ? <p className="rounded-[8px] bg-green-50 p-3 text-sm font-semibold text-green-700">{message}</p> : null}
            <button className="min-h-12 rounded-full bg-salon-ink px-6 text-sm font-semibold text-white" type="submit">Save profile</button>
          </form>
        </section>
      </main>
    </ProtectedRoute>
  );
}
