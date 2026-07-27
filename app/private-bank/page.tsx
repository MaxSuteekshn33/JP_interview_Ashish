import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import { privateBankTopics } from "@/data/private-bank";

export const metadata = { title: "Private Bank Credit Risk" };

export default function PrivateBankPage() {
  return (
    <div>
      <PageHeader
        number="06"
        title="Private Bank Credit Risk"
        description="A different world from wholesale lending: HNI/UHNI clients, securities-backed and real estate lending, concentrated stock, stress testing, and cross-border complexity."
      />
      <div className="space-y-5">
        {privateBankTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
