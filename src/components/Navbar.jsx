import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FiMenu, FiX, FiCode } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const NAV = [
  { label: "About",     to: "about" },
  { label: "Skills",    to: "skills" },
  { label: "Projects",  to: "projects" },
  { label: "Education", to: "education" },
  { label: "Contact",   to: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navBg = scrolled
    ? "rgba(10,10,15,0.92)"
    : "transparent";
  const navBorder = scrolled
    ? "1px solid rgba(0,217,255,0.08)"
    : "1px solid transparent";

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: navBg,
        borderBottom: navBorder,
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        transition: "all 0.3s",
      }}
    >
      {/* Desktop row */}
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        padding: "14px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link to="hero" smooth duration={500}
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", textDecoration: "none" }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: "linear-gradient(135deg,#00d9ff,#7c3aed)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <FiCode color="#fff" size={16} />
          </div>
          <span className="font-code" style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14 }}>
            <span style={{ color: "#00d9ff" }}>&lt;</span>KhanhTrinh<span style={{ color: "#00d9ff" }}>/&gt;</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="hidden md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} smooth duration={500} offset={-70}
              style={{
                color: "#94a3b8", fontSize: 14, fontWeight: 500,
                cursor: "pointer", textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.target.style.color = "#00d9ff")}
              onMouseLeave={e => (e.target.style.color = "#94a3b8")}
            >
              {n.label}
            </Link>
          ))}
          <a href="mailto:khantrinh293@gmail.com" className="btn-outline"
            style={{ padding: "8px 20px", fontSize: 13 }}>
            Hire Me
          </a>
        </div>

        {/* Burger */}
        <button className="md:hidden" onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer" }}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: "rgba(15,23,42,0.97)",
              borderTop: "1px solid rgba(0,217,255,0.08)",
            }}
          >
            <div style={{ padding: "12px 28px", display: "flex", flexDirection: "column", gap: 4 }}>
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} smooth duration={500} offset={-70}
                  onClick={() => setOpen(false)}
                  style={{
                    color: "#cbd5e1", fontSize: 15, padding: "10px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    cursor: "pointer", textDecoration: "none",
                  }}>
                  {n.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
