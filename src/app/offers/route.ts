import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json({ error: "Missing Supabase env" }, { status: 500 });
  }

  const supabase = createClient(url, key);

  const [{ data: settings }, { data: offers, error }] = await Promise.all([
    supabase.from("app_settings").select("usd_to_iqd_rate").eq("id", 1).single(),
    supabase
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
      .eq("status", "published"),
  ]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    usdToIqd: settings?.usd_to_iqd_rate ? Number(settings.usd_to_iqd_rate) : 1320,
    offers: offers ?? [],
  });
}