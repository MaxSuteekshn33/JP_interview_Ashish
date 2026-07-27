import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import { marketsTopics } from "@/data/markets";

export const metadata = { title: "Financial Markets & Excel for Credit" };

export default function MarketsPage() {
  return (
    <div>
      <PageHeader
        number="07-08"
        title="Financial Markets & Excel for Credit Analysts"
        description="Just enough markets to hold your own in a credit conversation — bonds, rates, RBI/Fed, the yield curve — plus the Excel toolkit credit analysts actually use daily."
      />
      <div className="space-y-5">
        {marketsTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
