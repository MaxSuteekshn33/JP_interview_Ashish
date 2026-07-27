"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useProgress } from "@/lib/progress";

export default function QABlock({
  id,
  question,
  answer,
  badge,
  defaultOpen = false,
}: {
  id: string;
  question: string;
  answer?: string;
  badge?: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const { isDone, toggle } = useProgress();
  const done = isDone(id);

  return (
    <div
      className={`rounded-xl border transition-colors ${
        done ? "border-emerald-300 bg-emerald-50/40" : "border-[#e0cd9e] bg-[#FBF3DE]"
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        <button
          onClick={() => toggle(id)}
          aria-label="Mark reviewed"
          className={`mt-0.5 shrink-0 flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
            done ? "bg-emerald-500 border-emerald-500 text-white" : "border-[#d6c393] text-transparent hover:border-emerald-400"
          }`}
        >
          <Check size={12} strokeWidth={3} />
        </button>

        <button
          onClick={() => answer && setOpen((o) => !o)}
          className="flex-1 text-left flex items-start justify-between gap-3"
        >
          <span className="text-lg font-medium text-[#3a2e1f] leading-snug">
            {question}
            {badge && (
              <span className="ml-2 inline-block align-middle rounded-full bg-[#EFE0BC] px-2 py-0.5 text-[10px] font-semibold text-[#6b5a3f] uppercase tracking-wide">
                {badge}
              </span>
            )}
          </span>
          {answer && (
            <ChevronDown
              size={16}
              className={`mt-0.5 shrink-0 text-[#8a7a5c] transition-transform ${open ? "rotate-180" : ""}`}
            />
          )}
        </button>
      </div>
      {answer && open && (
        <div className="px-4 pb-4 pl-12 -mt-1">
          <p className="text-lg text-[#4a3b25] leading-relaxed border-l-2 border-amber-300 pl-4 whitespace-pre-line">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
