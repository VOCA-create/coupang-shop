import Image from "next/image";
import { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const discountRate =
    product.original_price && product.original_price > product.price
      ? Math.round((1 - product.price / product.original_price) * 100)
      : null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative aspect-square bg-gray-100">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-contain p-2"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-4xl">
            📦
          </div>
        )}
        {product.is_featured && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            추천
          </span>
        )}
        {discountRate !== null && (
          <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            {discountRate}%↓
          </span>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <span className="text-xs text-gray-400 mb-1">{product.category}</span>
        <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 flex-1">
          {product.name}
        </p>

        <div className="mb-3">
          {product.original_price && (
            <p className="text-xs text-gray-400 line-through">
              {product.original_price.toLocaleString()}원
            </p>
          )}
          <p className="text-lg font-bold text-red-600">
            {product.price.toLocaleString()}원
          </p>
        </div>

        <a
          href={product.affiliate_link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
        >
          쿠팡에서 보기
        </a>
      </div>
    </div>
  );
}
