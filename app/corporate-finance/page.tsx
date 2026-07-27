import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import { corporateFinanceTopics } from "@/data/corporate-finance";

export const metadata = { title: "Corporate Finance for Credit Analysts" };

export default function CorporateFinancePage() {
  return (
    <div>
      <PageHeader
        number="04"
        title="Corporate Finance for Credit Analysts"
        description="Finance taught from a lender's seat: financial statements, ratios, cash flow, liquidity, leverage, debt service, collateral, covenants, and the credit decision."
      />
      <div className="space-y-5">
        {corporateFinanceTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
