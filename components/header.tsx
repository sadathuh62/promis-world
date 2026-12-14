'use client';
import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, X, UserRound } from "lucide-react";
import { useStore } from "./store-provider";
export function Header() {
  const { count } = useStore(); const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-line bg-black/90 backdrop-blur-xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <Link href="/" className="brand-mark"><span>PROMI&apos;S</span><small>WORLD</small></Link>
      <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[.18em] text-zinc-300 md:flex">
        <Link href="/shop" className="hover:text-lime">Shop all</Link><Link href="/shop?category=T-Shirts" className="hover:text-lime">T-Shirts</Link><Link href="/shop?category=Outerwear" className="hover:text-lime">Outerwear</Link><Link href="/#story" className="hover:text-lime">Our story</Link>
      </nav>
      <div className="flex items-center gap-4"><Link href="/shop" aria-label="Search products" className="hover:text-lime"><Search size={19}/></Link><Link href="/account" aria-label="Account" className="hidden hover:text-lime sm:block"><UserRound size={19}/></Link><Link href="/cart" className="relative hover:text-lime" aria-label="Shopping bag"><ShoppingBag size={20}/>{count > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-lime px-1 text-[10px] font-bold text-black">{count}</span>}</Link></div>
    </div>
    {open && <nav className="grid gap-4 border-t border-line px-6 py-5 text-sm uppercase tracking-widest md:hidden"><Link onClick={()=>setOpen(false)} href="/shop">Shop all</Link><Link onClick={()=>setOpen(false)} href="/shop?category=T-Shirts">T-Shirts</Link><Link onClick={()=>setOpen(false)} href="/shop?category=Outerwear">Outerwear</Link><Link onClick={()=>setOpen(false)} href="/account">My account</Link></nav>}
  </header>;
}