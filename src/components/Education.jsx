import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMapPin, FiCalendar, FiAward, FiBookOpen } from "react-icons/fi";
import { education, certificates, awards } from "../data/portfolio";

function SectionHeader({ comment, title, inView }) {
  return (
    <motion.div initial={{ opacity:0,y:28 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.55 }}>
      <p style={{ fontFamily:'"Fira Code",monospace', fontSize:"0.8rem", color:"#00d9ff", marginBottom:4 }}>{comment}</p>
      <h2 style={{ fontSize:"2.2rem", fontWeight:800, color:"#f1f5f9" }}>{title}</h2>
      <div style={{ width:56, height:3, background:"linear-gradient(to right,#00d9ff,#7c3aed)", borderRadius:2, marginTop:8, marginBottom:48 }} />
    </motion.div>
  );
}

function SubHeader({ icon, label }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
      <span style={{ color:"#00d9ff" }}>{icon}</span>
      <h3 style={{ color:"#f1f5f9", fontWeight:700, fontSize:"1rem", margin:0 }}>{label}</h3>
    </div>
  );
}

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" style={{
      padding:"96px 0",
      background:"radial-gradient(ellipse at 0% 0%, rgba(0,217,255,0.04) 0%, transparent 60%)",
    }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 28px" }} ref={ref}>
        <SectionHeader comment="// background" title="Education & Certificates" inView={inView} />

        <div style={{
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:56,
        }} className="edu-grid">

          {/* ---- Education Timeline ---- */}
          <div>
            <SubHeader icon={<FiBookOpen size={18}/>} label="Education" />
            <div style={{ position:"relative", paddingLeft:32 }}>
              {/* vertical line */}
              <div style={{
                position:"absolute", left:6, top:6, bottom:6,
                width:2,
                background:"linear-gradient(to bottom, #00d9ff, #7c3aed 80%, transparent)",
              }}/>
              {education.map((edu, i) => (
                <motion.div key={i} style={{ position:"relative", marginBottom:28 }}
                  initial={{ opacity:0, x:-28 }} animate={inView ? { opacity:1,x:0 } : {}}
                  transition={{ duration:0.5, delay:0.2+i*0.18 }}
                >
                  {/* dot */}
                  <div style={{
                    position:"absolute", left:-26, top:4,
                    width:14, height:14, borderRadius:"50%",
                    background:"linear-gradient(135deg,#00d9ff,#7c3aed)",
                    boxShadow:"0 0 8px rgba(0,217,255,0.5)",
                  }}/>
                  {/* card */}
                  <div style={{
                    background:"rgba(15,23,42,0.65)", backdropFilter:"blur(10px)",
                    border:"1px solid rgba(0,217,255,0.1)", borderRadius:14,
                    padding:"18px 20px",
                    transition:"border-color 0.3s",
                  }}>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:6, marginBottom:6 }}>
                      <h4 style={{ color:"#f1f5f9", fontWeight:800, fontSize:"0.95rem", margin:0 }}>{edu.school}</h4>
                      {edu.highlight && (
                        <span style={{
                          background:"rgba(244,114,182,0.1)", border:"1px solid rgba(244,114,182,0.3)",
                          color:"#f9a8d4", borderRadius:9999, padding:"2px 10px", fontSize:11, fontWeight:600,
                        }}>🌏 Exchange</span>
                      )}
                    </div>
                    <p style={{ color:"#94a3b8", fontSize:13, fontStyle:"italic", marginBottom:10 }}>{edu.degree}</p>
                    {edu.note && (
                      <p style={{
                        color:"#64748b", fontSize:12, marginBottom:10,
                        background:"rgba(124,58,237,0.08)", border:"1px solid rgba(124,58,237,0.2)",
                        borderRadius:8, padding:"6px 10px",
                      }}>{edu.note}</p>
                    )}
                    <div style={{ display:"flex", flexWrap:"wrap", gap:12, fontSize:12, color:"#475569" }}>
                      <span style={{ display:"flex", alignItems:"center", gap:5 }}>
                        <FiCalendar size={11} color="#00d9ff"/> {edu.period}
                      </span>
                      <span style={{ display:"flex", alignItems:"center", gap:5 }}>
                        <FiMapPin size={11} color="#a78bfa"/> {edu.location}
                      </span>
                    </div>
                    {edu.gpa && (
                      <div style={{
                        marginTop:10, display:"inline-flex", alignItems:"center",
                        background:"rgba(0,217,255,0.08)", border:"1px solid rgba(0,217,255,0.2)",
                        borderRadius:9999, padding:"4px 14px",
                      }}>
                        <span style={{ color:"#00d9ff", fontSize:12, fontWeight:700 }}>GPA: {edu.gpa}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ---- Certificates + Awards ---- */}
          <div>
            <SubHeader icon={<FiAward size={18} color="#a78bfa"/>} label="Certificates" />
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:40 }}>
              {certificates.map((cert, i) => (
                <motion.div key={i}
                  initial={{ opacity:0, x:28 }} animate={inView ? { opacity:1,x:0 } : {}}
                  transition={{ duration:0.45, delay:0.2+i*0.09 }}
                  style={{
                    background:"rgba(15,23,42,0.65)", backdropFilter:"blur(10px)",
                    border:"1px solid rgba(124,58,237,0.12)", borderRadius:12,
                    padding:"14px 18px",
                    display:"flex", alignItems:"center", justifyContent:"space-between", gap:12,
                  }}
                >
                  <div>
                    <p style={{ color:"#e2e8f0", fontSize:"0.87rem", fontWeight:600, margin:"0 0 2px" }}>{cert.name}</p>
                    {cert.issuer && <p style={{ color:"#475569", fontSize:12, margin:0 }}>{cert.issuer}</p>}
                  </div>
                  {cert.date && (
                    <span style={{ color:"#00d9ff", fontSize:12, fontFamily:'"Fira Code",monospace', flexShrink:0 }}>{cert.date}</span>
                  )}
                </motion.div>
              ))}
            </div>

            <SubHeader icon={<span style={{ fontSize:18 }}>🏆</span>} label="Awards & Honors" />
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {awards.map((a, i) => (
                <motion.div key={i}
                  initial={{ opacity:0, x:28 }} animate={inView ? { opacity:1,x:0 } : {}}
                  transition={{ duration:0.45, delay:0.55+i*0.12 }}
                  style={{
                    background:"rgba(15,23,42,0.65)", backdropFilter:"blur(10px)",
                    border:"1px solid rgba(234,179,8,0.15)", borderRadius:12,
                    padding:"14px 18px",
                    display:"flex", alignItems:"center", justifyContent:"space-between", gap:12,
                  }}
                >
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <span style={{ fontSize:22 }}>{a.icon}</span>
                    <p style={{ color:"#e2e8f0", fontSize:"0.87rem", fontWeight:600, margin:0 }}>{a.title}</p>
                  </div>
                  {a.date && (
                    <span style={{ color:"#facc15", fontSize:12, fontFamily:'"Fira Code",monospace', flexShrink:0 }}>{a.date}</span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .edu-grid { grid-template-columns:1fr !important; gap:48px !important; }
        }
      `}</style>
    </section>
  );
}
