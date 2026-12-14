import Link from "next/link";
import type { Product } from "@/lib/types";
export function ProductCard({ product }: { product: Product }) {
  return <Link href={`/product/${product.slug}`} className="group block">
    <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-panel"><img src={product.image_url} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute left-3 top-3 bg-black/80 px-3 py-1 text-[10px] uppercase tracking-widest"> {product.featured ? "Featured" : product.category}</span>{product.stock < 1 && <span className="absolute inset-0 grid place-items-center bg-black/65 text-xs uppercase tracking-widest">Sold out</span>}</div>
    <div className="flex items-start justify-between gap-3 pt-4"><div><h3 className="text-sm font-medium text-white group-hover:text-lime">{product.name}</h3><p className="mt-1 text-xs text-zinc-500">{product.category}</p></div><div className="text-right text-sm font-semibold">৳{product.price.toLocaleString("en-BD")}{product.compare_at_price && <p className="text-xs font-normal text-zinc-600 line-through">৳{product.compare_at_price.toLocaleString("en-BD")}</p>}</div></div>
  </Link>;
}