"use client";
import { useEffect, useState } from "react";
import { Crown, Check, ShieldCheck, Star, Sparkles, Phone, MessageCircle } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getActiveSubscription, getEffectiveTier, daysUntilExpiry } from "@/lib/membership/membershipService";
import type { SubscriptionDocument } from "@/firebase/schema";
import { MEMBERSHIP_PLANS, planRank, type MembershipTier } from "@/firebase/schema";
import { cn } from "@/lib/cn";

const CONTACT_PHONE = "6383109341";
const CONTACT_PHONE_TEL = "+916383109341";
const CONTACT_WHATSAPP = "https://wa.me/916383109341";

export default function MembershipClient() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [sub, setSub] = useState<SubscriptionDocument | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) {
      setSub(null);
      setLoading(false);
      return;
    }

    (async () => {
      setSub(await getActiveSubscription(user.uid));
      setLoading(false);
    })();
  }, [user?.uid]);

  const currentTier = getEffectiveTier(sub);
  const days = daysUntilExpiry(sub);

  const planIcons: Record<string, React.ComponentType<{ className?: string }>> = { free: ShieldCheck, basic: ShieldCheck, premium: Crown, gold: Star, elite: Sparkles };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-grain">
        <div className="space-y-6 w-full max-w-5xl px-4">
          <div className="skeleton h-20 w-full rounded-2xl" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton h-96 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
      <div className="space-y-6">
        <div><h1 className="heading-lg flex items-center gap-2"><Crown className="h-7 w-7 text-secondary-600" />{t("membershipPage.title")}</h1><p className="text-lead mt-2">{t("membershipPage.subtitle")}</p></div>

        {sub && days > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-secondary-200 bg-secondary-50/60 p-4">
            <div><p className="text-sm font-semibold text-secondary-900">{t("membershipPage.currentPlan")}: {MEMBERSHIP_PLANS.find((p) => p.id === currentTier)?.name ?? currentTier}</p><p className="text-xs text-secondary-700">{t("membershipPage.expiresOn")}: {new Date(days * 86400000 + Date.now()).toLocaleDateString()}</p></div>
          </div>
        )}

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-800">{t("membershipPage.manualPaymentNote")}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan) => {
            const Icon = planIcons[plan.id] ?? Crown;
            const isCurrent = currentTier === plan.id;
            const isUpgrade = planRank(plan.id) > planRank(currentTier);
            const label = isCurrent ? t("membershipPage.current") : isUpgrade ? t("membershipPage.upgrade") : t("membershipPage.choosePlan");
            return (
              <div key={plan.id} className={cn("relative flex flex-col rounded-2xl bg-white p-6 shadow-md transition", plan.highlighted && "ring-2 ring-secondary-500")}>
                {plan.highlighted && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-secondary-500 px-3 py-1 text-xs font-bold text-white">{t("membershipPage.popular")}</span>}
                <span className={cn("flex h-12 w-12 items-center justify-center rounded-xl", plan.id === "elite" ? "bg-amber-100 text-amber-700" : plan.id === "premium" ? "bg-secondary-100 text-secondary-700" : "bg-blue-50 text-blue-700")}><Icon className="h-6 w-6" /></span>
                <h3 className="mt-4 font-display text-xl font-bold text-primary-900">{plan.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{plan.biodataLimit} {t("membershipPage.biodataLabel")}</p>
                <p className="mt-3 font-display text-3xl font-bold text-primary-900">₹{plan.price.toLocaleString("en-IN")}<span className="text-sm font-normal text-gray-500"> / {plan.validityDays} {t("membershipPage.daysLabel")}</span></p>
                <ul className="mt-4 flex-1 space-y-2">
                  {plan.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm text-gray-900/80"><Check className="mt-0.5 h-4 w-4 flex-none text-green-600" />{f}</li>)}
                </ul>
                {isCurrent ? (
                  <button type="button" disabled className="mt-5 w-full justify-center rounded-xl bg-green-50 px-5 py-2.5 text-sm font-semibold text-green-700">{t("membershipPage.current")}</button>
                ) : (
                  <div className="mt-5 space-y-2">
                    <p className="text-center text-xs font-medium text-gray-500">{t("membershipPage.contactToSubscribe")}</p>
                    <div className="flex gap-2">
                      <a href={`tel:${CONTACT_PHONE_TEL}`} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-primary-700"><Phone className="h-3.5 w-3.5" />{t("membershipPage.callUs")}</a>
                      <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-green-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-green-700"><MessageCircle className="h-3.5 w-3.5" />WhatsApp</a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-primary-900"><Sparkles className="h-5 w-5 text-secondary-600" />{t("membershipPage.benefits")}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[{ icon: Crown, title: t("membershipPage.benefitBadgeTitle"), desc: t("membershipPage.benefitBadgeDesc") }, { icon: Star, title: t("membershipPage.benefitRankingTitle"), desc: t("membershipPage.benefitRankingDesc") }, { icon: ShieldCheck, title: t("membershipPage.benefitInterestsTitle"), desc: t("membershipPage.benefitInterestsDesc") }, { icon: Sparkles, title: t("membershipPage.benefitAiTitle"), desc: t("membershipPage.benefitAiDesc") }, { icon: Check, title: t("membershipPage.benefitContactTitle"), desc: t("membershipPage.benefitContactDesc") }, { icon: Crown, title: t("membershipPage.benefitFeaturedTitle"), desc: t("membershipPage.benefitFeaturedDesc") }].map((b) => (
              <div key={b.title} className="rounded-xl border border-primary-50 p-4"><b.icon className="h-5 w-5 text-secondary-600" /><p className="mt-2 text-sm font-semibold text-primary-900">{b.title}</p><p className="text-xs text-gray-500">{b.desc}</p></div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-6 text-center text-white shadow-lg">
          <p className="text-lg font-semibold">{t("membershipPage.contactCtaTitle")}</p>
          <p className="mt-1 text-sm text-primary-100">{t("membershipPage.contactCtaDesc")}</p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={`tel:${CONTACT_PHONE_TEL}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lg transition hover:bg-primary-50"><Phone className="h-4 w-4" />{CONTACT_PHONE}</a>
            <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"><MessageCircle className="h-4 w-4" />WhatsApp</a>
          </div>
        </div>
      </div>
  );
}
