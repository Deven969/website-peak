const base = import.meta.env.BASE_URL;

const features = [
  { icon: "search", size: "card-small", title: "Quick find.", text: "Find what you want in seconds." },
  { icon: "cart", size: "card-large", title: "Smart cart.", text: "Manage everything you buy on a single page." },
];

export default function Products() {
  return (
    <section className="light-section" id="produk">
      <div className="container">
        <h2>Shopping is much easier.</h2>
        <p className="section-desc">
          Designed around you. Enjoy a smoother, safer, and faster way to shop with Peak.
        </p>

        <div className="showcase">
          <div className="showcase-text">
            <span className="showcase-tag">Featured</span>
            <h3>Power up your setup.</h3>
            <p>Laptop, PC, and accessories at prices that make sense.</p>
          </div>
          <div className="showcase-visual">
            <img src={`${base}assets/img/products/laptop-removebg-preview.png`} alt="Featured computer" />
          </div>
        </div>

        <div className="card-grid">
          {features.map((f) => (
            <article key={f.icon} className={`card ${f.size}`}>
              <div className="card-visual">
                <img src={`${base}assets/img/icons/${f.icon}.svg`} className="icon" alt="" />
              </div>
              <p><strong>{f.title}</strong> {f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}