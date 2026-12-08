import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />

        <section className="dark-section" id="promo">
          <div className="container">
            <h2>Special deals</h2>
            <p className="section-desc">New discounts every week on selected products.</p>
          </div>
        </section>

        <section className="dark-section alt" id="kontak">
          <div className="container">
            <h2>Get in touch</h2>
            <p className="section-desc">peak@example.com</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}