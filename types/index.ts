export type Condition = "new" | "stock" | "used";

export type PartKind =
  | "screen"
  | "battery"
  | "camera"
  | "board"
  | "cover"
  | "speaker"
  | "flex"
  | "tool";

export type Category = {
  slug: string;
  name: string;
  description: string;
  kind: PartKind;
  subcategories: Array<{ slug: string; name: string }>;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  category: string;
  subcategory: string;
  brand: string;
  models: string[];
  condition: Condition;
  price: number;
  compareAt?: number;
  stock: number;
  rating: number;
  sold: number;
  addedAt: string;
  kind: PartKind;
  summary: string;
  description: string[];
  specs: Array<{ label: string; value: string }>;
};

export type Review = {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  /** Mock content that the UI must label as sample data. */
  isSample: boolean;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  /** Gregorian ISO date for search engines. */
  publishedIso: string;
  readingMinutes: number;
  kind: PartKind;
  featured?: boolean;
  body: Array<{ heading?: string; paragraphs: string[] }>;
};

export type CartLine = { productId: string; quantity: number };

export type Customer = {
  buyerName: string;
  recipientName: string;
  mobile: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  note: string;
};

export type Order = {
  id: string;
  createdAt: string;
  customer: Customer;
  items: Array<{ productId: string; title: string; unitPrice: number; quantity: number }>;
  subtotal: number;
  shipping: number;
  total: number;
  status: "awaiting-payment" | "paid" | "failed";
};
