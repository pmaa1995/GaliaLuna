"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, User, X, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import type { CollectionCategory } from "../../lib/storefront";
import { calculateCartCount, useCartStore } from "../../store/cartStore";
import useModalAccessibility from "./useModalAccessibility";

export default function StoreHeader({ categories }: { categories: CollectionCategory[] }) {
  const pathname = usePathname();
  const count = useCartStore((state) => calculateCartCount(state.items));
  const openCart = useCartStore((state) => state.openCart);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const searchOpen = searchPath !== null && searchPath === pathname;
  const searchRef = useRef<HTMLDivElement>(null);
  if (searchPath !== null && searchPath !== pathname) setSearchPath(null);
  useModalAccessibility(searchRef, searchOpen, () => setSearchPath(null));
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <div className="shop-announcement">Piezas con carácter. Atención personal.</div>
      <header className="shop-header">
        <div className="shop-header-main">
          <button className="shop-icon-button shop-search-trigger" aria-label="Buscar piezas" aria-haspopup="dialog" onClick={() => setSearchPath(pathname)}>
            <Search size={19} aria-hidden="true" /><span>Buscar</span>
          </button>
          <Link href="/" className="shop-wordmark" aria-label="Galia Luna, inicio">Galia Luna<span>Hand made Jewelry</span></Link>
          <div className="shop-header-actions">
            <Link href="/mi-cuenta" className="shop-icon-button shop-account" aria-label="Mi cuenta"><User size={19} aria-hidden="true" /><span>Mi cuenta</span></Link>
            <button className="shop-icon-button shop-bag" onClick={openCart} aria-label={`Abrir pedido (${count} piezas)`} aria-haspopup="dialog"><ShoppingBag size={19} aria-hidden="true" /><span className="shop-count">{count}</span></button>
          </div>
        </div>
        <nav aria-label="Colecciones" className="shop-category-nav">
          <Link href="/coleccion" aria-current={pathname === "/coleccion" ? "page" : undefined}>Ver todo</Link>
          {categories.map(({ slug, label }) => <Link key={slug} href={`/coleccion/${slug}`} aria-current={pathname === `/coleccion/${slug}` ? "page" : undefined}>{label}</Link>)}
        </nav>
      </header>
      {searchOpen && <div className="shop-search-overlay" onClick={(event) => { if (event.target === event.currentTarget) setSearchPath(null); }}>
        <div ref={searchRef} role="dialog" aria-modal="true" aria-labelledby="shop-search-title" tabIndex={-1} className="shop-search-dialog">
          <div className="shop-dialog-heading"><h2 id="shop-search-title">Encuentra tu próxima pieza</h2><button className="shop-icon-button" onClick={() => setSearchPath(null)} aria-label="Cerrar búsqueda"><X size={22} /></button></div>
          <form action="/coleccion" className="shop-search-form">
            <label className="sr-only" htmlFor="global-search">Buscar piezas</label>
            <input id="global-search" type="search" name="q" maxLength={120} placeholder="Prueba con anillos, caracol…" data-modal-initial-focus autoComplete="off" />
            <button type="submit" aria-label="Buscar en la colección"><ArrowRight size={24} /></button>
          </form>
          <p className="shop-eyebrow">Explora por categoría</p>
          <div className="shop-search-categories">{categories.map(({ slug, label }) => <Link key={slug} href={`/coleccion/${slug}`} onClick={() => setSearchPath(null)}>{label}<ArrowRight size={16} /></Link>)}</div>
        </div>
      </div>}
    </>
  );
}
