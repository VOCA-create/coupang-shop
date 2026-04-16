import Link from "next/link";
import { SignOutButton } from "./SignOutButton";
import { auth } from "@/lib/auth/config";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // 로그인 페이지는 헤더 없이 렌더링
  if (!session) return <>{children}</>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm text-gray-400 hover:text-white">
            ← 사이트로 이동
          </Link>
          <Link
            href="/admin/dashboard"
            className="font-semibold hover:text-red-400"
          >
            관리자 대시보드
          </Link>
          <Link
            href="/admin/products/new"
            className="text-sm bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg transition-colors"
          >
            + 상품 등록
          </Link>
        </div>
        <SignOutButton />
      </header>
      <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
