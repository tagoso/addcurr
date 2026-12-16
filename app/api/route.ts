import { NextResponse } from "next/server";
import type { FiatCurrency, FiatRatesResponse } from "@/types/interfaces";

const quotes = [
  "EUR", "CNY", "JPY", "GBP", "AUD", "INR", "BRL", "ZAR", "CHF", "SEK",
  "CAD", "RUB", "MXN", "TRY", "SAR", "MYR", "NZD", "THB", "PHP", "NGN",
] as const satisfies readonly FiatCurrency[];

const ratesUrl = `https://api.frankfurter.dev/v2/rates?base=USD&quotes=${quotes.join(",")}`;

interface FrankfurterRate {
  base: string;
  quote: string;
  rate: number;
  date: string;
}

export const revalidate = 0;

export async function GET() {
  try {
    const response = await fetch(ratesUrl, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`Frankfurter returned HTTP ${response.status}`);
    }

    const rows: FrankfurterRate[] = await response.json();
    const byCurrency = new Map(rows.map((row) => [row.quote, row]));
    const dates = new Set<string>();
    const rates = quotes.map((currency) => {
      const row = byCurrency.get(currency);
      if (
        !row || row.base !== "USD" || !Number.isFinite(row.rate) || row.rate <= 0 ||
        !/^\d{4}-\d{2}-\d{2}$/.test(row.date) || !Number.isFinite(Date.parse(row.date))
      ) {
        throw new Error(`Frankfurter returned an invalid or missing rate for ${currency}`);
      }

      dates.add(row.date);
      return [currency, row.rate] as const;
    });

    const rateDates = Array.from(dates).sort();
    const data: FiatRatesResponse = {
      ForexData: {
        base: "USD",
        results: { USD: 1, ...Object.fromEntries(rates) } as Record<FiatCurrency, number>,
        updated: rateDates[rateDates.length - 1],
        dates: rateDates,
      },
    };
    return NextResponse.json(data);
  } catch (error) {
    console.error("Could not load fiat rates", error);
    return NextResponse.json({ error: "Fiat rates are temporarily unavailable" }, { status: 502 });
  }
}
