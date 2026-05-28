import type { Booking } from "./types";

export function createBookingId() {
  return `CE-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export function buildWhatsAppUrl(booking: Booking) {
  const adminNumber = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || "919999999999";
  const text = encodeURIComponent(
    `Cutting Edge booking ${booking.id}\n${booking.name} - ${booking.phone}\n${booking.date} at ${booking.time}\nTotal: ₹${booking.total}`
  );
  return `https://wa.me/${adminNumber}?text=${text}`;
}

export function playAdminAlert() {
  if (typeof window === "undefined") return;
  const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return;
  const ctx = new AudioContextClass();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 880;
  gain.gain.value = 0.05;
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + 0.18);
}

export async function initOneSignal() {
  if (typeof window === "undefined" || !process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID) return;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async (OneSignal: { init: (config: { appId: string }) => Promise<void> }) => {
    await OneSignal.init({ appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID as string });
  });
}

export function openRazorpay(amount: number, customerName: string) {
  if (typeof window === "undefined") return;
  const razorpay = window.Razorpay;
  if (!razorpay || !process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
    alert(`Razorpay checkout placeholder: ₹${amount} for ${customerName}`);
    return;
  }
  const checkout = new razorpay({
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: amount * 100,
    currency: "INR",
    name: "Cutting Edge",
    description: "Salon booking payment",
    prefill: { name: customerName }
  });
  checkout.open();
}

declare global {
  interface Window {
    OneSignalDeferred?: unknown[];
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  }
}
