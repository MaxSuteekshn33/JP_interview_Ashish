import PageHeader from "@/components/PageHeader";
import QABlock from "@/components/QABlock";
import { behaviouralQuestions, starFramework } from "@/data/behavioural";

export const metadata = { title: "Behavioural Question Bank" };

const categories = Array.from(new Set(behaviouralQuestions.map((b) => b.category)));

export default function BehaviouralPage() {
  return (
    <div>
      <PageHeader
        number="11"
        title="Behavioural Question Bank"
        description="STAR-structured guidance for leadership, failure, ethics, conflict, pressure, teamwork, sales targets, and fit — anchored to your actual experience where relevant."
      />

      <div className="mb-8 rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <h2 className="text-base font-serif font-semibold text-[#0a1f3d] mb-3">STAR Framework Reminder</h2>
        <div className="grid sm:grid-cols-4 gap-3">
          {Object.entries(starFramework).map(([k, v]) => (
            <div key={k} className="rounded-xl bg-[#F6EAC9] border border-[#e0cd9e] p-3">
              <p className="text-sm font-bold uppercase tracking-wide text-amber-600 mb-1">{k}</p>
              <p className="text-sm text-[#5c4b32] leading-relaxed">{v}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className="text-base font-serif font-semibold text-[#0a1f3d] mb-3">{cat}</h2>
            <div className="space-y-2">
              {behaviouralQuestions
                .filter((b) => b.category === cat)
                .map((b) => (
                  <QABlock
                    key={b.id}
                    id={b.id}
                    question={b.question}
                    answer={b.guidance}
                    badge={b.anchor}
                    defaultOpen
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
