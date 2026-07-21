"use client";

import { DOCUMENTS } from "@/lib/content/documents";
import { Download, FileText } from "lucide-react";

export function DocumentsPanel() {
  const doc = DOCUMENTS.items[0];

  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-ink-muted">{DOCUMENTS.intro}</p>

      {doc ? (
        <a
          href={doc.href}
          download="Rawad_Abou_Ibrahim_CV.pdf"
          className="group flex items-start gap-4 rounded-lg border border-gold/25 bg-parchment-light px-4 py-4 transition hover:border-gold/45 hover:bg-cream/80"
        >
          <span
            className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-md border border-ink/10 bg-cream text-clay"
            aria-hidden
          >
            <FileText className="size-5" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-semibold text-ink group-hover:text-clay">
                {doc.title}
              </span>
              <span className="rounded-md border border-ink/10 bg-cream px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-muted">
                Resume · {doc.fileType}
                {doc.fileSize ? ` · ${doc.fileSize}` : ""}
              </span>
            </span>
            <span className="mt-1 block text-sm text-ink-muted">
              {doc.description}
            </span>
          </span>

          <Download
            className="mt-1 size-5 shrink-0 text-clay opacity-60 transition group-hover:opacity-100"
            aria-hidden
          />
        </a>
      ) : null}
    </div>
  );
}
