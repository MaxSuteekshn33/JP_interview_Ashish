import PageHeader from "@/components/PageHeader";
import {
  resumeItems,
  firstPrinciple,
  twoMinuteWalkthrough,
  whyBDToCreditRiskModel,
  whyHireYouModel,
} from "@/data/resume";
import { Lightbulb } from "lucide-react";

export const metadata = { title: "Resume Translation Guide" };

export default function ResumePage() {
  return (
    <div>
      <PageHeader
        number="09-10"
        title="Resume Translation Guide"
        description="Every line of your CV, translated into credit-risk language — plus the interview questions each line will generate."
      />

      <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-700 mb-2">First Principle</p>
        <p className="text-lg text-amber-900 leading-relaxed">{firstPrinciple}</p>
      </div>

      <div className="space-y-6">
        {resumeItems.map((item) => (
          <section key={item.id} className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-3 flex-wrap">
              <h2 className="text-lg font-serif font-semibold text-[#0a1f3d]">{item.title}</h2>
              <span className="text-sm font-medium text-amber-600">{item.role}</span>
            </div>
            <p className="mt-1.5 text-base text-[#6b5a3f] italic leading-relaxed">&ldquo;{item.claim}&rdquo;</p>

            <div className="mt-4 flex gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4">
              <Lightbulb size={16} className="shrink-0 mt-0.5 text-amber-600" />
              <p className="text-lg text-amber-900 leading-relaxed">
                <span className="font-semibold">Translation: </span>
                {item.translation}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {item.skills.map((s, i) => (
                <span
                  key={i}
                  className="rounded-full bg-[#EFE0BC] px-2.5 py-1 text-[11px] font-semibold text-[#6b5a3f] uppercase tracking-wide"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              {item.questions.map((qa, i) => (
                <div key={i} className="rounded-xl bg-[#F6EAC9] border border-[#e0cd9e] p-4">
                  <p className="text-base font-semibold text-[#3a2e1f]">Q: {qa.q}</p>
                  <p className="mt-1.5 text-base text-[#5c4b32] leading-relaxed">{qa.guidance}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mt-10 mb-4">Model Frameworks</h2>
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
          <p className="text-base font-semibold text-[#3a2e1f] mb-1.5">&ldquo;Walk me through your resume in two minutes.&rdquo;</p>
          <p className="text-lg text-[#5c4b32] leading-relaxed italic">{twoMinuteWalkthrough}</p>
        </div>
        <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
          <p className="text-base font-semibold text-[#3a2e1f] mb-1.5">&ldquo;Why business development to credit risk?&rdquo;</p>
          <p className="text-lg text-[#5c4b32] leading-relaxed italic">{whyBDToCreditRiskModel}</p>
        </div>
        <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
          <p className="text-base font-semibold text-[#3a2e1f] mb-1.5">&ldquo;Why should we hire you over other candidates?&rdquo;</p>
          <p className="text-lg text-[#5c4b32] leading-relaxed italic">{whyHireYouModel}</p>
        </div>
      </div>
    </div>
  );
}
