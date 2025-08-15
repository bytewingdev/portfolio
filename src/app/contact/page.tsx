export default function ContactPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="text-gray-700">
        ご依頼・ご相談はフォームからお願いします（メールは非公開）。
      </p>
      <a
        href="https://docs.google.com/forms/" // あとで自分のフォームURLに置換
        target="_blank"
        className="inline-block rounded-md bg-gray-900 px-4 py-2 text-white hover:opacity-90"
      >
        フォームを開く
      </a>
    </div>
  );
}
