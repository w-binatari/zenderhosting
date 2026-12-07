import Link from "next/link";
import { Fragment } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { RichPageHero } from "@/components/ui/RichPageHero";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import {
  PRIVACY_POLICY,
  PRIVACY_POLICY_EFFECTIVE,
  PRIVACY_POLICY_UPDATED,
  type PolicyBlock,
} from "@/lib/privacy-policy";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Zender Finance Ltd collects, uses, shares, retains and protects personal data under the Nigeria Data Protection Act 2023, and how to exercise your rights.",
  path: "/privacy",
});

const LINKABLE = /(https:\/\/[^\s]+?|[\w.+-]+@zenderfinance\.com)(?=[.,;)]?(?:\s|$))/g;

/** Turns the policy's plain email addresses and URLs into links. */
function withLinks(text: string) {
  return text.split(LINKABLE).map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
    if (part.includes("@")) {
      return (
        <a key={index} href={`mailto:${part}`} className="text-link">
          {part}
        </a>
      );
    }
    if (part.startsWith(SITE_URL)) {
      const path = part.slice(SITE_URL.length) || "/";
      return (
        <Link key={index} href={path} className="text-link">
          {part}
        </Link>
      );
    }
    return (
      <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="text-link">
        {part}
      </a>
    );
  });
}

function Block({ block }: { block: PolicyBlock }) {
  if (block.type === "h3") {
    return <h3 className="pt-2 text-base font-semibold text-zender-navy">{block.text}</h3>;
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zender-navy/70 marker:text-zender-teal">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p className="text-sm leading-relaxed text-zender-navy/70">{withLinks(block.text)}</p>;
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Privacy Policy", path: "/privacy" }])} />
      <SiteHeader />
      <main className="overflow-hidden">
        <RichPageHero
          title="Privacy Policy"
          description="How Zender Finance Ltd collects, uses, shares and protects personal data, and the rights you have over it."
        />
        <section className="section bg-white">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-zender-navy/70">
              Zender Finance Ltd. Effective {PRIVACY_POLICY_EFFECTIVE}. Last updated{" "}
              {PRIVACY_POLICY_UPDATED}.
            </p>

            <nav aria-label="Privacy Policy sections" className="mt-8 rounded-lg bg-zender-tint p-6">
              <h2 className="text-sm font-semibold text-zender-navy">Contents</h2>
              <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                {PRIVACY_POLICY.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="text-zender-navy/70 transition hover:text-zender-teal">
                      {index + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-12 space-y-12">
              {PRIVACY_POLICY.map((section, index) => (
                <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
                  <h2 className="text-xl font-semibold text-zender-navy">
                    {index + 1}. {section.title}
                  </h2>
                  {section.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} />
                  ))}
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
