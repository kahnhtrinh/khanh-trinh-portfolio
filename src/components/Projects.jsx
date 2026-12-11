import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiExternalLink, FiServer, FiUser, FiPlayCircle } from "react-icons/fi";
import { projects } from "../data/portfolio";

const CFG = {
  orange: {
    gradientBg:  "radial-gradient(ellipse at top right, rgba(251,146,60,0.14) 0%, transparent 60%)",
    border:      "rgba(251,146,60,0.22)",
    borderHover: "rgba(251,146,60,0.5)",
    tagBg:       "rgba(251,146,60,0.1)", tagBorder:"rgba(251,146,60,0.3)", tagText:"#fdba74",
    techBg:      "rgba(251,146,60,0.09)",techBorder:"rgba(251,146,60,0.25)",techText:"#fdba74",
    roleText:    "#fdba74",
    dot:         "#fb923c",
  },
  pink: {
    gradientBg:  "radial-gradient(ellipse at top right, rgba(244,114,182,0.13) 0%, transparent 60%)",
    border:      "rgba(244,114,182,0.2)",
    borderHover: "rgba(244,114,182,0.5)",
    tagBg:       "rgba(244,114,182,0.1)", tagBorder:"rgba(244,114,182,0.3)", tagText:"#f9a8d4",
    techBg:      "rgba(244,114,182,0.09)",techBorder:"rgba(244,114,182,0.25)",techText:"#f9a8d4",
    roleText:    "#f9a8d4",
    dot:         "#f472b6",
  },
  blue: {
    gradientBg:  "radial-gradient(ellipse at top right, rgba(0,217,255,0.12) 0%, transparent 60%)",
    border:      "rgba(0,217,255,0.18)",
    borderHover: "rgba(0,217,255,0.45)",
    tagBg:       "rgba(0,217,255,0.1)",  tagBorder:"rgba(0,217,255,0.3)",  tagText:"#67e8f9",
    techBg:      "rgba(14,165,233,0.09)",techBorder:"rgba(14,165,233,0.25)",techText:"#7dd3fc",
    roleText:    "#67e8f9",
    dot:         "#00d9ff",
  },
  purple: {
    gradientBg:  "radial-gradient(ellipse at top right, rgba(124,58,237,0.14) 0%, transparent 60%)",
    border:      "rgba(124,58,237,0.2)",
    borderHover: "rgba(124,58,237,0.5)",
    tagBg:       "rgba(124,58,237,0.1)", tagBorder:"rgba(124,58,237,0.3)", tagText:"#c4b5fd",
    techBg:      "rgba(124,58,237,0.09)",techBorder:"rgba(124,58,237,0.25)",techText:"#c4b5fd",
    roleText:    "#c4b5fd",
    dot:         "#a78bfa",
  },
};

function ProjectCard({ project, delay, inView }) {
  const c = CFG[project.color] || CFG.blue;
  const isReal = project.type === "Real-world Project";

  return (
    <motion.div
      initial={{ opacity:0, y:36 }} animate={inView ? { opacity:1, y:0 } : {}}
      transition={{ duration:0.6, delay }}
    >
      <div style={{
        height:"100%",
        background:"rgba(15,23,42,0.65)",
        backdropFilter:"blur(12px)",
        WebkitBackdropFilter:"blur(12px)",
        borderRadius:16,
        border:`1px solid ${c.border}`,
        padding:"28px 28px 24px",
        position:"relative", overflow:"hidden",
        transition:"border-color 0.3s, box-shadow 0.3s, transform 0.3s",
      }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = c.borderHover;
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3)`;
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = c.border;
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Bg radial */}
        <div style={{ position:"absolute",top:0,right:0,width:"60%",height:"60%", background:c.gradientBg, pointerEvents:"none" }} />

        {/* Top row */}
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
          <div>
            {/* Type tag + period */}
            <div style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:8, marginBottom:8 }}>
              <span style={{
                display:"inline-flex", alignItems:"center", gap:5,
                background:c.tagBg, border:`1px solid ${c.tagBorder}`, color:c.tagText,
                borderRadius:9999, padding:"3px 10px", fontSize:11, fontWeight:600,
              }}>
                {isReal ? <FiServer size={10}/> : <FiUser size={10}/>}
                {project.type}
              </span>
              <span style={{ color:"#475569", fontSize:12 }}>{project.period}</span>
            </div>
            <h3 style={{ color:"#f1f5f9", fontWeight:800, fontSize:"1.15rem", marginBottom:2 }}>{project.title}</h3>
            <p style={{ color:"#64748b", fontSize:13, marginBottom:4 }}>{project.subtitle}</p>
            <p style={{ color:c.roleText, fontSize:12, fontWeight:600 }}>Role: {project.role}</p>
          </div>
          {/* GitHub icon */}
          <a href={project.github} target="_blank" rel="noreferrer"
            style={{
              width:36, height:36, borderRadius:9, background:"rgba(255,255,255,0.05)",
              border:"1px solid rgba(255,255,255,0.08)",
              display:"flex", alignItems:"center", justifyContent:"center",
              color:"#64748b", textDecoration:"none", flexShrink:0,
              transition:"background 0.2s, color 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.color="#00d9ff"; e.currentTarget.style.background="rgba(0,217,255,0.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.color="#64748b"; e.currentTarget.style.background="rgba(255,255,255,0.05)"; }}
          >
            <FiGithub size={16}/>
          </a>
        </div>

        {/* Description */}
        <p style={{ color:"#94a3b8", fontSize:"0.87rem", lineHeight:1.75, marginBottom:16 }}>
          {project.description}
        </p>

        {/* Highlights */}
        <ul style={{ listStyle:"none", margin:"0 0 18px", padding:0, display:"flex", flexDirection:"column", gap:8 }}>
          {project.highlights.map((h, i) => (
            <li key={i} style={{ display:"flex", alignItems:"flex-start", gap:8, fontSize:"0.85rem", color:"#cbd5e1" }}>
              <span style={{ color:c.dot, marginTop:2, flexShrink:0 }}>▸</span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:18 }}>
          {project.technologies.map((t, i) => (
            <span key={i} style={{
              background:c.techBg, border:`1px solid ${c.techBorder}`, color:c.techText,
              borderRadius:6, padding:"3px 9px", fontSize:11,
              fontFamily:'"Fira Code",monospace', fontWeight:500,
            }}>{t}</span>
          ))}
        </div>

        {/* Footer */}
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:14 }}>
          <a href={project.github} target="_blank" rel="noreferrer"
            style={{
              display:"inline-flex", alignItems:"center", gap:6,
              color:"#475569", fontSize:13, textDecoration:"none",
              transition:"color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.color="#00d9ff"}
            onMouseLeave={e => e.currentTarget.style.color="#475569"}
          >
            <FiGithub size={13}/> View on GitHub <FiExternalLink size={11}/>
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer"
              style={{
                display:"inline-flex", alignItems:"center", gap:6, marginLeft:18,
                color:"#475569", fontSize:13, textDecoration:"none",
                transition:"color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.color="#f472b6"}
              onMouseLeave={e => e.currentTarget.style.color="#475569"}
            >
              <FiPlayCircle size={13}/> Watch Demo <FiExternalLink size={11}/>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" style={{
      padding:"96px 0",
      background:"radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.06) 0%, transparent 60%)",
    }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 28px" }} ref={ref}>
        <motion.div initial={{ opacity:0,y:28 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.55 }}>
          <p style={{ fontFamily:'"Fira Code",monospace', fontSize:"0.8rem", color:"#00d9ff", marginBottom:4 }}>// what I built</p>
          <h2 style={{ fontSize:"2.2rem", fontWeight:800, color:"#f1f5f9" }}>Projects</h2>
          <div style={{ width:56, height:3, background:"linear-gradient(to right,#00d9ff,#7c3aed)", borderRadius:2, marginTop:8, marginBottom:48 }} />
        </motion.div>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit, minmax(460px, 1fr))",
          gap:24,
        }} className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={i*0.18} inView={inView} />
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:960px){
          .projects-grid { grid-template-columns:1fr !important; }
        }
      `}</style>
    </section>
  );
}
