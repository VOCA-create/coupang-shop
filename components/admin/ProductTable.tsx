import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import DeleteConfirm from "./DeleteConfirm";

interface Props {
  products: Product[];
}

export default function ProductTable({ products }: Props) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-3xl mb-3">📦</p>
        <p>등록된 상품이 없습니다.</p>
        <Link
          href="/admin/products/new"
          className="mt-4 inline-block text-sm bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
        >
          첫 상품 등록하기
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-50 text-gray-500 text-left">
            <th className="px-4 py-3 font-medium">이미지</th>
            <th className="px-4 py-3 font-medium">상품명</th>
            <th className="px-4 py-3 font-medium">카테고리</th>
            <th className="px-4 py-3 font-medium">가격</th>
            <th className="px-4 py-3 font-medium">추천</th>
            <th className="px-4 py-3 font-medium">등록일</th>
            <th className="px-4 py-3 font-medium">관리</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <div className="w-12 h-12 relative rounded bg-gray-100 overflow-hidden">
                  {p.image_url ? (
                    <Image
                      src={p.image_url}
                      alt={p.name}
                      fill
                      className="object-contain"
                      sizes="48px"
                    />
                  ) : (
                    <span className="flex items-center justify-center h-full text-gray-300 text-lg">
                      📦
                    </span>
                  )}
                </div>
              </td>
              <td className="px-4 py-3">
                <p className="font-medium text-gray-800 line-clamp-2 max-w-xs">
                  {p.name}
                </p>
              </td>
              <td className="px-4 py-3 text-gray-500">{p.category}</td>
              <td className="px-4 py-3 font-medium text-red-600">
                {p.price.toLocaleString()}원
              </td>
              <td className="px-4 py-3 text-center">
                {p.is_featured ? (
                  <span className="text-red-500 font-bold">★</span>
                ) : (
                  <span className="text-gray-300">☆</span>
                )}
              </td>
              <td className="px-4 py-3 text-gray-400">
                {new Date(p.created_at).toLocaleDateString("ko-KR")}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="text-xs text-blue-500 hover:text-blue-700 font-medium"
                  >
                    수정
                  </Link>
                  <DeleteConfirm productId={p.id} productName={p.name} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
