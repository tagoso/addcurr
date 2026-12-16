export type FiatCurrency =
  | "USD"
  | "EUR"
  | "CNY"
  | "JPY"
  | "GBP"
  | "AUD"
  | "INR"
  | "BRL"
  | "ZAR"
  | "CHF"
  | "SEK"
  | "CAD"
  | "RUB"
  | "MXN"
  | "TRY"
  | "SAR"
  | "MYR"
  | "NZD"
  | "THB"
  | "PHP"
  | "NGN";

export type CryptoCurrency = "BTC" | "ETH" | "BNB" | "SOL" | "XRP" | "ICP";

export type Currency = FiatCurrency | CryptoCurrency;

export interface FiatRatesResponse {
  ForexData: {
    base: "USD";
    results: Record<FiatCurrency, number>;
    updated: string;
    dates: string[];
  };
}

export interface CryptoRatesResponse {
  ForexDataCrypto: {
    prices: Record<`${CryptoCurrency}/USD`, number>;
    updated: string;
  };
}

export type CurrencyValue = number | string | undefined;

export interface CurrencyInfo {
  name: Currency;
  value: CurrencyValue;
  rate: number | undefined;
  symbol: string;
  setValue: React.Dispatch<React.SetStateAction<CurrencyValue>>;
}
