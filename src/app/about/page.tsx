export default function AboutPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">About</h1>
      <p>
        フロントエンド実務3年。React / Next.js / TypeScript を中心に、LP制作・UI実装・パフォーマンス改善を担当。
        現職の固有名詞は非公開。抽象度高めの実績のみ掲載。
      </p>
      <ul className="list-disc pl-5 text-gray-700">
        <li>大規模Webサービスのフロント実装・改修（React / Next.js）</li>
        <li>LP制作と運用、レスポンシブ・アクセシビリティ対応</li>
        <li>簡易Webアプリ開発（API 連携・フォーム処理 など）</li>
      </ul>
    </div>
  );
}
