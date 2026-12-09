import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { scrollKe } from "../utils/scrollKe";

const links = [
  { id: "produk", label: "Product" },
  { id: "promo", label: "Steals" },
  { id: "kontak", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // 1. Pantau scroll
  useEffect(() => {
    const cekScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", cekScroll);
    cekScroll();
    return () => window.removeEventListener("scroll", cekScroll);
  }, []);

  // 2. Tandai section yang sedang terlihat
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const tutupMenu = () => setOpen(false);

  const keSection = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollKe(id), 100);
    } else {
      scrollKe(id);
    }
  };

  return (
    <header className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="nav-container">
        <a href="#home" className="logo" onClick={(e) => keSection(e, "home")}>Peak</a>

        <button
          className="hamburger"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <img src={`${import.meta.env.BASE_URL}assets/img/icons/menu.svg`} className="icon" alt="" />
        </button>

        <nav className={open ? "nav-wrap open" : "nav-wrap"} id="menu" aria-label="Main navigation">
          <ul className="menu">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={pathname === "/" && activeId === link.id ? "active" : ""}
                  onClick={(e) => keSection(e, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/produk"
                className={pathname === "/produk" ? "active" : ""}
                onClick={tutupMenu}
              >
                Shop
              </Link>
            </li>
          </ul>
          <div className="nav-actions">
            <Link to="/login" className="btn btn-outline" onClick={tutupMenu}>Login</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}