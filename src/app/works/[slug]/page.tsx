import Image from "next/image";
import Link from "next/link";
import { works } from "@app/data/works";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return works.map((w) => ({
    slug: w.slug,
  }));
}

export default async function WorkDetail({ params }: PageProps) {
  const resolvedParams = await params;
  const work = works.find((w) => w.slug === resolvedParams.slug);
  if (!work) return notFound();

  return (
    <article className="space-y-6">
      <h1 className="text-3xl font-bold">{work.title}</h1>
      <p className="text-gray-600">{work.summary}</p>

      {work.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border bg-white">
          <Image src={work.image} alt={work.title} fill className="object-cover" />
        </div>
      )}

      <div>
        <h2 className="mb-2 text-xl font-semibold">技術スタック</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700">
          {work.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>

      <div className="flex gap-3">
        {work.demo && (
          <a
            href={work.demo}
            target="_blank"
            className="rounded-md bg-gray-900 px-4 py-2 text-white hover:opacity-90"
          >
            デモを見る
          </a>
        )}
        {work.repo && (
          <a
            href={work.repo}
            target="_blank"
            className="rounded-md border px-4 py-2 hover:bg-gray-100"
          >
            ソースコード
          </a>
        )}
      </div>

      <Link href="/works" className="inline-block text-sm text-gray-600 hover:underline">
        ← 一覧に戻る
      </Link>
    </article>
  );
}
