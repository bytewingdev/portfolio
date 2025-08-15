import Link from "next/link";
import { works } from "@app/data/works";
import { WorkCard } from "@app/components/WorkCard";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="space-y-3">
        <h1 className="text-4xl font-bold">Webフロントエンド / 匿名活動</h1>
        <p className="text-lg text-gray-600">
          React / Next.js / Tailwind CSS。LP制作・UI実装・簡易アプリ開発に対応します。
        </p>
        <div className="flex gap-3">
          <Link href="/contact" className="rounded-md bg-gray-900 px-4 py-2 text-white hover:opacity-90">
            お問い合わせ
          </Link>
          <Link href="/works" className="rounded-md border px-4 py-2 hover:bg-gray-100">
            制作実績を見る
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">最新の制作</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {works.slice(0, 2).map((w) => (
            <WorkCard key={w.slug} work={w} />
          ))}
        </div>
      </section>
    </div>
  );
}
