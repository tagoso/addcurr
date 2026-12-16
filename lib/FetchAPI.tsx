import type { CryptoCurrency, CryptoRatesResponse, FiatRatesResponse } from "@/types/interfaces";

async function fetchRates<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal });
  if (!response.ok) {
    throw new Error(`Could not load ${path} (HTTP ${response.status})`);
  }

  return response.json();
}

export async function fetchFiatRates(signal: AbortSignal) {
  const { ForexData } = await fetchRates<FiatRatesResponse>("/addcurr/api", signal);
  return ForexData;
}

export async function fetchCryptoRates(signal: AbortSignal) {
  const { ForexDataCrypto } = await fetchRates<CryptoRatesResponse>("/addcurr/api2", signal);
  const { prices, updated } = ForexDataCrypto;

  // The converter uses units per US dollar. CoinLore quotes US dollars per coin.
  const results = Object.fromEntries(
    Object.entries(prices).map(([pair, usd]) => [pair.split("/")[0], 1 / usd])
  ) as Record<CryptoCurrency, number>;

  return { results, updated };
}
