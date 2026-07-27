import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import { wholesaleTopics } from "@/data/wholesale";

export const metadata = { title: "Wholesale Credit Risk" };

export default function WholesalePage() {
  return (
    <div>
      <PageHeader
        number="05"
        title="Wholesale Credit Risk — Investment Bank Credit Risk"
        description="Maps directly to the JD: industry and company analysis through to the credit memo, due diligence, structuring, approval, monitoring, portfolio review, watchlist, and exit."
      />
      <div className="space-y-5">
        {wholesaleTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
