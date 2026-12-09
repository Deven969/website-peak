const base = import.meta.env.BASE_URL;

const steps = [
  {
    icon: "search",
    title: "Find it fast.",
    text: "Search by name or category and get what you want in seconds.",
  },
  {
    icon: "cart",
    title: "Add it to your cart.",
    text: "Manage everything you buy on a single page, from quantity to total price.",
  },
  {
    icon: "check",
    title: "Check out safely.",
    text: "Pay in a few taps and track your order until it arrives.",
  },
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
            <img src={`#`} alt="" />
          </div>
        </div>

        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.icon} className="step">
              <span className="step-dot">{i + 1}</span>

              <div className="step-body">
                <span className="step-label">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>

                <div className="step-card">
                  {s.image ? (
                    <img src={`${base}${s.image}`} className="step-photo" alt={s.title} />
                  ) : (
                    <img src={`${base}assets/img/icons/${s.icon}.svg`} className="icon" alt="" />
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}