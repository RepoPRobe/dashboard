import Link from "next/link";
import React from "react";
import AppHeader from "@/components/AppHeader";
import BrandName from "@/components/BrandName";
import { readLegalDocument, type LegalDocumentName } from "@/lib/legal";

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

function normalizeLink(href: string): string {
  const pageMap: Record<string, string> = {
    "privacy-policy.md": "/privacy",
    "terms-of-service.md": "/terms",
  };
  return pageMap[href] ?? href;
}

function renderInline(text: string): React.ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
  return text.split(pattern).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    const linkMatch = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const normalizedHref = normalizeLink(href);
      const external = /^https?:\/\//.test(normalizedHref);
      return (
        <Link
          key={index}
          href={normalizedHref}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="font-medium text-indigo-700 underline decoration-indigo-200 underline-offset-4 hover:text-indigo-900"
        >
          {label}
        </Link>
      );
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function MarkdownContent({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] | null = null;
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    if (!paragraphLines.length) return;
    blocks.push(
      <p key={`p-${blocks.length}`} className="mt-2 text-[15px] leading-6 text-slate-700 sm:text-base sm:leading-7">
        {renderInline(paragraphLines.join(" ").trim())}
      </p>,
    );
    paragraphLines = [];
  };

  const flushList = () => {
    if (!listItems?.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="mt-3 list-disc space-y-1 pl-6 text-[15px] leading-6 text-slate-700 marker:text-indigo-400 sm:text-base sm:leading-7">
        {listItems.map((item, index) => (
          <li key={index}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    listItems = null;
  };

  lines.forEach((line, lineIndex) => {
    const headingMatch = /^(#{1,6})\s+(.+)$/g.exec(line);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      if (level === 1) {
        blocks.push(
          <h1 key={lineIndex} className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {renderInline(text)}
          </h1>,
        );
      } else if (level === 2) {
        blocks.push(
          <h2 key={lineIndex} className="mt-7 scroll-mt-24 border-t border-slate-200 pt-6 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {renderInline(text)}
          </h2>,
        );
      } else {
        blocks.push(
          <h3 key={lineIndex} className="mt-4 text-lg font-semibold text-slate-900">
            {renderInline(text)}
          </h3>,
        );
      }
      return;
    }

    if (/^-\s+/.test(line)) {
      flushParagraph();
      if (!listItems) listItems = [];
      listItems.push(line.replace(/^-\s+/, ""));
      return;
    }

    if (!line.trim()) {
      flushParagraph();
      flushList();
      return;
    }

    flushList();
    paragraphLines.push(line.trim());
  });

  flushParagraph();
  flushList();
  return <>{blocks}</>;
}

export default function LegalPage({ documentName }: { documentName: LegalDocumentName }) {
  const source = readLegalDocument(documentName);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <AppHeader />

      <main className="px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Legal pages" className="mb-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-slate-200 pb-5 text-sm">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium text-slate-600 hover:text-indigo-700"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <article className="rounded-xl border border-slate-200 bg-white px-5 py-7 shadow-sm sm:px-10 sm:py-10">
            <MarkdownContent source={source} />
          </article>

          <footer className="mt-8 border-t border-slate-200 pt-6">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-900">
                <BrandName />
              </span>
            </Link>
            <p className="mt-3 text-xs text-slate-500">
              <Link href="/" className="hover:text-indigo-700">Return to RepoPRobe</Link>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
