import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiPhone, FiGithub, FiMapPin, FiSend } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";

const CARDS = [
  { icon: FiMail,   label:"Email",    value: "khantrinh293@gmail.com", href:`mailto:khantrinh293@gmail.com`, accent:"#00d9ff", bg:"rgba(0,217,255,0.07)", border:"rgba(0,217,255,0.18)" },
  { icon: FiGithub, label:"GitHub",   value:`github.com/${personalInfo.githubUsername}`, href:personalInfo.github, accent:"#a78bfa", bg:"rgba(124,58,237,0.07)", border:"rgba(124,58,237,0.2)" },
  { icon: FiPhone,  label:"Phone",    value: personalInfo.phone, href:`tel:+84832446546`, accent:"#4ade80", bg:"rgba(34,197,94,0.07)", border:"rgba(34,197,94,0.18)" },
  { icon: FiMapPin, label:"Location", value: personalInfo.location, href:null, accent:"#f472b6", bg:"rgba(244,114,182,0.07)", border:"rgba(244,114,182,0.18)" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" style={{
      padding:"96px 0",
      background:"radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.08) 0%, transparent 60%)",
    }}>
      <div style={{ maxWidth:760, margin:"0 auto", padding:"0 28px", textAlign:"center" }} ref={ref}>
        {/* Header */}
        <motion.div initial={{ opacity:0,y:28 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.55 }}>
          <p style={{ fontFamily:'"Fira Code",monospace', fontSize:"0.8rem", color:"#00d9ff", marginBottom:4 }}>// get in touch</p>
          <h2 style={{ fontSize:"2.2rem", fontWeight:800, color:"#f1f5f9" }}>Contact</h2>
          <div style={{ width:56, height:3, background:"linear-gradient(to right,#00d9ff,#7c3aed)", borderRadius:2, marginTop:8, marginBottom:24, margin:"8px auto 24px" }} />
        </motion.div>

        <motion.p initial={{ opacity:0,y:18 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.55,delay:0.15 }}
          style={{ color:"#94a3b8", lineHeight:1.8, fontSize:"0.97rem", maxWidth:520, margin:"0 auto 48px" }}>
          I am currently looking for internship opportunities. Whether you have a question, 
          a project idea, or just want to say hi — my inbox is always open!
        </motion.p>

        {/* Cards grid */}
        <div style={{
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:40,
        }} className="contact-grid">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            const inner = (
              <div style={{
                background:card.bg,
                border:`1px solid ${card.border}`,
                borderRadius:14, padding:"22px 18px",
                textAlign:"center",
                transition:"transform 0.25s, box-shadow 0.25s, border-color 0.25s",
                cursor: card.href ? "pointer" : "default",
              }}
                onMouseEnter={e => {
                  if (!card.href) return;
                  e.currentTarget.style.transform="translateY(-3px)";
                  e.currentTarget.style.boxShadow=`0 8px 28px ${card.border}`;
                  e.currentTarget.style.borderColor=card.accent;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform="translateY(0)";
                  e.currentTarget.style.boxShadow="none";
                  e.currentTarget.style.borderColor=card.border;
                }}
              >
                <Icon size={22} color={card.accent} style={{ marginBottom:10 }}/>
                <p style={{ color:"#475569", fontSize:11, marginBottom:6, letterSpacing:0.5, textTransform:"uppercase" }}>{card.label}</p>
                <p style={{ color:"#f1f5f9", fontWeight:600, fontSize:"0.88rem", wordBreak:"break-all" }}>{card.value}</p>
              </div>
            );
            return (
              <motion.div key={i}
                initial={{ opacity:0,y:24 }} animate={inView ? { opacity:1,y:0 } : {}}
                transition={{ duration:0.45, delay:0.3+i*0.09 }}>
                {card.href
                  ? <a href={card.href} target={card.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" style={{ textDecoration:"none", display:"block" }}>
                      {inner}
                    </a>
                  : inner
                }
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity:0,scale:0.9 }} animate={inView ? { opacity:1,scale:1 } : {}} transition={{ duration:0.45,delay:0.65 }}>
          <a href="mailto:khantrinh293@gmail.com" className="btn-primary" style={{ fontSize:"1rem", padding:"14px 36px" }}>
            <FiSend size={16}/> Send me an Email
          </a>
        </motion.div>
      </div>

      <style>{`
        @media(max-width:560px){
          .contact-grid { grid-template-columns:1fr !important; }
        }
      `}</style>
    </section>
  );
}
