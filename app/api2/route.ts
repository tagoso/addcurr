import { NextResponse } from "next/server";
import type { CryptoCurrency, CryptoRatesResponse } from "@/types/interfaces";

const coinIds: Record<CryptoCurrency, string> = {
  BTC: "90",
  ETH: "80",
  BNB: "2710",
  SOL: "48543",
  XRP: "58",
  ICP: "47311",
};

const pricesUrl = `https://api.coinlore.net/api/v2/price/?ids=${Object.values(coinIds).join(",")}&vs=usd`;

interface CoinLorePrices {
  data: Record<string, { symbol: string; prices: { USD: string | null } }>;
  meta: { synced_at: string };
}

export const revalidate = 0;

export async function GET() {
  try {
    const response = await fetch(pricesUrl, {
      next: { revalidate: 180 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`CoinLore returned HTTP ${response.status}`);
    }

    const { data: quotes, meta }: CoinLorePrices = await response.json();
    if (!Number.isFinite(Date.parse(meta.synced_at))) {
      throw new Error("CoinLore returned an invalid snapshot timestamp");
    }

    const prices = Object.entries(coinIds).map(([currency, id]) => {
      const quote = quotes[id];
      const usd = Number(quote?.prices.USD);
      if (quote?.symbol !== currency || !Number.isFinite(usd) || usd <= 0) {
        throw new Error(`CoinLore returned an invalid or missing price for ${currency}`);
      }

      return [`${currency}/USD`, usd] as const;
    });

    const data: CryptoRatesResponse = {
      ForexDataCrypto: {
        prices: Object.fromEntries(prices) as Record<`${CryptoCurrency}/USD`, number>,
        updated: meta.synced_at,
      },
    };
    return NextResponse.json(data);
  } catch (error) {
    console.error("Could not load crypto prices", error);
    return NextResponse.json({ error: "Crypto prices are temporarily unavailable" }, { status: 502 });
  }
}
