import { works } from "@app/data/works";
import { WorkCard } from "@app/components/WorkCard";

export default function WorksPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">制作実績</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {works.map((w) => (
          <WorkCard key={w.slug} work={w} />
        ))}
      </div>
    </div>
  );
}
