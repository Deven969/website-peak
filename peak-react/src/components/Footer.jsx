const base = import.meta.env.BASE_URL;

const socials = ["Instagram", "Tiktok", "GitHub"];

const columns = [
  { title: "Product", links: [["Browse", "#produk"], ["Steals", "#promo"], ["New arrivals", "#"]] },
  { title: "Company", links: [["About us", "#"], ["Careers", "#"], ["Blog", "#"]] },
  { title: "Support", links: [["Contact", "#kontak"], ["Help center", "#"], ["Shipping & returns", "#"]] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="logo">Peak</a>
            <p>Great finds at great prices. Fast, safe, and stress-free shopping for everyone.</p>
            <div className="socials">
              {socials.map((name) => (
                <a key={name} href="#" aria-label={name}>
                  <img src={`${base}assets/img/icons/${name.toLowerCase()}.svg`} className="icon" alt="" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <h3>{col.title}</h3>
              <ul className="footer-links">
                {col.links.map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Peak. All rights reserved.</p>
          <ul className="footer-legal">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}