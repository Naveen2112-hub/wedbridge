"use client";

import { Check, Phone, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { MEMBERSHIP_PLANS } from "@/firebase/schema";

const CONTACT_PHONE = "6383109341";
const CONTACT_PHONE_TEL = "+916383109341";
const CONTACT_WHATSAPP = "https://wa.me/916383109341";

// Localized plan names / feature bullets keyed by plan id. Falls back to the
// English values stored on the schema when a translation is missing.
const PLAN_I18N: Record<
  string,
  Record<"en" | "ta", { name: string; features: string[] }>
> = {
  basic: {
    en: {
      name: "Basic",
      features: [
        "View up to 12 matching biodata",
        "Download eligible biodata",
        "Matched to your saved partner preferences",
        "Access expires after 3 days",
      ],
    },
    ta: {
      name: "அடிப்படை",
      features: [
        "12 பொருத்தமான ஜாதகங்கள் வரை காணலாம்",
        "தகுதியான ஜாதகங்களைப் பதிவிறக்கலாம்",
        "உங்கள் துணை விருப்பங்களின் அடிப்படையில் பொருத்தம்",
        "3 நாட்களுக்குப் பிறகு அணுகல் முடிவடையும்",
      ],
    },
  },
  premium: {
    en: {
      name: "Premium",
      features: [
        "View up to 26 matching biodata",
        "Download eligible biodata",
        "Matched to your saved partner preferences",
        "Access expires after 3 days",
      ],
    },
    ta: {
      name: "பிரீமியம்",
      features: [
        "26 பொருத்தமான ஜாதகங்கள் வரை காணலாம்",
        "தகுதியான ஜாதகங்களைப் பதிவிறக்கலாம்",
        "உங்கள் துணை விருப்பங்களின் அடிப்படையில் பொருத்தம்",
        "3 நாட்களுக்குப் பிறகு அணுகல் முடிவடையும்",
      ],
    },
  },
  elite: {
    en: {
      name: "Elite",
      features: [
        "View up to 56 matching biodata",
        "Download eligible biodata",
        "Matched to your saved partner preferences",
        "Access expires after 3 days",
      ],
    },
    ta: {
      name: "எலைட்",
      features: [
        "56 பொருத்தமான ஜாதகங்கள் வரை காணலாம்",
        "தகுதியான ஜாதகங்களைப் பதிவிறக்கலாம்",
        "உங்கள் துணை விருப்பங்களின் அடிப்படையில் பொருத்தம்",
        "3 நாட்களுக்குப் பிறகு அணுகல் முடிவடையும்",
      ],
    },
  },
};

export function MembershipSection() {
  const { t, lang } = useLanguage();

  return (
    <Section className="bg-white">
      <Reveal>
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {t("home.membership.title")}
          </h2>
          <p className="mt-3 text-pretty text-neutral-600">
            {t("home.membership.subtitle")}
          </p>
        </div>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MEMBERSHIP_PLANS.map((plan, i) => {
          const accent = plan.highlighted;
          const i18n = PLAN_I18N[plan.id]?.[lang];
          const name = i18n?.name ?? plan.name;
          const features = i18n?.features ?? plan.features;

          return (
            <Reveal key={plan.id} delay={i * 100}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-6 transition hover:shadow-lg",
                  accent
                    ? "border-rose-500 bg-rose-50 ring-1 ring-rose-500"
                    : "border-neutral-200 bg-white",
                )}
              >
                {accent && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white">
                    {t("home.membership.recommended")}
                  </span>
                )}

                <h3 className="text-xl font-bold text-neutral-900">{name}</h3>

                <p className="mt-2 text-3xl font-bold text-neutral-900">
                  ₹{plan.price.toLocaleString("en-IN")}
                </p>

                <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-neutral-700">
                    {plan.biodataLimit} {t("home.membership.matchingBiodata")}
                  </span>
                  <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-neutral-700">
                    {plan.validityDays} {t("home.membership.daysValidity")}
                  </span>
                </div>

                <ul className="mt-5 flex-1 space-y-2">
                  {features.map((f, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-neutral-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-center text-xs font-medium text-neutral-500">
                  {t("home.membership.contactToActivate")}
                </p>
                <div className="mt-2 flex gap-2">
                  <a
                    href={`tel:${CONTACT_PHONE_TEL}`}
                    aria-label={`${t("home.membership.callUs")} ${CONTACT_PHONE}`}
                    className={cn(
                      "flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-white transition",
                      accent
                        ? "bg-rose-600 hover:bg-rose-500"
                        : "bg-neutral-800 hover:bg-neutral-700",
                    )}
                  >
                    <Phone className="h-4 w-4" />
                    {t("home.membership.contactUs")}
                  </a>
                  <a
                    href={CONTACT_WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-green-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={300}>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-neutral-500">
          {t("home.membership.manualNote")}{" "}
          <a
            href={`tel:${CONTACT_PHONE_TEL}`}
            className="font-semibold text-rose-600 hover:underline"
          >
            {CONTACT_PHONE}
          </a>
        </p>
      </Reveal>
    </Section>
  );
}
