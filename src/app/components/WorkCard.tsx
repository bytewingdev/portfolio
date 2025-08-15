import Link from "next/link";
import Image from "next/image";
import { type Work } from "@app/data/works";

export function WorkCard({ work }: { work: Work }) {
  return (
    <Link
      href={`/works/${work.slug}`}
      className="group overflow-hidden rounded-lg border bg-white transition hover:shadow-sm"
    >
      <div className="relative aspect-[16/9] w-full bg-gray-100">
        {work.thumb ? (
          <Image src={work.thumb} alt={work.title} fill className="object-cover transition group-hover:scale-[1.02]" />
        ) : null}
      </div>
      <div className="space-y-1 p-4">
        <h3 className="font-semibold">{work.title}</h3>
        <p className="line-clamp-2 text-sm text-gray-600">{work.summary}</p>
      </div>
    </Link>
  );
}
