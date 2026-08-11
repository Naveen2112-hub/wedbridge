import type { PlanInfo } from "@/lib/membership/membershipService";

export const PLANS: PlanInfo[] = [
  {
    id: "basic",
    name: "Basic",
    price: 1999,
    biodataLimit: 12,
    validityDays: 3,
    features: [
      "View up to 12 matching biodata",
      "Download up to 12 matching biodata",
      "Biodata selected based on your partner preferences",
      "Access expires after 3 days",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 3999,
    biodataLimit: 26,
    validityDays: 3,
    highlighted: true,
    features: [
      "View up to 26 matching biodata",
      "Download up to 26 matching biodata",
      "Biodata selected based on your partner preferences",
      "Access expires after 3 days",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    price: 7999,
    biodataLimit: 56,
    validityDays: 3,
    features: [
      "View up to 56 matching biodata",
      "Download up to 56 matching biodata",
      "Biodata selected based on your partner preferences",
      "Access expires after 3 days",
    ],
  },
];
