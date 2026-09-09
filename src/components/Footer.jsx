import { FiGithub, FiMail, FiHeart } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer style={{
      borderTop:"1px solid rgba(255,255,255,0.06)",
      background:"#0a0a0f",
      padding:"28px 0",
    }}>
      <div style={{
        maxWidth:1100, margin:"0 auto", padding:"0 28px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        flexWrap:"wrap", gap:16,
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:6, color:"#334155", fontSize:13 }}>
          Built with <FiHeart size={13} color="#f472b6"/> by{" "}
          <span style={{ color:"#00d9ff", fontWeight:600 }}>Khanh Trinh</span>
        </div>
        <div style={{ color:"#1e293b", fontSize:11, fontFamily:'"Fira Code",monospace' }}>
          React · Tailwind · Framer Motion
        </div>
        <div style={{ display:"flex", gap:18 }}>
          <a href={personalInfo.github} target="_blank" rel="noreferrer"
            style={{ color:"#475569", textDecoration:"none", transition:"color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color="#00d9ff"}
            onMouseLeave={e => e.currentTarget.style.color="#475569"}>
            <FiGithub size={18}/>
          </a>
          <a href={`mailto:${personalInfo.email}`}
            style={{ color:"#475569", textDecoration:"none", transition:"color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color="#00d9ff"}
            onMouseLeave={e => e.currentTarget.style.color="#475569"}>
            <FiMail size={18}/>
          </a>
        </div>
      </div>
    </footer>
  );
}
