"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import { PixelIcon } from "@/components/pixel-icon";
import { RevealText } from "@/components/reveal-text";
import { Tag } from "@/components/tag";
import { BentoCard } from "@/components/bento-card";
import { TEXT } from "@/lib/text-sizes";
import {
  SEEDED_RECOMMENDATIONS,
  type RecommendationItem,
} from "@/lib/recommendations";

interface RecommendationsSectionProps {
  portfolio: any;
}

function LinkedInMark({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function splitParagraphs(content: string): string[] {
  return content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function AuthorAvatar({ rec }: { rec: RecommendationItem }) {
  if (rec.authorAvatarUrl) {
    return (
      <img
        src={rec.authorAvatarUrl}
        alt={rec.authorName}
        className="w-12 h-12 rounded-xl object-cover border border-ink/10 shrink-0"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="w-12 h-12 rounded-xl bg-ink/[0.05] border border-ink/10 flex items-center justify-center font-mono text-sm font-medium text-ink/75 tracking-wider shrink-0"
    >
      {getInitials(rec.authorName)}
    </div>
  );
}

function SourceBadge({
  source,
  hasDocument,
}: {
  source?: string;
  hasDocument?: boolean;
}) {
  const label = source || (hasDocument ? "PDF Letter" : "LinkedIn");
  const normalized = label.toLowerCase();
  const isLinkedIn = normalized === "linkedin";
  const isPdf =
    normalized.includes("pdf") ||
    normalized.includes("letter") ||
    (!isLinkedIn && Boolean(hasDocument));

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink/55 bg-ink/[0.04] border border-ink/[0.06] px-2.5 py-1 rounded-full">
      {isLinkedIn && <LinkedInMark className="w-3 h-3 text-ink/60" />}
      {isPdf && <FileText className="w-3 h-3 text-ink/60" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

function FeaturedRecommendationCard({
  rec,
  index,
}: {
  rec: RecommendationItem;
  index: number;
}) {
  const paragraphs = splitParagraphs(rec.content);
  const sourceLabel = rec.source || "LinkedIn";
  const citeUrl = rec.authorProfileUrl || rec.documentUrl || undefined;

  return (
    <article className="@container h-full">
      <div className="grid grid-cols-1 @3xl:grid-cols-12 h-full">
        {/* Left attribution rail */}
        <div className="@3xl:col-span-4 p-8 md:p-10 border-b @3xl:border-b-0 @3xl:border-r border-ink/[0.06] flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
              <span className="font-pixel text-[11px] text-ink/25 tracking-widest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <SourceBadge
                source={rec.source}
                hasDocument={Boolean(rec.documentUrl)}
              />
            </div>

            <header className="space-y-4">
              <AuthorAvatar rec={rec} />
              <div className="space-y-1">
                <h3
                  className={`${TEXT.cardTitle} font-semibold tracking-tight text-ink text-balance`}
                >
                  {rec.authorName}
                </h3>
                <p className="text-sm font-medium text-ink/75">
                  {rec.authorRole}
                </p>
                <p className="text-sm text-ink/45">{rec.authorCompany}</p>
              </div>
            </header>
          </div>

          <div className="space-y-4">
            {rec.documentUrl && (
              <a
                href={rec.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-ink/15 bg-ink/[0.04] text-xs font-mono uppercase tracking-wider text-ink hover:bg-ink hover:text-paper hover:border-ink transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  View PDF Letter
                  <span className="sr-only">
                    {" "}
                    — {rec.authorName}&apos;s recommendation letter
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            <footer className="pt-6 border-t border-ink/[0.06] space-y-4">
              <div>
                <p className="font-mono text-xs text-ink/45 leading-relaxed">
                  {rec.relationship}
                </p>
                <time className="block font-mono text-[11px] uppercase tracking-widest text-ink/35 mt-1.5">
                  {rec.date}
                </time>
              </div>

              {rec.authorProfileUrl && (
                <a
                  href={rec.authorProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink/60 hover:text-ink transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>
                    View on {sourceLabel}
                    <span className="sr-only">
                      {" "}
                      — {rec.authorName}&apos;s profile
                    </span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </footer>
          </div>
        </div>

        {/* Right editorial quote column */}
        <div className="@3xl:col-span-8 p-8 md:p-10 lg:p-12 flex flex-col justify-between gap-8 relative">
          <div className="space-y-4">
            <span
              aria-hidden="true"
              className="block text-ink/[0.08] select-none font-serif text-6xl leading-none -mb-2"
            >
              &ldquo;
            </span>

            <blockquote
              cite={citeUrl}
              className="space-y-4 max-w-[64ch] text-pretty"
            >
              {paragraphs.map((paragraph, pIdx) => {
                const isFirst = pIdx === 0;
                const isLast =
                  paragraphs.length > 1 && pIdx === paragraphs.length - 1;

                const toneClass = isFirst
                  ? "text-base md:text-lg text-ink/90 leading-[1.75]"
                  : isLast
                    ? "text-base md:text-lg text-ink/90 font-medium leading-[1.7] pt-1"
                    : "text-[15px] md:text-base text-ink/65 leading-[1.78]";

                return (
                  <p key={pIdx} className={toneClass}>
                    {paragraph}
                  </p>
                );
              })}
            </blockquote>
          </div>

          {rec.tags && rec.tags.length > 0 && (
            <div className="pt-6 border-t border-ink/[0.06] flex flex-wrap gap-2">
              {rec.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-ink/50 bg-ink/[0.04] border border-ink/[0.06]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function RecommendationsSection({
  portfolio,
}: RecommendationsSectionProps) {
  const rawRecommendations = portfolio?.recommendations;
  const recommendations: RecommendationItem[] =
    Array.isArray(rawRecommendations) && rawRecommendations.length > 0
      ? rawRecommendations
      : SEEDED_RECOMMENDATIONS;

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = Math.min(
    activeIndex,
    Math.max(recommendations.length - 1, 0),
  );
  const currentRecommendation = recommendations[safeIndex];
  const totalCount = recommendations.length;

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="recommendations"
      aria-label="Recommendations received"
      className="py-32 px-6 md:px-12 lg:px-20 border-t border-ink/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <PixelIcon type="recommendations" size={32} />
              <Tag>RECOMMENDATIONS</Tag>
            </div>
            <RevealText
              className={`${TEXT.sectionTitle} font-light tracking-tight leading-[1.05] text-balance`}
            >
              {"Words from people\nI've worked with."}
            </RevealText>
          </div>

          {totalCount > 1 && (
            <nav
              aria-label="Recommendations pagination"
              className="flex flex-col items-start md:items-end gap-2.5 shrink-0"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-ink/45 md:text-right">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(totalCount).padStart(2, "0")} ·{" "}
                {currentRecommendation.authorName}
              </p>

              <div className="flex items-center gap-2 flex-wrap md:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => Math.max(0, prev - 1))
                  }
                  disabled={safeIndex === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-ink/10 bg-paper/60 text-xs font-mono uppercase tracking-wider text-ink/60 hover:text-ink hover:bg-ink/[0.03] disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {recommendations.map((item, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={item.id || item._id || `${item.authorName}-${idx}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={`Recommendation ${idx + 1}: ${item.authorName}`}
                        className={`min-w-9 px-2.5 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          isActive
                            ? "bg-ink text-paper border border-ink shadow-sm"
                            : "bg-paper/60 border border-ink/10 text-ink/50 hover:text-ink hover:bg-ink/[0.03]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => Math.min(totalCount - 1, prev + 1))
                  }
                  disabled={safeIndex === totalCount - 1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-ink/10 bg-paper/60 text-xs font-mono uppercase tracking-wider text-ink/60 hover:text-ink hover:bg-ink/[0.03] disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
        </div>

        <div className="grid grid-cols-12 gap-4" onMouseMove={handleMouse}>
          {currentRecommendation && (
            <BentoCard className="col-span-12" delay={0}>
              <FeaturedRecommendationCard
                key={
                  currentRecommendation.id ||
                  currentRecommendation._id ||
                  `${currentRecommendation.authorName}-${safeIndex}`
                }
                rec={currentRecommendation}
                index={safeIndex}
              />
            </BentoCard>
          )}
        </div>
      </div>
    </section>
  );
}
