import ForexConverter from "@/components/currency-converter";

export default function Page() {
  return (
    <>
      <header className="m-0 items-center">
        Addcurr - the fastest portfolio.{" "}
        <span className="bg-gradient-to-r from-orange-400 from-40% via-red-500 via-50% to-purple-600 to-60% bg-clip-text font-extrabold text-transparent dark:from-yellow-400 dark:via-pink-500 dark:to-indigo-400">
          3rd anniversary!
        </span>
      </header>
      <ForexConverter />
    </>
  );
}
