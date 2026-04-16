import { supabaseAdmin } from "@/lib/supabase/server";
import ProductTable from "@/components/admin/ProductTable";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const { data: products, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">상품 관리</h1>
          <p className="text-sm text-gray-500 mt-1">
            총 {products?.length ?? 0}개 상품
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-lg transition-colors"
        >
          + 상품 등록
        </Link>
      </div>

      {error ? (
        <div className="bg-red-50 text-red-600 rounded-xl p-4 text-sm">
          데이터를 불러오는 중 오류가 발생했습니다: {error.message}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <ProductTable products={products ?? []} />
        </div>
      )}
    </div>
  );
}
