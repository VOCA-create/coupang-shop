import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-red-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight hover:opacity-90">
          쿠팡 추천 상품
        </Link>
        <nav className="text-sm text-red-100">
          <span>쿠팡 파트너스 최저가 추천</span>
        </nav>
      </div>
    </header>
  );
}
