import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/product";

export default function ProductList() {
  const [kategori, setKategori] = useState("Semua");
  const [cari, setCari] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const kata = cari.trim().toLowerCase();

  const tampil = products.filter(
    (p) =>
      (kategori === "Semua" || p.category === kategori) &&
      `${p.name} ${p.category}`.toLowerCase().includes(kata)
  );

  return (
    <>
      <Navbar />
      <main>
        <section className="shop-hero" id="shop">
          <div className="container">
            <h1>Peak Shop</h1>
            <p>Laptop, PC, and accessories at prices that make sense.</p>
          </div>
        </section>

        <section className="light-section shop-section" id="katalog">
          <div className="container">
            <div className="shop-toolbar">
              <div className="search-box">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  value={cari}
                  onChange={(e) => setCari(e.target.value)}
                  placeholder="Search laptop, PC, keyboard..."
                  aria-label="Search products"
                />
                {cari && (
                  <button
                    type="button"
                    className="search-clear"
                    aria-label="Clear search"
                    onClick={() => setCari("")}
                  >
                    ×
                  </button>
                )}
              </div>
              <span className="chip-count">{tampil.length} products</span>
            </div>

            <div className="chip-row" role="tablist" aria-label="Product category">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={kategori === c}
                  className={kategori === c ? "chip active" : "chip"}
                  onClick={() => setKategori(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            {tampil.length === 0 ? (
              <p className="empty-state">
                No products match “{cari}”. Try another keyword or category.
              </p>
            ) : (
              <div className="product-grid">
                {tampil.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}