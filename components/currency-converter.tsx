"use client";

import React, { useEffect, useState } from "react";
import { fetchCryptoRates, fetchFiatRates } from "@/lib/FetchAPI";
import CurrencyInput from "./currency-input";
import SiteFooter from "./site-footer";
import type { Currency, CurrencyInfo, CurrencyValue } from "@/types/interfaces";

type RateSource<T> =
  | { status: "loading" }
  | { status: "unavailable" }
  | { status: "ready"; data: T };

function useRateSource<T>(fetchRates: (signal: AbortSignal) => Promise<T>) {
  const [source, setSource] = useState<RateSource<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchRates(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) {
          setSource({ status: "ready", data });
        }
      },
      (error) => {
        if (!controller.signal.aborted) {
          console.error(error);
          setSource({ status: "unavailable" });
        }
      }
    );

    return () => controller.abort();
  }, [fetchRates, attempt]);

  const retry = () => {
    setSource({ status: "loading" });
    setAttempt((previous) => previous + 1);
  };

  return { source, retry };
}

const ForexConverter: React.FC = () => {
  const { source: fiatSource, retry: retryFiat } = useRateSource(fetchFiatRates);
  const { source: cryptoSource, retry: retryCrypto } = useRateSource(fetchCryptoRates);
  const [selectedName, setSelectedName] = useState<Currency>("USD");

  // useState for user input value
  const [usdValue, setUsdValue] = useState<CurrencyValue>(undefined);
  const [eurValue, setEurValue] = useState<CurrencyValue>(undefined);
  const [cnyValue, setCnyValue] = useState<CurrencyValue>(undefined);
  const [jpyValue, setJpyValue] = useState<CurrencyValue>(undefined);
  const [gbpValue, setGbpValue] = useState<CurrencyValue>(undefined);
  const [audValue, setAudValue] = useState<CurrencyValue>(undefined);
  const [inrValue, setInrValue] = useState<CurrencyValue>(undefined);
  const [brlValue, setBrlValue] = useState<CurrencyValue>(undefined);
  const [zarValue, setZarValue] = useState<CurrencyValue>(undefined);
  const [chfValue, setChfValue] = useState<CurrencyValue>(undefined);
  const [sekValue, setSekValue] = useState<CurrencyValue>(undefined);
  const [cadValue, setCadValue] = useState<CurrencyValue>(undefined);
  const [rubValue, setRubValue] = useState<CurrencyValue>(undefined);
  const [mxnValue, setMxnValue] = useState<CurrencyValue>(undefined);
  const [tryValue, setTryValue] = useState<CurrencyValue>(undefined);
  const [sarValue, setSarValue] = useState<CurrencyValue>(undefined);
  const [myrValue, setMyrValue] = useState<CurrencyValue>(undefined);
  const [nzdValue, setNzdValue] = useState<CurrencyValue>(undefined);
  const [thbValue, setThbValue] = useState<CurrencyValue>(undefined);
  const [phpValue, setPhpValue] = useState<CurrencyValue>(undefined);
  const [ngnValue, setNgnValue] = useState<CurrencyValue>(undefined);
  const [btcValue, setBtcValue] = useState<CurrencyValue>(undefined);
  const [ethValue, setEthValue] = useState<CurrencyValue>(undefined);
  const [bnbValue, setBnbValue] = useState<CurrencyValue>(undefined);
  const [solValue, setSolValue] = useState<CurrencyValue>(undefined);
  const [xrpValue, setXrpValue] = useState<CurrencyValue>(undefined);
  const [icpValue, setIcpValue] = useState<CurrencyValue>(undefined);

  const fiat = fiatSource.status === "ready" ? fiatSource.data : undefined;
  const crypto = cryptoSource.status === "ready" ? cryptoSource.data : undefined;
  const rates: Partial<Record<Currency, number>> = {
    USD: 1,
    ...fiat?.results,
    ...crypto?.results,
  };

  const currencies: { [key: string]: CurrencyInfo } = {
    USD: {
      name: "USD",
      value: usdValue,
      rate: rates.USD,
      symbol: "$",
      setValue: setUsdValue,
    },
    EUR: {
      name: "EUR",
      value: eurValue,
      rate: rates.EUR,
      symbol: "€",
      setValue: setEurValue,
    },
    CNY: {
      name: "CNY",
      value: cnyValue,
      rate: rates.CNY,
      symbol: "¥",
      setValue: setCnyValue,
    },
    JPY: {
      name: "JPY",
      value: jpyValue,
      rate: rates.JPY,
      symbol: "¥",
      setValue: setJpyValue,
    },
    GBP: {
      name: "GBP",
      value: gbpValue,
      rate: rates.GBP,
      symbol: "£",
      setValue: setGbpValue,
    },
    AUD: {
      name: "AUD",
      value: audValue,
      rate: rates.AUD,
      symbol: "A$",
      setValue: setAudValue,
    },
    NZD: {
      name: "NZD",
      value: nzdValue,
      rate: rates.NZD,
      symbol: "NZ$",
      setValue: setNzdValue,
    },
    INR: {
      name: "INR",
      value: inrValue,
      rate: rates.INR,
      symbol: "₹",
      setValue: setInrValue,
    },
    BRL: {
      name: "BRL",
      value: brlValue,
      rate: rates.BRL,
      symbol: "R$",
      setValue: setBrlValue,
    },
    THB: {
      name: "THB",
      value: thbValue,
      rate: rates.THB,
      symbol: "฿",
      setValue: setThbValue,
    },
    BTC: {
      name: "BTC",
      value: btcValue,
      rate: rates.BTC,
      symbol: "₿",
      setValue: setBtcValue,
    },
    ETH: {
      name: "ETH",
      value: ethValue,
      rate: rates.ETH,
      symbol: "Ξ",
      setValue: setEthValue,
    },
    ZAR: {
      name: "ZAR",
      value: zarValue,
      rate: rates.ZAR,
      symbol: "R",
      setValue: setZarValue,
    },
    CHF: {
      name: "CHF",
      value: chfValue,
      rate: rates.CHF,
      symbol: "CHF",
      setValue: setChfValue,
    },
    SEK: {
      name: "SEK",
      value: sekValue,
      rate: rates.SEK,
      symbol: "kr",
      setValue: setSekValue,
    },
    CAD: {
      name: "CAD",
      value: cadValue,
      rate: rates.CAD,
      symbol: "C$",
      setValue: setCadValue,
    },
    RUB: {
      name: "RUB",
      value: rubValue,
      rate: rates.RUB,
      symbol: "₽",
      setValue: setRubValue,
    },
    MXN: {
      name: "MXN",
      value: mxnValue,
      rate: rates.MXN,
      symbol: "MX$",
      setValue: setMxnValue,
    },
    TRY: {
      name: "TRY",
      value: tryValue,
      rate: rates.TRY,
      symbol: "₺",
      setValue: setTryValue,
    },
    SAR: {
      name: "SAR",
      value: sarValue,
      rate: rates.SAR,
      symbol: "﷼",
      setValue: setSarValue,
    },
    MYR: {
      name: "MYR",
      value: myrValue,
      rate: rates.MYR,
      symbol: "RM",
      setValue: setMyrValue,
    },
    PHP: {
      name: "PHP",
      value: phpValue,
      rate: rates.PHP,
      symbol: "₱",
      setValue: setPhpValue,
    },
    NGN: {
      name: "NGN",
      value: ngnValue,
      rate: rates.NGN,
      symbol: "₦",
      setValue: setNgnValue,
    },
    BNB: {
      name: "BNB",
      value: bnbValue,
      rate: rates.BNB,
      symbol: "BNB",
      setValue: setBnbValue,
    },
    SOL: {
      name: "SOL",
      value: solValue,
      rate: rates.SOL,
      symbol: "SOL",
      setValue: setSolValue,
    },
    XRP: {
      name: "XRP",
      value: xrpValue,
      rate: rates.XRP,
      symbol: "XRP",
      setValue: setXrpValue,
    },
    ICP: {
      name: "ICP",
      value: icpValue,
      rate: rates.ICP,
      symbol: "∞",
      setValue: setIcpValue,
    },
  };

  const clearInputs = () => {
    for (const currency of Object.values(currencies)) {
      currency.setValue(0);
    }
  };

  const fiatUnavailable = fiatSource.status === "unavailable";
  const cryptoUnavailable = cryptoSource.status === "unavailable";
  const isLoading = fiatSource.status === "loading" || cryptoSource.status === "loading";

  const retryUnavailableRates = () => {
    if (fiatUnavailable) retryFiat();
    if (cryptoUnavailable) retryCrypto();
  };

  if (!fiat && !crypto) {
    return (
      <>
        <div className="h-96">
          {isLoading ? (
            <p role="status">Loading rates…</p>
          ) : (
            <>
              <p role="alert">Currency rates are temporarily unavailable.</p>
              <button type="button" className="btn-xs btn mt-2" onClick={retryUnavailableRates}>
                Try again
              </button>
            </>
          )}
        </div>
        <SiteFooter currencies={currencies} />
      </>
    );
  }

  // format for displaying purpose
  const numberWithCommas = (num: { toString: () => string }) => {
    const [integerPart, decimalPart] = num.toString().split(".");

    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
  };

  const firstFiatDate = fiat?.dates[0];
  const lastFiatDate = fiat?.dates[fiat.dates.length - 1];
  const fiatDate = firstFiatDate === lastFiatDate ? firstFiatDate : `${firstFiatDate} – ${lastFiatDate}`;
  const cryptoUpdated = crypto && new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(crypto.updated));

  const selectedBase = rates[selectedName] ?? 1;
  const totalValue = Object.values(currencies).reduce(
    (sum, { value, rate }) => rate === undefined ? sum : sum + (Number(value) || 0) * (selectedBase / rate),
    0
  );

  // copy and paste
  async function copyToClipboard(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied!");
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  }

  // currency conponent
  const createCurrencyComponent = ([code, currency]: [string, CurrencyInfo]) => (
    <div
      key={code}
      className={`${
        selectedName === code
          ? "h-auto w-1/2 overflow-hidden rounded-lg bg-slate-200 p-1 dark:bg-slate-600 sm:w-1/3"
          : "h-auto w-1/2 overflow-hidden rounded-lg p-1 sm:w-1/3"
      }`}
    >
      <button
        disabled={currency.rate === undefined}
        onClick={() => setSelectedName(currency.name)}
        className={`disabled:cursor-not-allowed disabled:opacity-50 ${
          selectedName === code
            ? "w-full bg-slate-200 bg-gradient-to-r from-orange-400 from-40% via-red-500 via-50% to-purple-600 to-60% bg-clip-text text-lg font-extrabold italic text-transparent dark:from-yellow-400 dark:via-pink-500 dark:to-indigo-400 md:text-2xl"
            : "w-full text-lg italic text-slate-500 hover:bg-gradient-to-r hover:from-orange-400 hover:from-40% hover:via-red-500 hover:via-50% hover:to-purple-600 hover:to-60% hover:bg-clip-text hover:font-extrabold hover:italic hover:text-transparent hover:dark:from-yellow-400 hover:dark:via-pink-500 hover:dark:to-indigo-400 md:text-2xl"
        }`}
      >
        {code}({currency.symbol})
      </button>
      <CurrencyInput
        id={`${code}Input`}
        name={code}
        type={"search"}
        prefix={""}
        defaultValue={undefined}
        value={currency.value ? currency.value.toString() : ""}
        decimalSeparator={"."}
        placeholder={currency.rate === undefined ? "—" : "0"}
        disabled={currency.rate === undefined}
        onInputChange={currency.setValue}
      />
    </div>
  );

  // return jsx
  return (
    <>
      <div
        className="m-2 box-border h-auto w-auto cursor-pointer rounded-xl border-2 border-slate-300 bg-slate-200 p-2 text-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 md:text-2xl"
        onClick={() =>
          copyToClipboard(
            !["JPY", "INR", "THB", "RUB", "PHP", "NGN"].includes(selectedName)
              ? ["BTC", "ETH", "BNB", "SOL"].includes(selectedName)
                ? totalValue.toFixed(6)
                : totalValue.toFixed(2) // 仮想通貨なら8桁、それ以外は2桁
              : totalValue.toFixed(0) // 特定の法定通貨は整数
          )
        }
      >
        Total:{" "}
        {
          !["JPY", "INR", "THB", "RUB", "PHP", "NGN"].includes(selectedName)
            ? numberWithCommas(
                ["BTC", "ETH", "BNB", "SOL"].includes(selectedName) ? totalValue.toFixed(6) : totalValue.toFixed(2) // 仮想通貨なら8桁、それ以外は2桁
              )
            : numberWithCommas(totalValue.toFixed(0)) // 特定の法定通貨は整数
        }{" "}
        <span className="bg-gradient-to-r from-orange-400 via-red-500 to-purple-600 bg-clip-text px-1 text-lg font-extrabold italic text-transparent dark:from-yellow-400 dark:via-pink-500 dark:to-indigo-400 md:text-2xl">
          {selectedName}{" "}
        </span>
      </div>

      {(fiatUnavailable || cryptoUnavailable) && (
        <div className="m-2 text-sm">
          <span role="status">
            {fiatUnavailable ? "Fiat rates are temporarily unavailable. USD and crypto still work."
              : "Crypto prices are temporarily unavailable. Fiat conversion still works."}
          </span>{" "}
          <button type="button" className="btn-xs btn no-animation transition-none" onClick={retryUnavailableRates}>
            Try again
          </button>
        </div>
      )}
      <div className="m-1 py-1">
        <button type="button" onClick={clearInputs} className="btn-xs btn no-animation mx-1 bg-slate-200 transition-none">
          Clear
        </button>
      </div>
      <div className="flex flex-wrap content-start">
        {Object.entries(currencies).slice(0, 12).map(createCurrencyComponent)}
      </div>

      <details>
        <summary className="m-1 w-max cursor-pointer pl-1 underline dark:text-slate-400">
          15 more currencies & crypto!
        </summary>
        <div className="flex flex-wrap content-start">
          {Object.entries(currencies).slice(12).map(createCurrencyComponent)}
        </div>
      </details>
      <div className="m-1 p-1 px-2 text-sm text-slate-500 dark:text-slate-400 md:text-base">
        <p>
          Fiat rates from <a className="underline" href="https://frankfurter.dev/">Frankfurter</a>{" · "}
          {fiat ? fiatDate : fiatUnavailable ? "Unavailable" : "Loading…"}
        </p>
        <p>
          Crypto prices from <a className="underline" href="https://www.coinlore.com/">CoinLore</a>{" · "}
          {crypto ? <time dateTime={crypto.updated}>{cryptoUpdated} UTC</time>
            : cryptoUnavailable ? "Unavailable" : "Loading…"}
        </p>
      </div>

      <SiteFooter currencies={currencies} />
    </>
  );
};

export default ForexConverter;
