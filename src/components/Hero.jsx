import { useCallback } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { FiGithub, FiMail, FiMapPin, FiPhone, FiArrowRight } from "react-icons/fi";
import { Link } from "react-scroll";
import { personalInfo } from "../data/portfolio";

export default function Hero() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <section id="hero" style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
      background: "radial-gradient(ellipse at 50% 0%, rgba(0,217,255,0.07) 0%, #0a0a0f 65%)",
    }}>
      {/* Particles */}
      <Particles id="tsparticles" init={particlesInit} options={{
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          number: { value: 55, density: { enable: true, area: 900 } },
          color: { value: ["#00d9ff", "#7c3aed", "#f472b6"] },
          shape: { type: "circle" },
          opacity: { value: 0.3, random: true },
          size: { value: { min: 1, max: 2.5 } },
          move: { enable: true, speed: 0.5, random: true, outModes: { default: "bounce" } },
          links: { enable: true, distance: 130, color: "#00d9ff", opacity: 0.07, width: 1 },
        },
        detectRetina: true,
      }} />

      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(0,217,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 10,
        maxWidth: 860, margin: "0 auto", padding: "0 28px",
        textAlign: "center",
      }}>
        {/* Open badge */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(0,217,255,0.08)", border: "1px solid rgba(0,217,255,0.2)",
            borderRadius: 9999, padding: "6px 16px", marginBottom: 28,
          }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%", background: "#00d9ff",
            boxShadow: "0 0 6px #00d9ff",
            animation: "pulse 2s infinite",
          }} />
          <span style={{ color: "#00d9ff", fontSize: 13, fontWeight: 500 }}>
            Open to Internship Opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }}
          style={{ fontSize: "clamp(2.4rem, 6vw, 4.2rem)", fontWeight: 900, color: "#fff", marginBottom: 12, lineHeight: 1.15 }}>
          Hi, I am{" "}
          <span className="gradient-text">Khanh Trinh</span>{" "}👋
        </motion.h1>

        {/* Typing */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
          style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", marginBottom: 22, minHeight: 36, fontWeight: 500 }}>
          <span style={{ color: "#64748b" }}>{"{ "}</span>
          <TypeAnimation
            sequence={personalInfo.titles.flatMap((t) => [t, 2000])}
            wrapper="span" speed={50} repeat={Infinity}
            style={{ color: "#00d9ff", fontFamily: '"Fira Code", monospace' }}
          />
          <span style={{ color: "#64748b" }}>{" }"}</span>
        </motion.div>

        {/* Summary */}
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
          style={{
            color: "#94a3b8", maxWidth: 640, margin: "0 auto 28px",
            lineHeight: 1.75, fontSize: "0.97rem",
          }}>
          {personalInfo.summary}
        </motion.p>

        {/* Contact pills */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}
          style={{
            display: "flex", flexWrap: "wrap", justifyContent: "center",
            gap: 16, marginBottom: 32, fontSize: 13, color: "#64748b",
          }}>
          <a href={`mailto:${personalInfo.email}`}
            style={{ display: "flex", alignItems: "center", gap: 6, color: "#94a3b8", textDecoration: "none" }}
            onMouseEnter={e => e.currentTarget.style.color = "#00d9ff"}
            onMouseLeave={e => e.currentTarget.style.color = "#94a3b8"}>
            <FiMail size={14} color="#00d9ff" /> {personalInfo.email}
          </a>
          <span style={{ color: "#334155" }}>|</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#94a3b8" }}>
            <FiPhone size={14} color="#a78bfa" /> {personalInfo.phone}
          </span>
          <span style={{ color: "#334155" }}>|</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#94a3b8" }}>
            <FiMapPin size={14} color="#f472b6" /> {personalInfo.location}
          </span>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, marginBottom: 52 }}>
          <Link to="projects" smooth duration={600} offset={-70}>
            <button className="btn-primary">
              View Projects <FiArrowRight size={16} />
            </button>
          </Link>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn-outline">
            <FiGithub size={16} /> GitHub Profile
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span style={{ color: "#334155", fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}
            style={{
              width: 22, height: 36, border: "1.5px solid #334155",
              borderRadius: 12, display: "flex", alignItems: "flex-start",
              justifyContent: "center", padding: 5,
            }}>
            <div style={{ width: 4, height: 8, background: "#00d9ff", borderRadius: 4 }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
