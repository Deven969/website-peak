import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/product";

export default function ProductList() {
  const [kategori, setKategori] = useState("Semua");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tampil =
    kategori === "Semua" ? products : products.filter((p) => p.category === kategori);

  return (
    <>
      <Navbar />
      <main>
        <section className="shop-hero" id="shop">
          <div className="container">
            <h1>Shop Peak.</h1>
            <p>Laptop, PC, and accessories at prices that make sense.</p>
          </div>
        </section>

        <section className="light-section shop-section" id="katalog">
          <div className="container">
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
              <span className="chip-count">{tampil.length} products</span>
            </div>

            <div className="product-grid">
              {tampil.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}