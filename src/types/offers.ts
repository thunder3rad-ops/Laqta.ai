export type OfferCategory = "all" | "ai" | "design" | "office" | "dev" | "students";

export interface LaqtaOffer {
  id: string;
  serviceName: string;
  category: Exclude<OfferCategory, "all">;
  planName: string;
  originalPriceUsd: number;
  discountPriceUsd: number;
  billingCycle: "شهري" | "سنوي" | "تجربة مجانية";
  iraqStatus: "متاح مباشرة" | "يحتاج إيميل جامعي" | "عبر متجر التطبيقات";
  paymentMethods: string[];
  officialOfferUrl: string;
  lastVerifiedLabel: string;
  badge?: string;
}