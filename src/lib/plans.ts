export type PlanId = "basic" | "premium" | "elite";

export interface Plan {
  id: PlanId;
  name: string;
  amount: number;
  priceLabel: string;
  description: string;
  biodataLimit: number;
  validityDays: number;
  features: string[];
  highlight?: boolean;
}

export const PLANS: Record<PlanId, Plan> = {
  basic: {
    id: "basic",
    name: "Basic",
    amount: 199900,
    priceLabel: "₹1,999",
    description: "View and download up to 12 matching biodata.",
    biodataLimit: 12,
    validityDays: 3,
    features: [
      "View up to 12 matching biodata",
      "Download up to 12 matching biodata",
      "Biodata selected based on your partner preferences",
      "Access expires after 3 days",
    ],
  },
  premium: {
    id: "premium",
    name: "Plus",
    amount: 399900,
    priceLabel: "₹3,999",
    description: "View and download up to 26 matching biodata.",
    biodataLimit: 26,
    validityDays: 3,
    features: [
      "View up to 26 matching biodata",
      "Download up to 26 matching biodata",
      "Biodata selected based on your partner preferences",
      "Access expires after 3 days",
    ],
    highlight: true,
  },
  elite: {
    id: "elite",
    name: "Advanced",
    amount: 799900,
    priceLabel: "₹7,999",
    description: "View and download up to 56 matching biodata.",
    biodataLimit: 56,
    validityDays: 3,
    features: [
      "View up to 56 matching biodata",
      "Download up to 56 matching biodata",
      "Biodata selected based on your partner preferences",
      "Access expires after 3 days",
    ],
  },
};

export interface Membership {
  uid: string;
  plan: PlanId;
  status: "active" | "expired" | "cancelled";
  paymentStatus: "paid" | "pending" | "failed";
  paymentId: string;
  orderId: string;
  amount: number;
  currency: string;
  activatedAt: number | null;
  expiryDate: number | null;
  createdAt: number | null;
  updatedAt: number | null;
}
