export const CATEGORIES = [
  "전체",
  "전자기기",
  "생활가전",
  "패션/의류",
  "뷰티/건강",
  "식품",
  "스포츠/레저",
  "유아/아동",
  "기타",
] as const;

export const SORT_OPTIONS = [
  { value: "latest", label: "최신순" },
  { value: "price_asc", label: "가격 낮은순" },
  { value: "price_desc", label: "가격 높은순" },
  { value: "featured", label: "추천순" },
] as const;
