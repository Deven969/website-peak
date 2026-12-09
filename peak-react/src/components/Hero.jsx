import { scrollKe } from "../utils/scrollKe";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-content">
        <h1 className="shine-text is-shiny">
          Everything you need<br />at one place. Peak.
        </h1>
        <p>Skip the endless scrolling. Peak helps you uncover great finds at great prices, fast and stress-free.</p>
        <a
          href="#produk"
          className="btn btn-primary"
          onClick={(e) => { e.preventDefault(); scrollKe("produk"); }}
        >
          Peek Product
        </a>
      </div>
    </section>
  );
}