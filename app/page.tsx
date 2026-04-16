import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/supabase/queries";

interface SearchParams {
  category?: string;
  q?: string;
  sort?: string;
  page?: string;
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;

  const { data, count, error } = await getProducts({
    category: params.category,
    q: params.q,
    sort: params.sort,
    page,
  });

  const products = data ?? [];
  const total = count ?? 0;

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6 flex-1 w-full">
        <Suspense>
          <ProductFilters />
        </Suspense>
        {error ? (
          <div className="text-center py-20 text-gray-400">
            <p>상품을 불러오는 중 오류가 발생했습니다.</p>
            <p className="text-sm mt-2">Supabase 설정을 확인해주세요.</p>
          </div>
        ) : (
          <ProductGrid products={products} total={total} page={page} />
        )}
      </main>
      <Footer />
    </>
  );
}
