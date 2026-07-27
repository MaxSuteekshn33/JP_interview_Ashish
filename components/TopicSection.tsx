"use client";

import { Topic } from "@/data/types";
import { Lightbulb } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { Check } from "lucide-react";

function FormattedText({ text }: { text: string }) {
  const blocks = text.split("\n\n");
  return (
    <div className="space-y-3">
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("•") || l.trim() === "");
        if (isList) {
          return (
            <ul key={i} className="space-y-2">
              {lines
                .filter((l) => l.trim())
                .map((l, j) => {
                  const clean = l.replace(/^•\s*/, "");
                  const [bold, ...rest] = clean.split(" — ");
                  return (
                    <li key={j} className="text-lg text-[#4a3b25] leading-relaxed pl-4 relative">
                      <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-amber-500" />
                      <span className="font-semibold text-[#3a2e1f]">{bold}</span>
                      {rest.length > 0 && <span> — {rest.join(" — ")}</span>}
                    </li>
                  );
                })}
            </ul>
          );
        }
        return (
          <p key={i} className="text-lg text-[#4a3b25] leading-relaxed">
            {block}
          </p>
        );
      })}
    </div>
  );
}

export default function TopicSection({ topic }: { topic: Topic }) {
  const { isDone, toggle } = useProgress();
  const done = isDone(topic.id);

  return (
    <section
      id={topic.id}
      className={`scroll-mt-20 rounded-2xl border p-5 sm:p-6 ${
        done ? "border-emerald-300 bg-emerald-50/30" : "border-[#e0cd9e] bg-[#FBF3DE]"
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-mono text-amber-600 font-semibold">{topic.number}</span>
          <h2 className="text-lg font-serif font-semibold text-[#0a1f3d]">{topic.title}</h2>
        </div>
        <button
          onClick={() => toggle(topic.id)}
          className={`shrink-0 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            done
              ? "bg-emerald-500 border-emerald-500 text-white"
              : "border-[#d6c393] text-[#6b5a3f] hover:border-emerald-400"
          }`}
        >
          <Check size={11} strokeWidth={3} />
          {done ? "Reviewed" : "Mark reviewed"}
        </button>
      </div>

      <FormattedText text={topic.concept} />

      {topic.bridge && (
        <div className="mt-4 flex gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4">
          <Lightbulb size={16} className="shrink-0 mt-0.5 text-amber-600" />
          <p className="text-lg text-amber-900 leading-relaxed">
            <span className="font-semibold">Bridge to your background: </span>
            {topic.bridge}
          </p>
        </div>
      )}

      {(topic.interviewQuestions || topic.advancedQuestions) && (
        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          {topic.interviewQuestions && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7a5c] mb-1.5">
                Expected questions
              </p>
              <ul className="space-y-1">
                {topic.interviewQuestions.map((q, i) => (
                  <li key={i} className="text-lg text-[#4a3b25] leading-snug">
                    · {q}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {topic.advancedQuestions && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7a5c] mb-1.5">
                Advanced follow-ups
              </p>
              <ul className="space-y-1">
                {topic.advancedQuestions.map((q, i) => (
                  <li key={i} className="text-lg text-[#4a3b25] leading-snug">
                    · {q}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {topic.sampleAnswer && (
        <div className="mt-4 rounded-xl bg-[#F6EAC9] border border-[#e0cd9e] p-4">
          <p className="text-base font-semibold text-[#5c4b32] mb-1">Q: {topic.sampleAnswer.q}</p>
          <p className="text-lg text-[#4a3b25] leading-relaxed italic">&ldquo;{topic.sampleAnswer.a}&rdquo;</p>
        </div>
      )}
    </section>
  );
}
