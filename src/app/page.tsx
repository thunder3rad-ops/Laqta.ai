"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SAMPLE_OFFERS } from "@/data/sampleOffers";
import { LaqtaOffer, OfferCategory } from "@/types/offers";
import { OfferCard } from "@/components/OfferCard";

const CATEGORIES: { id: OfferCategory; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "ai", label: "ذكاء اصطناعي" },
  { id: "design", label: "تصميم ومونتاج" },
  { id: "office", label: "برامج أوفيس" },
  { id: "dev", label: "برمجة" },
  { id: "students", label: "عروض الطلاب" },
];

const IRAQ_STATUS_MAP: Record<string, LaqtaOffer["iraqStatus"]> = {
  direct: "متاح مباشرة",
  student: "يحتاج إيميل جامعي",
  app_store: "عبر متجر التطبيقات",
};

const BILLING_MAP: Record<string, LaqtaOffer["billingCycle"]> = {
  monthly: "شهري",
  yearly: "سنوي",
  trial: "تجربة مجانية",
  free: "تجربة مجانية",
};

export default function HomePage() {
  const [offers, setOffers] = useState<LaqtaOffer[]>(SAMPLE_OFFERS);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<OfferCategory>("all");
  const [currency, setCurrency] = useState<"USD" | "IQD">("IQD");
  const [usdToIqd, setUsdToIqd] = useState(1320);

  useEffect(() => {
    let active = true;

    async function loadFromSupabase() {
      const { data: settings } = await supabase
        .from("app_settings")
        .select("usd_to_iqd_rate")
        .eq("id", 1)
        .single();

      if (active && settings?.usd_to_iqd_rate) {
        setUsdToIqd(Number(settings.usd_to_iqd_rate));
      }

      const { data, error } = await supabase
        .from("offers")
        .select(
          `
          id,
          plan_name,
          original_price_usd,
          discount_price_usd,
          discount_percent,
          billing_cycle,
          iraq_status,
          payment_methods,
          official_offer_url,
          last_verified_at,
          services (
            name,
            category
          )
        `
        )
        .eq("status", "published");

      if (!active || error || !data || data.length === 0) return;

      const mapped: LaqtaOffer[] = data.map((row: any) => {
        const svc = Array.isArray(row.services) ? row.services[0] : row.services;
        return {
          id: row.id,
          serviceName: svc?.name ?? "خدمة رسمية",
          category: (svc?.category as LaqtaOffer["category"]) ?? "ai",
          planName: row.plan_name,
          originalPriceUsd: Number(row.original_price_usd),
          discountPriceUsd: Number(row.discount_price_usd),
          billingCycle: BILLING_MAP[row.billing_cycle] ?? "شهري",
          iraqStatus: IRAQ_STATUS_MAP[row.iraq_status] ?? "متاح مباشرة",
          paymentMethods: Array.isArray(row.payment_methods) ? row.payment_methods : [],
          officialOfferUrl: row.official_offer_url,
          lastVerifiedLabel: "تم التحقق من المصدر الرسمي",
          badge: row.discount_percent > 0 ? `خصم ${row.discount_percent}%` : undefined,
        };
      });

      setOffers(mapped);
    }

    loadFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const filteredOffers = useMemo(() => {
    return offers.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.serviceName.toLowerCase().includes(q) ||
        item.planName.toLowerCase().includes(q) ||
        item.iraqStatus.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [offers, query, category]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/15 text-lg font-black text-sky-300">
            ل
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">لقطة AI</h1>
            <p className="text-xs text-slate-400">العراق · مصادر رسمية فقط</p>
          </div>
        </div>

        <div className="flex items-center rounded-xl border border-white/10 bg-[#111827] p-1 text-xs">
          <button
            type="button"
            onClick={() => setCurrency("IQD")}
            className={`rounded-lg px-3 py-1.5 font-semibold transition ${
              currency === "IQD" ? "bg-sky-400 text-slate-950" : "text-slate-300"
            }`}
          >
            دينار (IQD)
          </button>
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`rounded-lg px-3 py-1.5 font-semibold transition ${
              currency === "USD" ? "bg-sky-400 text-slate-950" : "text-slate-300"
            }`}
          >
            دولار (USD)
          </button>
        </div>
      </header>

      <section className="py-12 text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
          اكتشف عروض الذكاء الاصطناعي والبرامج الرسمية{" "}
          <span className="bg-gradient-to-l from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            بأسعار لقطة للعراق
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400 sm:text-base">
          لا نبيع حسابات. نتحقق من الأسعار الرسمية ونحوّلك مباشرة إلى صفحة الاشتراك المعتمدة.
        </p>

        <div className="mx-auto mt-8 max-w-xl">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن ChatGPT، Canva، Adobe، Microsoft 365..."
            className="w-full rounded-2xl border border-white/15 bg-[#111827] px-5 py-3.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400"
          />
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                category === cat.id
                  ? "bg-emerald-400 text-slate-950"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredOffers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} currency={currency} usdToIqd={usdToIqd} />
        ))}
      </section>
    </main>
  );
}