export type Work = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  demo?: string;
  repo?: string;
  image?: string; // 詳細用
  thumb?: string; // カード用
};

export const works: Work[] = [
  {
    slug: "lp-a",
    title: "LP作品A",
    summary: "デザイン支給・コーディング、レスポンシブ対応。パフォーマンス最適化。",
    stack: ["Next.js", "Tailwind CSS"],
    demo: "https://example-a.vercel.app",
    repo: "https://github.com/your/repo-a",
    thumb: "/thumbs/lp-a.jpg",
    image: "/images/lp-a-hero.jpg",
  },
  {
    slug: "lp-b",
    title: "LP作品B",
    summary: "Tailwindベースのカスタムデザイン。フォーム埋め込み。",
    stack: ["React", "Tailwind CSS"],
    demo: "https://example-b.vercel.app",
    repo: "https://github.com/your/repo-b",
    thumb: "/thumbs/lp-b.jpg",
    image: "/images/lp-b-hero.jpg",
  },
  {
    slug: "mini-app",
    title: "簡易Webアプリ",
    summary: "API連携の小規模アプリ。UI/UXの改善を重視。",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    demo: "https://example-mini-app.vercel.app",
    repo: "https://github.com/your/repo-mini-app",
    thumb: "/thumbs/app.jpg",
    image: "/images/app-hero.jpg",
  },
];
