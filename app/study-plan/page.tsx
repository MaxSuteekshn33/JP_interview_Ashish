import PageHeader from "@/components/PageHeader";
import { studyPlan, glossary } from "@/data/studyPlan";
import { CalendarDays } from "lucide-react";

export const metadata = { title: "Study Plan" };

export default function StudyPlanPage() {
  return (
    <div>
      <PageHeader
        number="13"
        title="Study Plan"
        description="The Final Flow, sequenced day by day: Banking Fundamentals through the Mock Assessment Centre."
      />

      <div className="space-y-4">
        {studyPlan.map((d, i) => (
          <div key={i} className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6 flex gap-4">
            <div className="shrink-0 flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0a1f3d] text-amber-400">
                <CalendarDays size={17} />
              </div>
              {i < studyPlan.length - 1 && <div className="w-px flex-1 bg-[#E6D3A3] mt-2" />}
            </div>
            <div className="pb-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">{d.day}</p>
              <h2 className="text-base font-serif font-semibold text-[#0a1f3d] mt-0.5">{d.focus}</h2>
              <ul className="mt-2 space-y-1">
                {d.tasks.map((t, j) => (
                  <li key={j} className="text-base text-[#5c4b32] leading-relaxed">· {t}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mt-10 mb-4">Quick-Reference Glossary</h2>
      <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
          {glossary.map((g, i) => (
            <div key={i} className="flex gap-2">
              <dt className="text-base font-semibold text-[#0a1f3d] shrink-0">{g.term}:</dt>
              <dd className="text-base text-[#5c4b32]">{g.definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
