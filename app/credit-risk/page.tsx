import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import { creditRiskTopics } from "@/data/credit-risk";

export const metadata = { title: "Credit Risk Foundations" };

export default function CreditRiskPage() {
  return (
    <div>
      <PageHeader
        number="03"
        title="Credit Risk Foundations"
        description="Lending intuition, not derivatives math: the Five Cs, borrower and industry analysis, credit appetite, ratings, default, recovery, and expected loss."
      />
      <div className="space-y-5">
        {creditRiskTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
