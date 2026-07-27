import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import { bankingCreditTopics } from "@/data/banking-credit";

export const metadata = { title: "Understanding Banking & Credit" };

export default function BankingCreditPage() {
  return (
    <div>
      <PageHeader
        number="01-02"
        title="Understanding Banking & Credit"
        description="The financial system, the banking system, and the fundamentals of credit — why borrowers borrow, why banks lend, and how the credit lifecycle works."
      />
      <div className="space-y-5">
        {bankingCreditTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
