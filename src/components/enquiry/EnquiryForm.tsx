"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ENQUIRY_CORRIDORS,
  ENQUIRY_CURRENCIES,
  ENQUIRY_TIMELINES,
  type Enquiry,
} from "@/lib/enquiries";
import { CONTACT_EMAIL, whatsAppHref } from "@/lib/site";

const fieldClass = "field";

const SENT_MESSAGE =
  "WhatsApp is open with your enquiry filled in. Tap send there to reach the desk.";

/** Plain-text copy of the enquiry for the WhatsApp and email fallbacks. */
function enquirySummary(data: FormData): string {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const lines = [
    "Hello Zender desk. Website enquiry:",
    `Name: ${value("name")}`,
    `Email: ${value("email")}`,
    `Amount: ${value("amount")} ${value("currency")}`,
    `Corridor: ${value("corridor")}`,
    `Timeline: ${value("timeline")}`,
  ];
  if (value("note")) lines.push(`Note: ${value("note")}`);
  return lines.join("\n");
}

type EnquiryDefaults = {
  amount?: string;
  currency?: string;
  corridor?: string;
  note?: string;
};

type EnquiryFormProps = {
  id?: string;
  segment?: Enquiry["segment"];
  heading?: string;
  intro?: string;
  defaults?: EnquiryDefaults;
};

function allowed<T extends string>(value: string | undefined, options: readonly T[]): T | undefined {
  return options.find((option) => option === value);
}

export function EnquiryForm({
  id = "enquiry",
  segment = "general",
  heading = "Send an enquiry",
  intro = "Amount, corridor, and timeline are enough for the desk to reply.",
  defaults,
}: EnquiryFormProps) {
  const amountDefault =
    defaults?.amount && Number(defaults.amount) > 0 ? defaults.amount : undefined;
  const currencyDefault = allowed(defaults?.currency, ENQUIRY_CURRENCIES) ?? "USD";
  const corridorDefault = allowed(defaults?.corridor, ENQUIRY_CORRIDORS) ?? "";
  const noteDefault = defaults?.note?.slice(0, 1000) || undefined;
  const [message, setMessage] = useState("");
  const [sentText, setSentText] = useState("");
  // Until React attaches onSubmit, a press would fall back to a native GET
  // submit that puts the visitor's details in the URL. Keep Send off till then.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const whatsApp = whatsAppHref(
    "Hello Zender desk. I would like to discuss a supplier or cross-border payment.",
  );

  /**
   * For now the enquiry goes to the desk's WhatsApp, prefilled, instead of
   * /api/enquiries: the HubSpot connector that route needs is not set up yet.
   */
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("companyWebsite") ?? "").trim()) return;

    const summary = enquirySummary(data);
    const href = whatsAppHref(summary);
    if (href && !window.open(href, "_blank", "noopener,noreferrer")) {
      window.location.href = href;
    }
    setSentText(summary);
    setMessage(href ? SENT_MESSAGE : "Send your enquiry to the desk by email below.");
  }

  return (
    <form id={id} onSubmit={onSubmit} className="panel p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-zender-navy">{heading}</h3>
      <p className="mt-2 text-sm text-zender-navy/70">{intro}</p>

      <div className="mt-6 space-y-4">
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor={`${id}-company-website`}>Company website</label>
          <input id={`${id}-company-website`} name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label htmlFor={`${id}-name`} className="field-label">
            Full name
          </label>
          <input id={`${id}-name`} name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="field-label">
            Work email
          </label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={fieldClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-amount`} className="field-label">
              Amount
            </label>
            <input id={`${id}-amount`} name="amount" type="number" required min="1" step="0.01" inputMode="decimal" placeholder="25000" defaultValue={amountDefault} className={fieldClass} />
          </div>
          <div>
            <label htmlFor={`${id}-currency`} className="field-label">
              Currency
            </label>
            <select id={`${id}-currency`} name="currency" required defaultValue={currencyDefault} className={fieldClass}>
              {ENQUIRY_CURRENCIES.map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-corridor`} className="field-label">
            Corridor
          </label>
          <select id={`${id}-corridor`} name="corridor" required defaultValue={corridorDefault} className={fieldClass}>
            <option value="" disabled>
              Where are the funds going?
            </option>
            {ENQUIRY_CORRIDORS.map((corridor) => (
              <option key={corridor}>{corridor}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-timeline`} className="field-label">
            Timeline
          </label>
          <select id={`${id}-timeline`} name="timeline" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              When does the supplier need the funds?
            </option>
            {ENQUIRY_TIMELINES.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-note`} className="field-label">
            Invoice note <span className="font-normal text-zender-navy/70">(optional)</span>
          </label>
          <textarea id={`${id}-note`} name="note" rows={3} placeholder="Supplier country, invoice reference, or anything the desk should know" defaultValue={noteDefault} className={`${fieldClass} resize-none`} />
        </div>

        <button
          type="submit"
          disabled={!ready}
          className="btn btn-primary w-full gap-2 disabled:opacity-60"
        >
          <WhatsAppIcon />
          Send to the desk
        </button>

        <p className="text-xs text-zender-navy/70">
          Your details go to the desk on WhatsApp. See our{" "}
          <Link href="/privacy" className="text-link">
            Privacy Policy
          </Link>
          .
        </p>

        {message ? (
          <p role="status" className="text-sm text-zender-navy/70">
            {message}
          </p>
        ) : null}

        {sentText ? (
          <div className="flex flex-col gap-2 sm:flex-row">
            {whatsAppHref(sentText) ? (
              <a
                href={whatsAppHref(sentText)!}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary flex-1 gap-2"
              >
                <WhatsAppIcon />
                Open WhatsApp again
              </a>
            ) : null}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(sentText)}`}
              className="btn btn-secondary flex-1"
            >
              Send by email
            </a>
          </div>
        ) : whatsApp ? (
          <a
            href={whatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary w-full gap-2"
          >
            <WhatsAppIcon />
            WhatsApp the desk
          </a>
        ) : null}
      </div>
    </form>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l5.9-1.1A11 11 0 0 0 20.5 3.5Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.3l-.3-.2-3.5.7.7-3.4-.2-.3A9.1 9.1 0 1 1 12 20.5Zm5-6.8c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.2-.3a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.5 4 15 15 0 0 0 1.5.6 3.6 3.6 0 0 0 1.7.1 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}
