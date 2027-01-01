import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

const description = `Company details for ${site.legalName}.`;

export const metadata: Metadata = {
  title: "Legal",
  description,
  alternates: { canonical: "/legal" },
  openGraph: {
    type: "website",
    url: "/legal",
    locale: "en_US",
    title: "Legal · Yantrava Labs",
    description,
    siteName: site.name,
  },
};

// UK law requires these details on a company's website
// (Company, LLP and Business (Names and Trading Disclosures) Regulations 2015).
const details = [
  { label: "Company name", value: site.legalName },
  { label: "Company number", value: site.companyNumber },
  { label: "Registered in", value: site.registeredIn },
  { label: "Registered office", value: site.address },
] as const;

export default function LegalPage() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-svh max-w-[1280px] flex-col px-6 py-10 md:px-10"
    >
      <Link href="/" aria-label="Yantrava Labs home" className="self-start">
        <Logo className="h-12 w-auto text-bone" />
      </Link>

      <h1 className="mt-20 text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.03em] text-bone md:mt-28">
        Legal
      </h1>

      <dl className="mt-12 max-w-[44rem] border-t">
        {details.map((item) => (
          <div
            key={item.label}
            className="grid gap-1 border-b py-5 sm:grid-cols-[14rem_1fr] sm:gap-6"
          >
            <dt className="text-sm text-bone-dim sm:text-base">{item.label}</dt>
            <dd className="text-base text-bone">{item.value}</dd>
          </div>
        ))}
        <div className="grid gap-1 border-b py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
          <dt className="text-sm text-bone-dim sm:text-base">Email</dt>
          <dd className="text-base text-bone">
            <a
              href={`mailto:${site.email}`}
              className="underline decoration-bone-faint underline-offset-4 transition-colors hover:decoration-bone"
            >
              {site.email}
            </a>
          </dd>
        </div>
      </dl>

      <p className="mt-auto pt-16 text-sm">
        <Link
          href="/"
          className="text-bone-dim transition-colors hover:text-bone"
        >
          ← Back to home
        </Link>
      </p>
    </main>
  );
}
