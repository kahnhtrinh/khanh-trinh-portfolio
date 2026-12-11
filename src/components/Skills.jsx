import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../data/portfolio";

const COLORS = {
  blue:   { bg:"rgba(14,165,233,0.08)",  border:"rgba(14,165,233,0.28)",  text:"#7dd3fc" },
  cyan:   { bg:"rgba(0,217,255,0.08)",   border:"rgba(0,217,255,0.28)",   text:"#67e8f9" },
  purple: { bg:"rgba(124,58,237,0.09)",  border:"rgba(124,58,237,0.3)",   text:"#c4b5fd" },
  pink:   { bg:"rgba(244,114,182,0.08)", border:"rgba(244,114,182,0.28)", text:"#f9a8d4" },
  green:  { bg:"rgba(34,197,94,0.08)",   border:"rgba(34,197,94,0.28)",   text:"#86efac" },
  yellow: { bg:"rgba(234,179,8,0.08)",   border:"rgba(234,179,8,0.28)",   text:"#fde047" },
  orange: { bg:"rgba(251,146,60,0.08)",  border:"rgba(251,146,60,0.28)",  text:"#fdba74" },
};
const DOTS = {
  blue:"#38bdf8", cyan:"#00d9ff", purple:"#a78bfa", pink:"#f472b6", green:"#4ade80", yellow:"#facc15", orange:"#fb923c",
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" style={{
      padding: "96px 0",
      background: "radial-gradient(ellipse at 0% 50%, rgba(0,217,255,0.04) 0%, transparent 60%)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px" }} ref={ref}>
        {/* Header */}
        <motion.div initial={{ opacity:0,y:28 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.55 }}>
          <p style={{ fontFamily:'"Fira Code",monospace', fontSize:"0.8rem", color:"#00d9ff", marginBottom:4 }}>// tech stack</p>
          <h2 style={{ fontSize:"2.2rem", fontWeight:800, color:"#f1f5f9" }}>Skills</h2>
          <div style={{ width:56, height:3, background:"linear-gradient(to right,#00d9ff,#7c3aed)", borderRadius:2, marginTop:8, marginBottom:48 }} />
        </motion.div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 20,
        }}>
          {skills.map((group, gi) => {
            const c = COLORS[group.color] || COLORS.blue;
            const dot = DOTS[group.color] || "#00d9ff";
            return (
              <motion.div key={gi}
                initial={{ opacity:0,y:28 }} animate={inView ? { opacity:1,y:0 } : {}}
                transition={{ duration:0.5, delay: gi*0.08 }}
                className="glass-card"
                style={{ padding: "22px 24px" }}
              >
                {/* Category header */}
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                  <div style={{ width:10, height:10, borderRadius:"50%", background:dot, boxShadow:`0 0 6px ${dot}80` }} />
                  <span style={{ color:"#f1f5f9", fontWeight:700, fontSize:"0.93rem" }}>{group.category}</span>
                </div>
                {/* Badges */}
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {group.items.map((skill, si) => (
                    <span key={si} style={{
                      background: c.bg,
                      border: `1px solid ${c.border}`,
                      color: c.text,
                      borderRadius: 9999,
                      padding: "4px 12px",
                      fontSize: 12,
                      fontWeight: 500,
                      transition: "border-color 0.2s, background 0.2s",
                      cursor: "default",
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
