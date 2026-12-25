"use client";

import { LaqtaOffer } from "@/types/offers";

interface OfferCardProps {
  offer: LaqtaOffer;
  currency: "USD" | "IQD";
  usdToIqd: number;
}

export function OfferCard({ offer, currency, usdToIqd }: OfferCardProps) {
  const formatPrice = (usd: number) => {
    if (currency === "USD") return `$${usd.toFixed(usd % 1 === 0 ? 0 : 2)}`;
    const iqd = Math.round((usd * usdToIqd) / 100) * 100;
    return `${iqd.toLocaleString("ar-IQ")} د.ع`;
  };

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111827]/90 p-5 backdrop-blur transition hover:border-sky-400/50 hover:shadow-[0_0_30px_rgba(56,189,248,0.12)]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-50">{offer.serviceName}</h3>
            <p className="text-xs text-slate-400">
              {offer.planName} · {offer.billingCycle}
            </p>
          </div>
          {offer.badge && (
            <span className="rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              {offer.badge}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-baseline gap-2.5">
          <span className="text-2xl font-extrabold text-sky-300">
            {formatPrice(offer.discountPriceUsd)}
          </span>
          {offer.discountPriceUsd < offer.originalPriceUsd && (
            <span className="text-sm text-slate-500 line-through">
              {formatPrice(offer.originalPriceUsd)}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg border border-amber-400/20 bg-amber-500/10 px-2.5 py-1 text-amber-300">
            {offer.iraqStatus}
          </span>
          {offer.paymentMethods.map((method) => (
            <span key={method} className="rounded-lg bg-white/5 px-2.5 py-1 text-slate-300">
              {method}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <p className="mb-3 text-[11px] text-slate-400">{offer.lastVerifiedLabel}</p>
        <a
          href={offer.officialOfferUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-sky-500 to-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:opacity-95"
        >
          <span>احصل على العرض من الموقع الرسمي</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}