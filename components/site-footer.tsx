import Link from "next/link";
import React from "react";
import { CurrencyInfo } from "@/types/interfaces";

// turn off type checking
declare global {
  interface Window {
    dislaimer_modal: any;
    rate_modal: any;
    information_modal: any;
  }
}

interface SiteFooterProps {
  currencies: { [key: string]: CurrencyInfo };
}

const SiteFooter: React.FC<SiteFooterProps> = ({ currencies }) => {
  return (
    <>
      <div className="m-1 p-2 px-1 text-sm text-slate-500 dark:text-slate-400 md:text-base">
        <Link className="underline" href="/how-to">
          How to use?
        </Link>
        {" / "}
        <span className="cursor-pointer underline" onClick={() => window.information_modal.showModal()}>
          FAQ
        </span>
        {" / "}
        <span className="cursor-pointer underline" onClick={() => window.rate_modal.showModal()}>
          Rate
        </span>
        {" / "}
        <span className="cursor-pointer underline" onClick={() => window.dislaimer_modal.showModal()}>
          Disclaimer
        </span>
        {" / "}
        <span className="underline">
          <a href="https://github.com/tagoso/addcurr">View on GitHub</a>
        </span>
      </div>
      <dialog id="information_modal" className="modal dark:text-slate-400">
        <form method="dialog" className="modal-box  bg-slate-50 dark:bg-slate-800">
          <button className="btn-ghost btn-sm btn-circle btn absolute right-2 top-2">✕</button>
          <h3 className="text-lg font-bold">Clear</h3>
          <p className="py-4">
            Clears all entered amounts.
          </p>
          <h3 className="text-lg font-bold">How often do rates update?</h3>
          <p className="py-4">
            Fiat rates are published daily or a few times a day depending on the source. Crypto prices update
            every few minutes.
          </p>
          <h3 className="text-lg font-bold">Pro tip: Copy 📋</h3>
          <p className="py-4">
            <span>You can click the total number to copy it.</span>
          </p>
        </form>
      </dialog>
      <dialog id="rate_modal" className="modal dark:text-slate-400">
        <form method="dialog" className="modal-box  bg-slate-50 dark:bg-slate-800">
          <button className="btn-ghost btn-sm btn-circle btn absolute right-2 top-2">✕</button>
          <h3 className="text-lg font-bold">Rate 🌐</h3>
          <p className="py-4">
            Units per US dollar
            <br />
            <span>
              {Object.entries(currencies).map(([key, { name, rate }]) => (
                <React.Fragment key={key}>
                  {name}: {rate ?? "N/A"}
                  <br />
                </React.Fragment>
              ))}
            </span>
          </p>
        </form>
      </dialog>
      <dialog id="dislaimer_modal" className="modal dark:text-slate-400">
        <form method="dialog" className="modal-box  bg-slate-50  dark:bg-slate-800">
          <button className="btn-ghost btn-sm btn-circle btn absolute right-2 top-2">✕</button>
          <h3 className="text-lg font-bold">Disclaimer 💃</h3>
          <p className="py-4">
            <span>
              Addcurr provides data for informational use only. We do not offer financial, investment, legal, or
              accounting advice. It is up to you to decide what financial actions are right for you. Keep in mind, the
              data we provide might be delayed. Also, we do not confirm the accuracy of our data and we are not obliged
              to do so.
            </span>
          </p>
        </form>
      </dialog>
    </>
  );
};

export default SiteFooter;
