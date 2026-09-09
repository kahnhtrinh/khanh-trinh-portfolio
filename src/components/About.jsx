import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "../data/portfolio";

function CountUp({ target, suffix, decimal }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const steps = 60, dur = 1600;
    const inc = target / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { setCount(target); clearInterval(t); }
      else setCount(decimal ? Math.round(cur * 100) / 100 : Math.floor(cur));
    }, dur / steps);
    return () => clearInterval(t);
  }, [inView, target, decimal]);

  return <span ref={ref}>{decimal ? count.toFixed(2) : count}{suffix}</span>;
}

const S = {
  section: {
    padding: "96px 0",
    background: "radial-gradient(ellipse at 100% 50%, rgba(124,58,237,0.05) 0%, transparent 60%)",
  },
  inner: { maxWidth: 1100, margin: "0 auto", padding: "0 28px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 64,
    alignItems: "center",
  },
  avatarWrap: {
    display: "flex", justifyContent: "center",
  },
  avatarOuter: {
    position: "relative",
    width: 246, height: 246,
  },
  avatarGlow: {
    position: "absolute", inset: -6, borderRadius: 20,
    background: "linear-gradient(135deg,#00d9ff,#7c3aed)",
    filter: "blur(20px)", opacity: 0.25,
  },
  avatarBox: {
    position: "relative", width: 240, height: 240, borderRadius: "50%",
    overflow: "hidden",
    border: "3px solid transparent",
    backgroundImage: "linear-gradient(#0f172a, #0f172a), linear-gradient(135deg, #00d9ff, #7c3aed, #f472b6)",
    backgroundOrigin: "border-box",
    backgroundClip: "padding-box, border-box",
  },
  avatarImg: {
    width: "100%", height: "100%",
    objectFit: "cover", objectPosition: "top center",
    display: "block",
    filter: "brightness(1.05) contrast(1.02)",
  },
  cornerTL: { position:"absolute",top:0,left:0,width:16,height:16,borderTop:"2px solid #00d9ff",borderLeft:"2px solid #00d9ff",borderTopLeftRadius:6 },
  cornerTR: { position:"absolute",top:0,right:0,width:16,height:16,borderTop:"2px solid #7c3aed",borderRight:"2px solid #7c3aed",borderTopRightRadius:6 },
  cornerBL: { position:"absolute",bottom:0,left:0,width:16,height:16,borderBottom:"2px solid #7c3aed",borderLeft:"2px solid #7c3aed",borderBottomLeftRadius:6 },
  cornerBR: { position:"absolute",bottom:0,right:0,width:16,height:16,borderBottom:"2px solid #00d9ff",borderRight:"2px solid #00d9ff",borderBottomRightRadius:6 },
  tag: {
    position: "absolute", bottom: -16, right: -16,
    background: "linear-gradient(135deg,#00d9ff,#7c3aed)",
    borderRadius: 12, padding: "8px 14px",
    color: "#fff", fontWeight: 700, fontSize: 13,
    boxShadow: "0 4px 20px rgba(0,217,255,0.3)",
  },
  statsGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 24,
  },
  statCard: {
    padding: "18px 12px", textAlign: "center",
    background: "rgba(15,23,42,0.6)",
    border: "1px solid rgba(0,217,255,0.1)",
    borderRadius: 14,
  },
  statNum: { fontSize: "1.8rem", fontWeight: 900, marginBottom: 4 },
  statLabel: { fontSize: 11, color: "#64748b", letterSpacing: 0.3 },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" style={S.section}>
      <div style={S.inner} ref={ref}>
        {/* Header */}
        <motion.div initial={{ opacity:0,y:28 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.55 }}>
          <p style={{ fontFamily:'"Fira Code",monospace', fontSize:"0.8rem", color:"#00d9ff", marginBottom:4 }}>// about me</p>
          <h2 style={{ fontSize:"2.2rem", fontWeight:800, color:"#f1f5f9", marginBottom:0 }}>About</h2>
          <div style={{ width:56, height:3, background:"linear-gradient(to right,#00d9ff,#7c3aed)", borderRadius:2, marginTop:8, marginBottom:48 }} />
        </motion.div>

        <div style={S.grid} className="about-grid">
          {/* Avatar */}
          <motion.div initial={{ opacity:0,x:-40 }} animate={inView ? { opacity:1,x:0 } : {}} transition={{ duration:0.6,delay:0.15 }}
            style={S.avatarWrap}>
            <div style={S.avatarOuter}>
              {/* Glow ring - positioned behind the circle */}
              <div style={{
                position: "absolute",
                inset: -8,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #00d9ff, #7c3aed, #f472b6)",
                filter: "blur(18px)",
                opacity: 0.3,
                zIndex: 0,
              }} />
              {/* Spin border ring */}
              <div style={{
                position: "absolute",
                inset: -3,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #00d9ff, #7c3aed, #f472b6)",
                zIndex: 1,
              }} />
              {/* Photo */}
              <div style={{
                position: "relative", zIndex: 2,
                width: 240, height: 240, borderRadius: "50%",
                overflow: "hidden",
                border: "3px solid #0a0a0f",
              }}>
                <img
                  src="/khanh-trinh-portfolio/avatar.jpg"
                  alt="Khanh Trinh"
                  style={S.avatarImg}
                />
              </div>
              <div style={{ ...S.tag, zIndex: 3 }}>🇻🇳 Ho Chi Minh City</div>
            </div>

          </motion.div>

          {/* Text */}
          <motion.div initial={{ opacity:0,x:40 }} animate={inView ? { opacity:1,x:0 } : {}} transition={{ duration:0.6,delay:0.25 }}>
            <p style={{ color:"#cbd5e1", lineHeight:1.8, fontSize:"0.97rem", marginBottom:14 }}>
              {personalInfo.summary}
            </p>
            <p style={{ color:"#64748b", lineHeight:1.8, fontSize:"0.92rem", marginBottom:24 }}>
              Final year at{" "}
              <span style={{ color:"#00d9ff", fontWeight:600 }}>Ton Duc Thang University</span>
              {" "}(GPA <span style={{ color:"#a78bfa", fontWeight:600 }}>3.16/4.0</span>).
              Participated in an exchange program at{" "}
              <span style={{ color:"#f472b6", fontWeight:600 }}>Chinese Culture University</span>, Taipei.
            </p>

            {/* Stats */}
            <div style={S.statsGrid}>
              {personalInfo.stats.map((s, i) => (
                <motion.div key={i} style={S.statCard}
                  initial={{ opacity:0,scale:0.85 }} animate={inView ? { opacity:1,scale:1 } : {}}
                  transition={{ duration:0.45, delay:0.4+i*0.08 }}>
                  <div style={{ ...S.statNum }} className="gradient-text">
                    <CountUp target={s.value} suffix={s.suffix} decimal={s.decimal} />
                  </div>
                  <div style={S.statLabel}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .about-grid { grid-template-columns:1fr !important; gap:48px !important; }
        }
      `}</style>
    </section>
  );
}
