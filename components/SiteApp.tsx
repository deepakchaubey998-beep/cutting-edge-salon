"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  Crown,
  Download,
  Gem,
  LogOut,
  Menu,
  MessageCircle,
  Plus,
  QrCode,
  ReceiptText,
  Scissors,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserPlus,
  Users,
  Wallet,
  Wand2,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  customers as seedCustomers,
  galleryImages,
  inventory,
  memberships,
  revenueSeries,
  services as seedServices,
  stylists
} from "@/lib/data";
import type { Booking, PaymentMethod, Service } from "@/lib/types";
import { buildWhatsAppUrl, createBookingId, openRazorpay, playAdminAlert } from "@/lib/integrations";
import { useAuth } from "@/lib/auth";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const times = ["10:00 AM", "10:45 AM", "11:30 AM", "12:15 PM", "02:00 PM", "03:00 PM", "04:15 PM", "05:30 PM", "06:45 PM", "08:00 PM"];

type Props = {
  focus?: "home" | "services" | "booking" | "gallery" | "about" | "contact" | "membership" | "customer" | "admin";
};

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" }
};

function currency(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.28em] text-salon-goldDark">{children}</p>;
}

function Button({
  children,
  href,
  variant = "dark",
  onClick
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "dark" | "light" | "ghost";
  onClick?: () => void;
}) {
  const className =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-salon-gold";
  const tone =
    variant === "dark"
      ? "bg-salon-ink text-white shadow-soft hover:bg-black"
      : variant === "light"
        ? "bg-white text-salon-ink shadow-soft hover:bg-salon-smoke"
        : "border border-salon-line bg-white/50 text-salon-ink hover:border-salon-gold";

  if (href) {
    return (
      <Link className={`${className} ${tone}`} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <button className={`${className} ${tone}`} onClick={onClick} type="button">
      {children}
    </button>
  );
}

function Header({ focus }: Props) {
  const [open, setOpen] = useState(false);
  const { logout, profile } = useAuth();
  const links = [
    ["Home", "/"],
    ["Services", "/services"],
    ["Booking", "/booking"],
    ["Gallery", "/gallery"],
    ["Plans", "/membership"]
  ];
  const dashboardHref = profile?.role === "admin" ? "/dashboard/admin" : "/dashboard/customer";

  return (
    <header className="sticky top-0 z-50 border-b border-salon-line/80 bg-salon-paper/86 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" href="/">
          <span className="grid size-11 place-items-center rounded-full bg-salon-ink text-white">
            <Scissors size={19} />
          </span>
          <span>
            <span className="block font-display text-2xl font-semibold leading-none">Cutting Edge</span>
            <span className="text-[11px] uppercase tracking-[0.28em] text-salon-muted">Varanasi</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <Link
              className={`luxury-link text-sm font-medium text-salon-muted hover:text-salon-ink ${focus?.toLowerCase() === label.toLowerCase() ? "text-salon-ink" : ""}`}
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {profile ? (
            <>
              <Button href={dashboardHref} variant="ghost">
                <Users size={16} /> {profile.role === "admin" ? "Admin" : "Customer"}
              </Button>
              <Button onClick={() => void logout()}>
                <LogOut size={16} /> Logout
              </Button>
            </>
          ) : (
            <>
              <Button href="/login" variant="ghost">
                <Users size={16} /> Login
              </Button>
              <Button href="/register">
                <CalendarDays size={16} /> Register
              </Button>
            </>
          )}
        </div>
        <button className="grid size-11 place-items-center rounded-full border border-salon-line lg:hidden" onClick={() => setOpen(true)} type="button">
          <Menu size={20} />
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-salon-paper p-5 lg:hidden">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-display text-3xl">Cutting Edge</span>
            <button className="grid size-11 place-items-center rounded-full border border-salon-line" onClick={() => setOpen(false)} type="button">
              <X size={20} />
            </button>
          </div>
          <div className="grid gap-3">
            {links.map(([label, href]) => (
              <Link className="rounded-full border border-salon-line bg-white px-5 py-4 text-lg" href={href} key={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            {profile ? (
              <>
                <Link className="rounded-full border border-salon-line bg-white px-5 py-4 text-lg" href={dashboardHref} onClick={() => setOpen(false)}>
                  {profile.role === "admin" ? "Admin Dashboard" : "Customer Dashboard"}
                </Link>
                <button className="rounded-full border border-salon-line bg-salon-ink px-5 py-4 text-left text-lg text-white" onClick={() => void logout()} type="button">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="rounded-full border border-salon-line bg-white px-5 py-4 text-lg" href="/login" onClick={() => setOpen(false)}>
                  Login
                </Link>
                <Link className="rounded-full border border-salon-line bg-salon-ink px-5 py-4 text-lg text-white" href="/register" onClick={() => setOpen(false)}>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section className="paper-grain overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <motion.div {...fadeUp} className="max-w-2xl">
          <SectionLabel>Premium unisex salon in Varanasi</SectionLabel>
          <h1 className="mt-5 font-display text-6xl font-semibold leading-[0.94] text-salon-ink sm:text-7xl lg:text-8xl">
            Cutting Edge
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-salon-muted">
            A luxury salon brand and smart management ecosystem for appointments, walk-ins, billing, CRM, staff, inventory and analytics.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/booking">
              Book Appointment <ChevronRight size={16} />
            </Button>
            <Button href="/services" variant="light">
              Explore Services
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-3 border-t border-salon-line pt-6">
            {[
              ["4.9", "Guest rating"],
              ["12K+", "Visits served"],
              ["8 min", "Avg billing"]
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-3xl font-semibold">{value}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-salon-muted">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="relative min-h-[560px]">
          <div className="absolute right-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-t-full shadow-luxury">
            <Image alt="Premium salon portrait" className="object-cover" fill priority src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85" />
          </div>
          <div className="absolute bottom-10 left-0 h-[54%] w-[52%] overflow-hidden rounded-t-full border-[12px] border-salon-paper shadow-luxury">
            <Image alt="Salon hair styling" className="object-cover" fill src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85" />
          </div>
          <div className="absolute bottom-0 right-6 max-w-xs rounded-[8px] border border-white/70 bg-white/78 p-5 shadow-soft backdrop-blur-xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="text-salon-goldDark" size={18} /> Live business pulse
            </div>
            <p className="text-sm leading-6 text-salon-muted">Weekend rush highest. Fade haircut trending. Women spa demand increasing.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesSection({ services }: { services: Service[] }) {
  const [category, setCategory] = useState<"All" | "Men" | "Women" | "Custom">("All");
  const filtered = category === "All" ? services : services.filter((service) => service.category === category);

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8" id="services">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>Services system</SectionLabel>
            <h2 className="mt-3 font-display text-5xl font-semibold">Treatments and prices</h2>
          </div>
          <div className="flex rounded-full border border-salon-line bg-white p-1">
            {(["All", "Men", "Women", "Custom"] as const).map((item) => (
              <button
                className={`min-h-10 rounded-full px-4 text-sm font-semibold transition ${category === item ? "bg-salon-ink text-white" : "text-salon-muted"}`}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((service, index) => (
            <motion.article
              {...fadeUp}
              className="rounded-[8px] border border-salon-line bg-salon-card p-6 shadow-soft transition hover:-translate-y-1"
              key={service.id}
              transition={{ ...fadeUp.transition, delay: index * 0.03 }}
            >
              <div className="mb-5 flex items-start justify-between gap-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-salon-goldDark">{service.category}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold">{service.name}</h3>
                </div>
                <p className="rounded-full bg-salon-smoke px-4 py-2 text-sm font-bold">{currency(service.price)}</p>
              </div>
              <p className="text-sm leading-6 text-salon-muted">{service.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-salon-line px-3 py-1 text-xs">{service.duration} min</span>
                {service.addOns.map((addOn) => (
                  <span className="rounded-full border border-salon-line px-3 py-1 text-xs text-salon-muted" key={addOn}>
                    {addOn}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingSection({
  services,
  bookings,
  setBookings
}: {
  services: Service[];
  bookings: Booking[];
  setBookings: (bookings: Booking[]) => void;
}) {
  const { user } = useAuth();
  const [serviceId, setServiceId] = useState(services[0]?.id || "");
  const [stylistId, setStylistId] = useState(stylists[0].id);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState(times[0]);
  const [details, setDetails] = useState({ name: "", phone: "", gender: "Male" });
  const selectedService = services.find((service) => service.id === serviceId) || services[0];
  const unavailable = useMemo(
    () => bookings.filter((booking) => booking.date === date && booking.stylistId === stylistId).map((booking) => booking.time),
    [bookings, date, stylistId]
  );

  function confirmBooking() {
    if (!user) {
      window.location.href = "/login?next=/booking";
      return;
    }
    if (!details.name || !details.phone || !selectedService || unavailable.includes(time)) return;
    const booking: Booking = {
      id: createBookingId(),
      serviceId,
      stylistId,
      date,
      time,
      name: details.name,
      phone: details.phone,
      gender: details.gender,
      status: "Confirmed",
      source: "Online",
      total: selectedService.price
    };
    const next = [booking, ...bookings];
    setBookings(next);
    localStorage.setItem("cutting-edge-bookings", JSON.stringify(next));
    playAdminAlert();
    window.open(buildWhatsAppUrl(booking), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8" id="booking">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...fadeUp}>
          <SectionLabel>Online booking</SectionLabel>
          <h2 className="mt-3 font-display text-5xl font-semibold">Reserve a chair without waiting</h2>
          <p className="mt-5 text-lg leading-8 text-salon-muted">
            Real-time slot availability prevents double bookings, generates booking IDs, and prepares WhatsApp/SMS-style confirmation flows.
          </p>
          <div className="mt-8 rounded-[8px] bg-salon-paper p-6">
            <p className="mb-4 font-semibold">Current queue</p>
            <div className="grid gap-3">
              {["CE-021", "CE-022", "CE-023"].map((token, index) => (
                <div className="flex items-center justify-between rounded-[8px] border border-salon-line bg-white p-4" key={token}>
                  <span className="font-semibold">{token}</span>
                  <span className="text-sm text-salon-muted">{index === 0 ? "Now serving" : `${index * 12 + 8} min wait`}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="rounded-[8px] border border-salon-line bg-salon-card p-4 shadow-luxury sm:p-6">
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm font-semibold">
              Select Service
              <select className="min-h-12 rounded-full border border-salon-line bg-white px-4 outline-none" onChange={(event) => setServiceId(event.target.value)} value={serviceId}>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} - {currency(service.price)}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Select Stylist
              <select className="min-h-12 rounded-full border border-salon-line bg-white px-4 outline-none" onChange={(event) => setStylistId(event.target.value)} value={stylistId}>
                {stylists.map((stylist) => (
                  <option key={stylist.id} value={stylist.id}>
                    {stylist.name} - {stylist.role}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Choose Date
              <input className="min-h-12 rounded-full border border-salon-line bg-white px-4 outline-none" onChange={(event) => setDate(event.target.value)} type="date" value={date} />
            </label>
            <div>
              <p className="mb-3 text-sm font-semibold">Choose Time Slot</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {times.map((slot) => {
                  const disabled = unavailable.includes(slot);
                  return (
                    <button
                      className={`min-h-11 rounded-full border text-sm font-semibold transition ${
                        time === slot ? "border-salon-ink bg-salon-ink text-white" : disabled ? "border-salon-line bg-salon-smoke text-salon-muted line-through" : "border-salon-line bg-white"
                      }`}
                      disabled={disabled}
                      key={slot}
                      onClick={() => setTime(slot)}
                      type="button"
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <input className="min-h-12 rounded-full border border-salon-line px-4 outline-none" onChange={(event) => setDetails({ ...details, name: event.target.value })} placeholder="Customer name" value={details.name} />
              <input className="min-h-12 rounded-full border border-salon-line px-4 outline-none" onChange={(event) => setDetails({ ...details, phone: event.target.value })} placeholder="Phone" value={details.phone} />
              <select className="min-h-12 rounded-full border border-salon-line px-4 outline-none" onChange={(event) => setDetails({ ...details, gender: event.target.value })} value={details.gender}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="flex flex-col gap-3 rounded-[8px] bg-salon-paper p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-salon-muted">Booking total</p>
                <p className="font-display text-3xl font-semibold">{selectedService ? currency(selectedService.price) : "Select service"}</p>
              </div>
              <Button onClick={confirmBooking}>
                Confirm Booking <MessageCircle size={16} />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutAndGallery() {
  return (
    <>
      <section className="px-4 py-20 sm:px-6 lg:px-8" id="about">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div {...fadeUp} className="grid grid-cols-[1fr_0.72fr] gap-4">
            <div className="relative h-[520px] overflow-hidden rounded-t-full shadow-luxury">
              <Image alt="Cutting Edge styling chair" className="object-cover" fill src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1000&q=85" />
            </div>
            <div className="relative mt-24 h-[360px] overflow-hidden rounded-t-full shadow-luxury">
              <Image alt="Salon care detail" className="object-cover" fill src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=85" />
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <SectionLabel>About salon</SectionLabel>
            <h2 className="mt-3 font-display text-5xl font-semibold">Luxury grooming with operational intelligence</h2>
            <p className="mt-5 text-lg leading-8 text-salon-muted">
              Cutting Edge is designed for premium unisex care: refined consultations, precise services, smooth queue handling and owner-ready analytics from any mobile device.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Role-based access", "Firestore-ready CRM", "Cloud backup structure", "Future multi-branch model"].map((item) => (
                <div className="flex items-center gap-3 rounded-[8px] border border-salon-line bg-white p-4" key={item}>
                  <ShieldCheck className="text-salon-goldDark" size={19} />
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="bg-salon-ink py-16 text-white" id="gallery">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-salon-gold">Gallery</p>
              <h2 className="mt-3 font-display text-5xl font-semibold">Refined transformations</h2>
            </div>
            <Button href="/gallery" variant="light">
              View Gallery
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {galleryImages.map((src, index) => (
              <motion.div
                {...fadeUp}
                className={`relative overflow-hidden rounded-[8px] ${index % 3 === 0 ? "h-72" : "h-56"} md:h-72`}
                key={src}
                transition={{ ...fadeUp.transition, delay: index * 0.04 }}
              >
                <Image alt="Cutting Edge gallery" className="object-cover transition duration-500 hover:scale-105" fill src={src} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Memberships() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8" id="membership">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <SectionLabel>Membership system</SectionLabel>
          <h2 className="mt-3 font-display text-5xl font-semibold">Priority care plans</h2>
        </motion.div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {memberships.map((plan, index) => (
            <motion.article {...fadeUp} className="rounded-[8px] border border-salon-line bg-white p-6 shadow-soft" key={plan.name}>
              <Crown className="text-salon-goldDark" size={26} />
              <h3 className="mt-5 font-display text-4xl font-semibold">{plan.name}</h3>
              <p className="mt-2 text-2xl font-bold">{currency(plan.price)}</p>
              <div className="mt-6 grid gap-3">
                {plan.benefits.map((benefit) => (
                  <p className="flex items-center gap-3 text-sm text-salon-muted" key={benefit}>
                    <Check className="text-salon-goldDark" size={17} /> {benefit}
                  </p>
                ))}
              </div>
              <div className="mt-7">
                <Button variant={index === 1 ? "dark" : "ghost"}>Choose Plan</Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdminDashboard({
  bookings,
  services,
  setServices,
  setBookings
}: {
  bookings: Booking[];
  services: Service[];
  setServices: (services: Service[]) => void;
  setBookings: (bookings: Booking[]) => void;
}) {
  const [billService, setBillService] = useState(services[0]?.id || "");
  const [discount, setDiscount] = useState(0);
  const [payment, setPayment] = useState<PaymentMethod>("UPI");
  const [custom, setCustom] = useState({ name: "", price: "", staff: "", notes: "" });
  const billBase = services.find((service) => service.id === billService)?.price || 0;
  const billTotal = Math.max(0, billBase - discount);
  const todayRevenue = bookings.reduce((total, booking) => total + booking.total, 0) + 24600;
  const frequentCustom = custom.name.toLowerCase().includes("korean") || custom.name.toLowerCase().includes("vip");

  function addWalkIn() {
    const service = services.find((item) => item.id === billService);
    if (!service) return;
    const booking: Booking = {
      id: createBookingId(),
      serviceId: service.id,
      stylistId: stylists[0].id,
      date: new Date().toISOString().slice(0, 10),
      time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      name: "Walk-In Guest",
      phone: "Reception",
      gender: "Unspecified",
      status: "Waiting",
      source: "Walk-In",
      total: billTotal
    };
    const next = [booking, ...bookings];
    setBookings(next);
    localStorage.setItem("cutting-edge-bookings", JSON.stringify(next));
    playAdminAlert();
  }

  function addCustomService() {
    if (!custom.name || !custom.price) return;
    const next: Service[] = [
      {
        id: `custom-${Date.now()}`,
        name: custom.name,
        price: Number(custom.price),
        duration: 30,
        description: custom.notes || `Custom service by ${custom.staff || "staff"}`,
        addOns: ["Manual pricing"],
        category: "Custom"
      },
      ...services
    ];
    setServices(next);
    localStorage.setItem("cutting-edge-services", JSON.stringify(next));
    setCustom({ name: "", price: "", staff: "", notes: "" });
  }

  return (
    <section className="bg-salon-paper px-4 py-20 sm:px-6 lg:px-8" id="admin">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel>Admin dashboard</SectionLabel>
            <h2 className="mt-3 font-display text-5xl font-semibold">Owner command center</h2>
          </div>
          <div className="flex gap-2">
            <Button onClick={playAdminAlert} variant="ghost">
              <Bell size={16} /> Test alert
            </Button>
            <Button onClick={() => openRazorpay(billTotal, "Walk-In Guest")}>
              <Wallet size={16} /> Razorpay
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Today Revenue", currency(todayRevenue), Wallet],
            ["Walk-Ins", "28", UserPlus],
            ["Online Bookings", String(bookings.filter((booking) => booking.source === "Online").length + 19), CalendarDays],
            ["Total Customers", "1,284", Users]
          ].map(([label, value, Icon]) => (
            <article className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft" key={String(label)}>
              <Icon className="text-salon-goldDark" size={21} />
              <p className="mt-5 text-sm text-salon-muted">{label as string}</p>
              <p className="mt-1 font-display text-4xl font-semibold">{value as string}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-3xl font-semibold">Revenue analytics</h3>
              <span className="rounded-full bg-salon-smoke px-3 py-1 text-xs font-semibold">Monthly growth +18%</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer height="100%" width="100%">
                <AreaChart data={revenueSeries}>
                  <defs>
                    <linearGradient id="goldRevenue" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#c59b6d" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#c59b6d" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#eee3d6" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} />
                  <Tooltip />
                  <Area dataKey="revenue" fill="url(#goldRevenue)" stroke="#987047" strokeWidth={2} type="monotone" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft">
            <h3 className="font-display text-3xl font-semibold">Smart billing</h3>
            <div className="mt-5 grid gap-3">
              <select className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setBillService(event.target.value)} value={billService}>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} - {currency(service.price)}
                  </option>
                ))}
              </select>
              <input className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setDiscount(Number(event.target.value))} placeholder="Manual discount" type="number" value={discount || ""} />
              <select className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setPayment(event.target.value as PaymentMethod)} value={payment}>
                <option>Cash</option>
                <option>UPI</option>
                <option>Card</option>
                <option>Razorpay</option>
              </select>
              <div className="rounded-[8px] bg-salon-paper p-4">
                <div className="flex justify-between text-sm text-salon-muted">
                  <span>Subtotal</span>
                  <span>{currency(billBase)}</span>
                </div>
                <div className="mt-2 flex justify-between text-sm text-salon-muted">
                  <span>Discount</span>
                  <span>-{currency(discount)}</span>
                </div>
                <div className="mt-3 flex justify-between border-t border-salon-line pt-3 text-lg font-bold">
                  <span>Total</span>
                  <span>{currency(billTotal)}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Button onClick={addWalkIn} variant="ghost">
                  <UserPlus size={16} /> Walk-In
                </Button>
                <Button variant="ghost">
                  <QrCode size={16} /> QR Bill
                </Button>
                <Button variant="ghost">
                  <ReceiptText size={16} /> PDF
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft">
            <h3 className="font-display text-3xl font-semibold">Manual add</h3>
            <div className="mt-5 grid gap-3">
              <input className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setCustom({ ...custom, name: event.target.value })} placeholder="Korean Hair Style" value={custom.name} />
              <input className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setCustom({ ...custom, price: event.target.value })} placeholder="Custom price" type="number" value={custom.price} />
              <input className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setCustom({ ...custom, staff: event.target.value })} placeholder="Staff" value={custom.staff} />
              <input className="min-h-12 rounded-full border border-salon-line px-4" onChange={(event) => setCustom({ ...custom, notes: event.target.value })} placeholder="Notes" value={custom.notes} />
              {frequentCustom ? <p className="rounded-[8px] bg-salon-smoke p-3 text-sm font-semibold">Add as permanent service?</p> : null}
              <Button onClick={addCustomService}>
                <Plus size={16} /> Add Service
              </Button>
            </div>
          </div>

          <div className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft">
            <h3 className="font-display text-3xl font-semibold">CRM</h3>
            <div className="mt-5 grid gap-3">
              {seedCustomers.map((customer) => (
                <div className="rounded-[8px] border border-salon-line p-4" key={customer.id}>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{customer.name}</p>
                    {customer.vip ? <span className="rounded-full bg-salon-ink px-3 py-1 text-xs text-white">VIP</span> : null}
                  </div>
                  <p className="mt-2 text-sm text-salon-muted">{customer.favoriteService} with {customer.favoriteStylist}</p>
                  <p className="mt-1 text-sm text-salon-muted">{customer.loyaltyPoints} loyalty points | {currency(customer.totalSpending)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft">
            <h3 className="font-display text-3xl font-semibold">Inventory</h3>
            <div className="mt-5 grid gap-3">
              {inventory.map((item) => (
                <div className="rounded-[8px] border border-salon-line p-4" key={item.id}>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{item.name}</p>
                    <span className={item.stock <= item.lowStockAt ? "text-sm font-bold text-red-600" : "text-sm text-salon-muted"}>
                      {item.stock} {item.unit}
                    </span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-salon-smoke">
                    <div className="h-2 rounded-full bg-salon-gold" style={{ width: `${Math.min(100, item.stock * 10)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft">
            <h3 className="font-display text-3xl font-semibold">Staff performance</h3>
            <div className="mt-5 grid gap-3">
              {stylists.map((stylist) => (
                <div className="rounded-[8px] border border-salon-line p-4" key={stylist.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{stylist.name}</p>
                      <p className="text-sm text-salon-muted">{stylist.role} | {stylist.customers} customers handled</p>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-semibold"><Star className="fill-salon-gold text-salon-gold" size={15} /> {stylist.rating}</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-salon-smoke">
                    <div className="h-2 rounded-full bg-salon-ink" style={{ width: `${Math.round((stylist.revenue / stylist.target) * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[8px] border border-salon-line bg-white p-5 shadow-soft">
            <h3 className="font-display text-3xl font-semibold">Walk-In vs Online</h3>
            <div className="mt-5 h-80">
              <ResponsiveContainer height="100%" width="100%">
                <BarChart data={revenueSeries}>
                  <CartesianGrid stroke="#eee3d6" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="walkIns" fill="#191714" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="bookings" fill="#c59b6d" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CustomerDashboard({ bookings }: { bookings: Booking[] }) {
  const { profile } = useAuth();

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8" id="customer">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Customer dashboard</SectionLabel>
        <h2 className="mt-3 font-display text-5xl font-semibold">Your salon profile</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[8px] border border-salon-line bg-white p-6 shadow-soft">
            <Gem className="text-salon-goldDark" size={28} />
            <h3 className="mt-5 font-display text-4xl font-semibold">{profile?.name || "Gold Member"}</h3>
            <p className="mt-3 text-salon-muted">
              {profile?.email || "Priority booking"}, membership access and {profile?.loyaltyPoints ?? 420} loyalty points available.
            </p>
            <div className="mt-6 grid gap-3">
              <Button href="/booking">
                <CalendarDays size={16} /> Book again
              </Button>
              <Button href="/dashboard/customer/profile" variant="ghost">
                <Download size={16} /> Edit profile
              </Button>
            </div>
          </div>
          <div className="rounded-[8px] border border-salon-line bg-white p-6 shadow-soft">
            <h3 className="font-display text-3xl font-semibold">Appointments</h3>
            <div className="mt-5 grid gap-3">
              {bookings.slice(0, 4).map((booking) => (
                <div className="flex flex-col justify-between gap-3 rounded-[8px] border border-salon-line p-4 sm:flex-row sm:items-center" key={booking.id}>
                  <div>
                    <p className="font-semibold">{booking.id} | {booking.name}</p>
                    <p className="text-sm text-salon-muted">{booking.date} at {booking.time} | {booking.status}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="min-h-10 rounded-full border border-salon-line px-4 text-xs font-semibold" type="button">Reschedule</button>
                    <button className="min-h-10 rounded-full border border-salon-line px-4 text-xs font-semibold text-red-600" type="button">Cancel</button>
                    <span className="font-bold">{currency(booking.total)}</span>
                  </div>
                </div>
              ))}
              {bookings.length === 0 ? <p className="rounded-[8px] bg-salon-paper p-4 text-salon-muted">No bookings yet. Your next appointment will appear here.</p> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  return (
    <footer className="bg-[#d8b192] px-4 py-14 text-white sm:px-6 lg:px-8" id="contact">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.1fr_0.9fr_0.9fr_0.9fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold">Cutting Edge</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">Premium unisex salon in Varanasi with a modern SaaS management ecosystem.</p>
        </div>
        <div>
          <p className="font-semibold">Visit</p>
          <p className="mt-3 text-sm leading-6 text-white/80">Varanasi, India<br />Open 10 AM - 9 PM</p>
        </div>
        <div>
          <p className="font-semibold">Automation</p>
          <p className="mt-3 text-sm leading-6 text-white/80">Booking reminders<br />Birthday wishes<br />Google review requests</p>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <p className="mt-3 text-sm leading-6 text-white/80">WhatsApp confirmations<br />SMS-ready workflows<br />Offer notifications</p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/30 pt-6 text-sm text-white/80">
        Designed &amp; Developed by Deepak Chaubey
      </div>
    </footer>
  );
}

export default function SiteApp({ focus = "home" }: Props) {
  const [services, setServices] = useState<Service[]>(seedServices);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const showHome = focus === "home";

  useEffect(() => {
    const savedServices = localStorage.getItem("cutting-edge-services");
    const savedBookings = localStorage.getItem("cutting-edge-bookings");
    if (savedServices) setServices(JSON.parse(savedServices) as Service[]);
    if (savedBookings) setBookings(JSON.parse(savedBookings) as Booking[]);
  }, []);

  return (
    <main>
      <Header focus={focus} />
      {showHome ? <Hero /> : null}
      {focus === "home" || focus === "services" ? <ServicesSection services={services} /> : null}
      {focus === "home" || focus === "booking" ? <BookingSection bookings={bookings} services={services} setBookings={setBookings} /> : null}
      {focus === "home" || focus === "about" || focus === "gallery" ? <AboutAndGallery /> : null}
      {focus === "home" || focus === "membership" ? <Memberships /> : null}
      {focus === "customer" ? <CustomerDashboard bookings={bookings} /> : null}
      {focus === "admin" ? <AdminDashboard bookings={bookings} services={services} setBookings={setBookings} setServices={setServices} /> : null}
      {focus === "contact" ? (
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-[8px] border border-salon-line bg-white p-6 shadow-soft">
            <SectionLabel>Contact page</SectionLabel>
            <h1 className="mt-3 font-display text-5xl font-semibold">Schedule a treatment</h1>
            <div className="mt-6 grid gap-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-salon-muted" size={18} />
                <input className="min-h-12 w-full rounded-full border border-salon-line pl-12 pr-4" placeholder="Search service, stylist or phone number" />
              </div>
              <Button href="/booking">
                <CalendarDays size={16} /> Book Appointment
              </Button>
            </div>
          </div>
        </section>
      ) : null}
      {focus === "home" ? (
        <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <SectionLabel>Future ready</SectionLabel>
              <h2 className="mt-3 font-display text-5xl font-semibold">Built for branch scale, apps and AI experiences</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Multi-branch salons", "Franchise controls", "AI hairstyle preview", "Face recognition check-in"].map((item) => (
                <div className="flex items-center gap-3 rounded-[8px] border border-salon-line bg-salon-paper p-5" key={item}>
                  <Wand2 className="text-salon-goldDark" size={20} />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <ContactFooter />
    </main>
  );
}
