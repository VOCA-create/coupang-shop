import { supabaseAdmin } from "@/lib/supabase/server";
import ProductForm from "@/components/admin/ProductForm";
import { notFound } from "next/navigation";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data: product, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">상품 수정</h1>
      <ProductForm mode="edit" product={product} />
    </div>
  );
}
