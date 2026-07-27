"use client";

import Link from "next/link";
import { modules } from "@/data/nav";
import { bankingCreditTopics } from "@/data/banking-credit";
import { creditRiskTopics } from "@/data/credit-risk";
import { corporateFinanceTopics } from "@/data/corporate-finance";
import { wholesaleTopics } from "@/data/wholesale";
import { privateBankTopics } from "@/data/private-bank";
import { marketsTopics } from "@/data/markets";
import { questions } from "@/data/questions";
import { behaviouralQuestions } from "@/data/behavioural";
import { useProgress } from "@/lib/progress";
import {
  ArrowRight,
  Landmark,
  ShieldCheck,
  Building2,
  Briefcase,
  Users,
  LineChart,
  UserCircle,
  MessageSquareHeart,
  HelpCircle,
  CalendarCheck,
} from "lucide-react";

const moduleIdMap: Record<string, string[]> = {
  "banking-credit": bankingCreditTopics.map((t) => t.id),
  "credit-risk": creditRiskTopics.map((t) => t.id),
  "corporate-finance": corporateFinanceTopics.map((t) => t.id),
  wholesale: wholesaleTopics.map((t) => t.id),
  "private-bank": privateBankTopics.map((t) => t.id),
  markets: marketsTopics.map((t) => t.id),
  behavioural: behaviouralQuestions.map((b) => b.id),
  questions: questions.map((q) => q.id),
};

const icons: Record<string, React.ElementType> = {
  "banking-credit": Landmark,
  "credit-risk": ShieldCheck,
  "corporate-finance": Building2,
  wholesale: Briefcase,
  "private-bank": Users,
  markets: LineChart,
  resume: UserCircle,
  behavioural: MessageSquareHeart,
  questions: HelpCircle,
  "study-plan": CalendarCheck,
};

export default function Home() {
  const { count } = useProgress();
  const trackableModules = Object.keys(moduleIdMap);
  const totalItems = trackableModules.reduce((sum, k) => sum + moduleIdMap[k].length, 0);
  const totalDone = trackableModules.reduce((sum, k) => sum + count(moduleIdMap[k]), 0);
  const overallPct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

  return (
    <div>
      <header className="mb-8">
        <p className="text-sm font-semibold tracking-[0.2em] text-amber-600 uppercase mb-2">
          Credit Risk Interview Playbook
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-[#0a1f3d] leading-tight">
          J.P. Morgan Wholesale &amp; Private Bank
          <br />
          Credit Risk — Summer 2026
        </h1>
        <p className="mt-3 text-[#5c4b32] max-w-2xl text-lg">
          Wholesale Credit Risk (Investment Bank Credit Risk) and Private Bank Credit Risk, Summer Analyst
          — Mumbai. Built from both job descriptions and your CV, around one question: how do you transition
          from business development to credit risk?
        </p>
      </header>

      <div className="mb-10 rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-base font-medium text-[#5c4b32]">Overall review progress</p>
          <p className="text-base font-semibold text-[#0a1f3d]">
            {totalDone} / {totalItems} items reviewed
          </p>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#EFE0BC] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all"
            style={{ width: `${overallPct}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-[#8a7a5c]">
          Tick items off as you drill through each module — progress is saved locally in this browser.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {modules
          .filter((m) => m.slug)
          .map((m) => {
            const Icon = icons[m.slug] ?? Landmark;
            const ids = moduleIdMap[m.slug];
            const pct = ids ? Math.round((count(ids) / ids.length) * 100) : null;
            return (
              <Link
                key={m.slug}
                href={`/${m.slug}`}
                className="group rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 hover:border-amber-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0a1f3d]/5 text-[#0a1f3d]">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-wide text-amber-600 uppercase">
                        Part {m.number}
                      </p>
                      <h3 className="text-base font-semibold text-[#0a1f3d]">{m.short}</h3>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-slate-300 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all mt-1"
                  />
                </div>
                <p className="mt-3 text-sm text-[#6b5a3f] leading-relaxed">{m.description}</p>
                {pct !== null && (
                  <div className="mt-3 h-1.5 w-full rounded-full bg-[#EFE0BC] overflow-hidden">
                    <div className="h-full rounded-full bg-amber-500" style={{ width: `${pct}%` }} />
                  </div>
                )}
              </Link>
            );
          })}
      </div>
    </div>
  );
}
