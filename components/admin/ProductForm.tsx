"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Product, ProductInput } from "@/types/product";
import { CATEGORIES } from "@/lib/utils/constants";

interface Props {
  mode: "create" | "edit";
  product?: Product;
}

const emptyForm: ProductInput = {
  name: "",
  description: "",
  price: 0,
  original_price: null,
  image_url: "",
  affiliate_link: "",
  category: "기타",
  is_featured: false,
  sort_order: 0,
};

export default function ProductForm({ mode, product }: Props) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ProductInput>(
    product
      ? {
          name: product.name,
          description: product.description ?? "",
          price: product.price,
          original_price: product.original_price,
          image_url: product.image_url ?? "",
          affiliate_link: product.affiliate_link,
          category: product.category,
          is_featured: product.is_featured,
          sort_order: product.sort_order,
        }
      : emptyForm
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(product?.image_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else if (type === "number") {
      setForm((prev) => ({ ...prev, [name]: value === "" ? null : Number(value) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function handleRemoveImage() {
    setImageFile(null);
    setImagePreview("");
    setForm((prev) => ({ ...prev, image_url: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function uploadImage(file: File): Promise<string> {
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (!res.ok) throw new Error(data.error || "이미지 업로드 실패");
    return data.url;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let imageUrl = form.image_url || null;

      // 새 파일이 선택된 경우 먼저 업로드
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const payload = {
        ...form,
        image_url: imageUrl,
        description: form.description || null,
        original_price: form.original_price || null,
      };

      const url = mode === "create" ? "/api/products" : `/api/products/${product!.id}`;
      const method = mode === "create" ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "오류가 발생했습니다.");
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400";

  const isSubmitting = loading || uploading;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-5 max-w-2xl">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          상품명 <span className="text-red-500">*</span>
        </label>
        <input name="name" value={form.name} onChange={handleChange} required maxLength={200} className={inputClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">상품 설명</label>
        <textarea name="description" value={form.description ?? ""} onChange={handleChange} rows={3} className={inputClass} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            판매가 (원) <span className="text-red-500">*</span>
          </label>
          <input name="price" type="number" value={form.price} onChange={handleChange} required min={0} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">정가 (원, 할인율 표시용)</label>
          <input name="original_price" type="number" value={form.original_price ?? ""} onChange={handleChange} min={0} className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          쿠팡 파트너스 링크 <span className="text-red-500">*</span>
        </label>
        <input name="affiliate_link" type="url" value={form.affiliate_link} onChange={handleChange} required placeholder="https://link.coupang.com/..." className={inputClass} />
      </div>

      {/* 이미지 업로드 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">상품 이미지</label>

        {imagePreview ? (
          <div className="relative w-40 h-40 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 mb-2">
            <Image src={imagePreview} alt="미리보기" fill className="object-contain p-1" unoptimized={imagePreview.startsWith("blob:")} />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
            >
              ✕
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-red-400 hover:bg-red-50 transition-colors mb-2"
          >
            <span className="text-3xl text-gray-300">📷</span>
            <span className="text-xs text-gray-400 mt-1">클릭하여 업로드</span>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="text-sm text-red-500 hover:text-red-700 font-medium"
        >
          {imagePreview ? "이미지 변경" : "파일 선택"}
        </button>
        <p className="text-xs text-gray-400 mt-1">jpg, png, webp, gif / 최대 10MB</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            카테고리 <span className="text-red-500">*</span>
          </label>
          <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
            {CATEGORIES.filter((c) => c !== "전체").map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">정렬 순서</label>
          <input name="sort_order" type="number" value={form.sort_order} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input id="is_featured" name="is_featured" type="checkbox" checked={form.is_featured} onChange={handleChange} className="w-4 h-4 accent-red-500" />
        <label htmlFor="is_featured" className="text-sm font-medium text-gray-700">추천 상품으로 표시</label>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
        >
          {uploading ? "이미지 업로드 중..." : loading ? "저장 중..." : mode === "create" ? "등록하기" : "수정하기"}
        </button>
        <button type="button" onClick={() => router.back()} className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-6 py-2 rounded-lg transition-colors">
          취소
        </button>
      </div>
    </form>
  );
}
