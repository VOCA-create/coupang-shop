import { supabaseServer } from "./server";

export interface GetProductsParams {
  category?: string;
  q?: string;
  sort?: string;
  page?: number;
}

const PAGE_SIZE = 20;

export async function getProducts(params: GetProductsParams = {}) {
  const { category, q, sort = "latest", page = 1 } = params;

  let query = supabaseServer.from("products").select("*", { count: "exact" });

  if (category && category !== "전체") {
    query = query.eq("category", category);
  }

  if (q) {
    query = query.ilike("name", `%${q}%`);
  }

  switch (sort) {
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    case "featured":
      query = query
        .order("is_featured", { ascending: false })
        .order("sort_order", { ascending: true });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  const from = (page - 1) * PAGE_SIZE;
  query = query.range(from, from + PAGE_SIZE - 1);

  return query;
}

export async function getProductById(id: string) {
  return supabaseServer.from("products").select("*").eq("id", id).single();
}
