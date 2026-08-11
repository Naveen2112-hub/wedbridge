"use client";
import { Crown, Check, Phone, MessageCircle } from "lucide-react";
import { MEMBERSHIP_PLANS, planRank, type MembershipTier } from "@/firebase/schema";
import { useAuth } from "@/lib/auth/AuthContext";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getEffectiveTier } from "@/lib/membership/membershipService";
import { cn } from "@/lib/cn";

const CONTACT_PHONE = "6383109341";
const CONTACT_PHONE_TEL = "+916383109341";
const CONTACT_WHATSAPP = "https://wa.me/916383109341";

export function MembershipView() {
  const { appUser } = useAuth();
  const { t } = useLanguage();
  const currentTier: MembershipTier = appUser?.membershipTier ?? "free";

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center"><h1 className="heading-lg">{t("membershipPage.title")}</h1><p className="text-lead mt-3">{t("membershipPage.subtitle")}</p></div>

      <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-center"><p className="text-sm text-amber-800">{t("membershipPage.manualPaymentNote")}</p></div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MEMBERSHIP_PLANS.map((plan) => {
          const isCurrent = currentTier === plan.id;
          const isUpgrade = planRank(plan.id) > planRank(currentTier);
          const label = isCurrent ? t("membershipPage.current") : isUpgrade ? t("membershipPage.upgrade") : t("membershipPage.choosePlan");
          return (
            <div key={plan.id} className={cn("card relative flex flex-col p-6", plan.highlighted && "ring-2 ring-secondary-400")}>
              {plan.highlighted && <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge bg-secondary-500 text-white">{t("membershipPage.popular")}</span>}
              <span className={cn("flex h-12 w-12 items-center justify-center rounded-xl", plan.id === "elite" ? "bg-amber-100 text-amber-700" : plan.id === "premium" ? "bg-secondary-100 text-secondary-700" : "bg-blue-50 text-blue-700")}><Crown className="h-6 w-6" /></span>
              <h2 className="mt-4 font-display text-xl font-bold text-primary-900">{plan.name}</h2>
              <p className="mt-1 text-sm text-gray-500">{plan.biodataLimit} {t("membershipPage.biodataLabel")}</p>
              <p className="mt-2 font-display text-3xl font-bold text-primary-900">₹{plan.price.toLocaleString("en-IN")}<span className="text-sm font-normal text-gray-500"> / {plan.validityDays} {t("membershipPage.daysLabel")}</span></p>
              <ul className="mt-4 flex-1 space-y-2">{plan.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 flex-none text-green-600" />{f}</li>)}</ul>
              {isCurrent ? (
                <button type="button" disabled className="mt-5 w-full rounded-xl bg-green-50 px-5 py-2.5 text-sm font-semibold text-green-700">{t("membershipPage.current")}</button>
              ) : (
                <div className="mt-5 space-y-2">
                  <p className="text-center text-xs font-medium text-gray-500">{t("membershipPage.contactToSubscribe")}</p>
                  <div className="flex gap-2">
                    <a href={`tel:${CONTACT_PHONE_TEL}`} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-primary-700"><Phone className="h-3.5 w-3.5" />{t("membershipPage.callUs")}</a>
                    <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-green-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-green-700"><MessageCircle className="h-3.5 w-3.5" />WhatsApp</a>
                  </div>
                </div>
              )}
              <p className="mt-3 text-center text-xs text-gray-400">{label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <p className="text-sm text-gray-500">{t("membershipPage.manualPaymentFooter")}</p>
      </div>
    </div>
  );
}
