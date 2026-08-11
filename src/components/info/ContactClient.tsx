"use client";

import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function ContactClient() {

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Reveal>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900">Contact Us</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600">Have questions? We&apos;re here to help. Reach out through any of the channels below.</p>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-4">
            <a href="tel:+916383109341" className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 transition hover:shadow-md"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100"><Phone className="h-6 w-6 text-blue-600" /></div><div><p className="text-sm font-medium text-neutral-500">Phone</p><p className="text-lg font-semibold text-neutral-900">+91 63831 09341</p></div></a>
            <a href="mailto:support@wedbridge.in" className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 transition hover:shadow-md"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100"><Mail className="h-6 w-6 text-rose-600" /></div><div><p className="text-sm font-medium text-neutral-500">Email</p><p className="text-lg font-semibold text-neutral-900">support@wedbridge.in</p></div></a>
            <a href="https://wa.me/916383109341" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 transition hover:shadow-md"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100"><MessageCircle className="h-6 w-6 text-green-600" /></div><div><p className="text-sm font-medium text-neutral-500">WhatsApp</p><p className="text-lg font-semibold text-neutral-900">+91 63831 09341</p></div></a>
            <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100"><MapPin className="h-6 w-6 text-amber-600" /></div><div><p className="text-sm font-medium text-neutral-500">Address</p><p className="text-lg font-semibold text-neutral-900">Tamil Nadu, India</p></div></div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-xl font-bold text-neutral-900">Contact Our Membership Team</h2>
            <p className="mt-4 text-sm text-neutral-600">Membership plan activation is handled manually. Please call or WhatsApp us and our team will set up your subscription.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a href="tel:+916383109341" className="flex items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"><Phone className="h-5 w-5" /> Call +91 63831 09341</a>
              <a href="https://wa.me/916383109341" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-100"><MessageCircle className="h-5 w-5" /> WhatsApp Us</a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
