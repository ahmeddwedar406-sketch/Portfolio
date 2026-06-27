"use client";

import { useEffect, useState, useRef } from "react";

const DATA = {
  name: "Ahmed Yasser",
  email: "ahmeddwedar406@gmail.com",
  location: "Egypt",
  available: true,
  availableFor: 3,
  bio: "Senior Graphic Designer & Visual Content Strategist with deep expertise in AI-powered image generation, brand identity, and social media content creation. Specialized in developing comprehensive visual campaigns across multiple platforms, with a strong focus on product photography art direction, lifestyle scene composition, and culturally-rooted design for regional markets.",
  skills: ["Social Media Designs", "Branding & Visual Identity", "Logos", "Printing", "Presentation Designs"],
  tools: [
    { name: "Adobe Photoshop", icon: "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg" },
    { name: "Adobe Illustrator", icon: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg" },
    { name: "Adobe InDesign", icon: "https://upload.wikimedia.org/wikipedia/commons/4/48/Adobe_InDesign_CC_icon.svg" },
    { name: "Canva", icon: "https://img.icons8.com/color/96/canva.png" },
    { name: "Magnific", icon: "https://res.cloudinary.com/ddk2n9dpx/image/upload/v1782589494/OIP_copy_t8plxd.jpg" },
    { name: "Microsoft Office", icon: "https://img.icons8.com/color/96/microsoft-office-2019.png" },
  ],
  stats: [
    { label: "Projects shipped", value: "500+" },
    { label: "Happy clients", value: "100+" },
  ],
  socials: [
    { label: "WhatsApp", href: "https://wa.me/+201222310880", icon: "wa" },
    { label: "Instagram", href: "https://www.instagram.com/ahmedyassers1", icon: "ig" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmed-yasser-046654234", icon: "li" },
    { label: "Behance", href: "https://www.behance.net/ahmedyasser292", icon: "be" },
  ],
  photo: "https://res.cloudinary.com/ddk2n9dpx/image/upload/v1782588233/Finally_1_wulbuc.png",
  logo: "https://res.cloudinary.com/ddk2n9dpx/image/upload/v1782588945/543253_esuyb5.png",
  workCategories: [
    { label: "Social Media Designs", href: "#work" },
    { label: "Branding & Visual Identity", href: "#work" },
    { label: "Logos", href: "#work" },
    { label: "Printing", href: "#work" },
  ],
  about: {
    headline: "Designing with purpose, crafting with passion.",
    body: "I'm Ahmed Yasser, a Senior Graphic Designer based in Egypt. With years of experience across brand identity, social media campaigns, and AI-powered visual content, I bridge creativity and strategy to deliver work that resonates.\n\nMy approach starts with understanding the brief deeply — the audience, the message, the emotion — and then building a visual language that carries it consistently across every touchpoint. I'm particularly passionate about the intersection of traditional design craft and emerging AI tools like Midjourney and Magnific, using them to push creative boundaries while keeping the human eye in charge.",
    highlights: [
      { label: "Experience", value: "5+ years" },
      { label: "Clients", value: "100+" },
      { label: "Projects", value: "500+" },
      { label: "Based in", value: "Egypt, KSA, UAE" },
    ],
  },
  experience: [
    { period: "2022 – 2023", company: "Neura Media Production", location: "Tanta, Egypt", role: "Graphic Designer" },
    { period: "2023", company: "Awlad El-Sheikh Printing Press", location: "Tanta, Egypt", role: "Graphic Designer" },
    { period: "2023 – 2024", company: "Techy School", location: "Tanta, Egypt", role: "Graphic Design Instructor" },
    { period: "2025 – 2026", company: "Scenario In Tanta Marketing Agency", location: "Tanta, Egypt", role: "Graphic Designer" },
    { period: "2025 – 2026", company: "Eterna Go Marketing & Software Company", location: "Cairo, Egypt", role: "Graphic Designer" },
    { period: "2026", company: "Scalerio Marketing Agency", location: "Cairo, Egypt", role: "Graphic Designer" },
  ],
  education: [
    { period: "09/2024 – Present", institution: "Faculty of Science", location: "Alexandria, Egypt", degree: "Master Degree Researcher — Marine Sciences" },
    { period: "09/2020 – 06/2024", institution: "Faculty of Aquatic and Fisheries Sciences", location: "Kafr El-Sheikh, Egypt", degree: "Bachelor Degree" },
  ],
};

// ── Icons ──────────────────────────────────────────────────────────────────
function IconWA() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.558 4.121 1.533 5.851L.057 23.486a.5.5 0 0 0 .609.61l5.798-1.453A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.95 9.95 0 0 1-5.187-1.448l-.369-.224-3.821.957.993-3.736-.245-.386A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>;
}
function IconIG() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>;
}
function IconLI() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>;
}
function IconBE() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.202.715 1.927 1.734 1.927.577 0 1.12-.286 1.387-.794h3.635zm-9.79-4.107h5.831c-.12-1.139-.761-1.867-1.776-1.867-1.073 0-1.71.751-2.054 1.867zM6.647 10.5c.87 0 1.639-.308 1.639-1.346 0-.963-.591-1.349-1.576-1.349H3.5V10.5h3.147zm.35 4.5c1.022 0 1.794-.4 1.794-1.508 0-1.082-.735-1.492-1.806-1.492H3.5V15h3.497zM0 5h8.5c2.378 0 4.5.989 4.5 3.668 0 1.442-.757 2.405-1.948 2.98C12.639 12.141 13.5 13.26 13.5 15c0 3.136-2.455 4-5.12 4H0V5z"/></svg>;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  wa: <IconWA />, ig: <IconIG />, li: <IconLI />, be: <IconBE />,
};




// ── Work Dropdown Nav Item ─────────────────────────────────────────────────
function WorkNavItem() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <a
        href="#work"
        aria-label="Work"
        title="Work"
        onClick={(e) => { e.preventDefault(); setOpen(!open); }}
        style={{ width: 40, height: 40, borderRadius: "50%", background: "#141414", border: "1px solid #222", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 15, cursor: "pointer", transition: "all 0.2s" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#222"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "#333"; }}
        onMouseLeave={(e) => { if (!open) { (e.currentTarget as HTMLAnchorElement).style.background = "#141414"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "#222"; } }}
      >
        💼
      </a>
      {open && (
        <div style={{ position: "absolute", right: 50, top: "50%", transform: "translateY(-50%)", background: "#111", border: "1px solid #222", borderRadius: 12, padding: "8px 0", minWidth: 200, zIndex: 100 }}>
          {DATA.workCategories.map((cat) => (
            <a key={cat.label} href={cat.href} onClick={() => setOpen(false)} style={{ display: "block", padding: "9px 18px", fontSize: 13, color: "#999", textDecoration: "none", transition: "all 0.15s", whiteSpace: "nowrap" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; (e.currentTarget as HTMLAnchorElement).style.background = "#1a1a1a"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#999"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
              <span style={{ marginRight: 8, opacity: 0.4 }}>→</span>{cat.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function Home() {
  const [activeNav, setActiveNav] = useState(0);

  return (
    <main style={{ minHeight: "100vh", background: "radial-gradient(ellipse at top right, #0B5E5E 0%, #031B1B 40%, #000000 70%)", color: "#e8e8e8", fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif", position: "relative", overflow: "hidden" }}>

      {/* ── Teal gradient splashes ── */}
      <div style={{ position: "fixed", top: "-10%", right: "-5%", width: "700px", height: "700px", background: "radial-gradient(circle, rgba(11,94,94,0.18) 0%, rgba(3,27,27,0.08) 50%, transparent 75%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "-15%", left: "-10%", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(11,94,94,0.12) 0%, rgba(3,27,27,0.06) 50%, transparent 75%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", top: "40%", left: "30%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(3,27,27,0.10) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      {/* ── Header ── */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 28px", position: "sticky", top: 0, zIndex: 50, background: "rgba(10,10,10,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(11,94,94,0.15)" }}>
        <img src={DATA.logo} alt="Logo" style={{ height: 60, width: "auto", objectFit: "contain" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 7, background: "rgba(3,27,27,0.6)", border: "1px solid rgba(11,94,94,0.3)", borderRadius: 99, padding: "6px 14px", fontSize: 13, color: "#ccc" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
          Available for <strong style={{ color: "#fff", marginLeft: 4 }}>{DATA.availableFor} projects</strong>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════
          SECTION 1 — HOME
      ══════════════════════════════════════════════════ */}
      <section id="home" style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 20, padding: "20px 28px 0", position: "relative", zIndex: 10, alignItems: "start" }}>
      {/* <section id="home" style={{ minHeight: "calc(100vh - 77px)", display: "grid", gridTemplateColumns: "380px 1fr", gap: 20, padding: "0 28px 40px", position: "relative", zIndex: 10, alignItems: "start" }}> */}
        {/* Left card */}
        <aside style={{ background: "linear-gradient(160deg, #111 60%, rgba(3,27,27,0.8) 100%)", border: "1px solid rgba(11,94,94,0.2)", borderRadius: 20, padding: "0 0 24px", display: "flex", flexDirection: "column", overflow: "hidden", position: "sticky", top: 97 }}>
          {/* Photo */}
          <div style={{ width: "100%", aspectRatio: "4/3.6", background: `url(${DATA.photo}) center top / cover no-repeat`, position: "relative" }}>
            <span style={{ position: "absolute", bottom: 16, left: 20, fontFamily: "'Dancing Script', cursive", fontSize: 44, color: "rgba(255,255,255,0.92)", lineHeight: 1, textShadow: "0 2px 12px rgba(0,0,0,0.6)", pointerEvents: "none" }}>
              {DATA.name}
            </span>
          </div>

          {/* Card body */}
          <div style={{ padding: "20px 24px 0", display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 14, color: "#ccc", margin: 0 }}>{DATA.email}</p>
            </div>

            {/* Socials */}
            <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
              {DATA.socials.map((s) => (
                <a key={s.icon} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                  style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(3,27,27,0.5)", border: "1px solid rgba(11,94,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#999", textDecoration: "none", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = "#fff"; el.style.borderColor = "rgba(11,94,94,0.7)"; el.style.background = "rgba(11,94,94,0.25)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = "#999"; el.style.borderColor = "rgba(11,94,94,0.3)"; el.style.background = "rgba(3,27,27,0.5)"; }}>
                  {ICON_MAP[s.icon]}
                </a>
              ))}
            </div>

            {/* Tools section */}
            <div style={{ borderTop: "1px solid rgba(11,94,94,0.2)", paddingTop: 16 }}>
              <p style={{ fontSize: 11, color: "#4a8a8a", margin: "0 0 12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Tools I use</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {DATA.tools.map((tool) => (
                  <div key={tool.name} title={tool.name} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(3,27,27,0.4)", border: "1px solid rgba(11,94,94,0.2)", borderRadius: 8, padding: "6px 10px", fontSize: 12, color: "#888" }}>
                    {tool.icon ? (
                      <img src={tool.icon} alt={tool.name} width={16} height={16} style={{ objectFit: "contain", flexShrink: 0 }} />
                    ) : (
                      <span style={{ width: 16, height: 16, borderRadius: 4, background: "#2a2a2a", display: "inline-block", flexShrink: 0 }} />
                    )}
                    <span style={{ whiteSpace: "nowrap" }}>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Right content */}
        <div style={{ display: "flex", flexDirection: "column", paddingLeft: 8 }}>
        {/* <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingLeft: 8, minHeight: "calc(100vh - 140px)" }}> */}
          <div style={{ paddingTop: 20 }}>
            <p style={{ fontSize: 13, color: "#4a8a8a", margin: "0 0 20px", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#0B5E5E", display: "inline-block" }} />
              Introduction
            </p>
            <h1 style={{ fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em", color: "#fff", margin: "0 0 20px", maxWidth: 560 }}>
              Senior Graphic Designer
            </h1>
            <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, maxWidth: 480, margin: "0 0 32px" }}>{DATA.bio}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {DATA.skills.map((sk) => (
                <span key={sk} style={{ fontSize: 13, color: "#7ababa", background: "rgba(3,27,27,0.5)", border: "1px solid rgba(11,94,94,0.3)", borderRadius: 99, padding: "6px 14px" }}>{sk}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 2 — ABOUT
      ══════════════════════════════════════════════════ */}
      <section id="about" style={{ padding: "60px 28px", position: "relative", zIndex: 10, borderTop: "1px solid rgba(11,94,94,0.15)" }}>
        {/* Section teal splash */}
        <div style={{ position: "absolute", top: 0, right: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(11,94,94,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <p style={{ fontSize: 12, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#0B5E5E", display: "inline-block" }} />
            About me
          </p>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#fff", margin: "0 0 48px", lineHeight: 1.15 }}>
            {DATA.about.headline}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
            {/* Bio text */}
            <div>
              {DATA.about.body.split("\n\n").map((para, i) => (
                <p key={i} style={{ fontSize: 15, color: "#777", lineHeight: 1.8, margin: i === 0 ? "0 0 20px" : "0" }}>{para}</p>
              ))}
            </div>

            {/* Highlights + tools */}
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {/* Stat highlights */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {DATA.about.highlights.map((h) => (
                  <div key={h.label} style={{ background: "linear-gradient(135deg, #111 0%, rgba(3,27,27,0.7) 100%)", border: "1px solid rgba(11,94,94,0.25)", borderRadius: 12, padding: "18px 20px" }}>
                    <p style={{ fontSize: 11, color: "#4a8a8a", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{h.label}</p>
                    <p style={{ fontSize: 22, fontWeight: 700, color: "#fff", margin: 0, letterSpacing: "-0.02em" }}>{h.value}</p>
                  </div>
                ))}
              </div>

              {/* Tools grid */}
              <div>
                <p style={{ fontSize: 11, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 14px" }}>Design toolkit</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {DATA.tools.map((tool) => (
                    <div key={tool.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "rgba(3,27,27,0.3)", border: "1px solid rgba(11,94,94,0.2)", borderRadius: 10 }}>
                      {tool.icon ? (
                        <img src={tool.icon} alt={tool.name} width={20} height={20} style={{ objectFit: "contain", flexShrink: 0 }} />
                      ) : (
                        <span style={{ width: 20, height: 20, borderRadius: 5, background: "#2a2a2a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#666", flexShrink: 0 }}>M</span>
                      )}
                      <span style={{ fontSize: 13, color: "#999" }}>{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 3 — EXPERIENCE & EDUCATION
      ══════════════════════════════════════════════════ */}
      <section id="experience" style={{ padding: "60px 28px", position: "relative", zIndex: 10, borderTop: "1px solid rgba(11,94,94,0.15)" }}>
        {/* Teal splash left */}
        <div style={{ position: "absolute", top: "20%", left: "-8%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(11,94,94,0.13) 0%, rgba(3,27,27,0.05) 55%, transparent 75%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>

          {/* ── Experience ── */}
          <p style={{ fontSize: 12, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#0B5E5E", display: "inline-block" }} />
            Career
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#fff", margin: 0, lineHeight: 1.15 }}>
              Experience
            </h2>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, rgba(11,94,94,0.5), transparent)" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 80 }}>
            {DATA.experience.map((exp, i) => (
              <div key={i} style={{ background: "linear-gradient(145deg, #111 0%, rgba(3,27,27,0.6) 100%)", border: "1px solid rgba(11,94,94,0.22)", borderRadius: 14, padding: "20px 20px 18px", transition: "border-color 0.2s", cursor: "default" }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(11,94,94,0.5)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(11,94,94,0.22)"}>
                <p style={{ fontSize: 11, color: "#0B5E5E", margin: "0 0 10px", fontWeight: 500, letterSpacing: "0.04em" }}>{exp.period}</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#e0e0e0", margin: "0 0 4px", lineHeight: 1.3 }}>{exp.company}</p>
                <p style={{ fontSize: 12, color: "#4a8a8a", margin: "0 0 10px" }}>In {exp.location}</p>
                <p style={{ fontSize: 12, color: "#666", margin: 0 }}>{exp.role}</p>
              </div>
            ))}
          </div>

          {/* ── Education ── */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#fff", margin: 0, lineHeight: 1.15 }}>
              Education
            </h2>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, rgba(11,94,94,0.5), transparent)" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {DATA.education.map((edu, i) => (
              <div key={i} style={{ background: "linear-gradient(145deg, #111 0%, rgba(3,27,27,0.6) 100%)", border: "1px solid rgba(11,94,94,0.22)", borderRadius: 14, padding: "20px 20px 18px", transition: "border-color 0.2s", cursor: "default" }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(11,94,94,0.5)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(11,94,94,0.22)"}>
                <p style={{ fontSize: 11, color: "#0B5E5E", margin: "0 0 10px", fontWeight: 500, letterSpacing: "0.04em" }}>{edu.period}</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#e0e0e0", margin: "0 0 4px", lineHeight: 1.3 }}>{edu.institution}</p>
                <p style={{ fontSize: 12, color: "#4a8a8a", margin: "0 0 10px" }}>In {edu.location}</p>
                <p style={{ fontSize: 12, color: "#666", margin: 0 }}>{edu.degree}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 4 — WORK (placeholder grid)
      ══════════════════════════════════════════════════ */}
      <section id="work" style={{ padding: "60px 28px", position: "relative", zIndex: 10, borderTop: "1px solid rgba(11,94,94,0.15)" }}>
        <div style={{ position: "absolute", top: "10%", right: "-5%", width: "450px", height: "450px", background: "radial-gradient(circle, rgba(11,94,94,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <p style={{ fontSize: 12, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#0B5E5E", display: "inline-block" }} />
            Selected work
          </p>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#fff", margin: "0 0 48px", lineHeight: 1.15 }}>
            Projects & campaigns
          </h2>

          {/* Category filter tabs */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
            {["All", ...DATA.skills].map((cat) => (
              <button key={cat} style={{ fontSize: 13, color: cat === "All" ? "#7ababa" : "#888", background: cat === "All" ? "rgba(3,27,27,0.7)" : "#111", border: `1px solid ${cat === "All" ? "rgba(11,94,94,0.4)" : "#1a1a1a"}`, borderRadius: 99, padding: "7px 16px", cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#7ababa"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(11,94,94,0.4)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = cat === "All" ? "#7ababa" : "#888"; (e.currentTarget as HTMLButtonElement).style.borderColor = cat === "All" ? "rgba(11,94,94,0.4)" : "#1a1a1a"; }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Project cards placeholder */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {[1, 2, 3, 4].map((n) => (
              <div key={n} style={{ background: "linear-gradient(145deg, #111 0%, rgba(3,27,27,0.5) 100%)", border: "1px solid rgba(11,94,94,0.18)", borderRadius: 16, overflow: "hidden", cursor: "pointer", transition: "border-color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(11,94,94,0.45)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(11,94,94,0.18)"}>
                <div style={{ width: "100%", aspectRatio: "16/10", background: "linear-gradient(135deg, #0d1e1e, #1a1a1a)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 13, color: "#2a5a5a" }}>Add project image</span>
                </div>
                <div style={{ padding: "16px 18px" }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#ccc", margin: "0 0 4px" }}>Project {n}</p>
                  <p style={{ fontSize: 12, color: "#4a8a8a", margin: 0 }}>Branding & Visual Identity</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 5 — CONTACT
      ══════════════════════════════════════════════════ */}
      <section id="contact" style={{ padding: "60px 28px 80px", position: "relative", zIndex: 10, borderTop: "1px solid rgba(11,94,94,0.15)" }}>
        <div style={{ position: "absolute", bottom: "5%", left: "20%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(11,94,94,0.09) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <p style={{ fontSize: 12, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#0B5E5E", display: "inline-block" }} />
            Contact
          </p>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#fff", margin: "0 0 16px", lineHeight: 1.15 }}>
            Let&apos;s work together.
          </h2>
          <p style={{ fontSize: 15, color: "#666", margin: "0 0 48px", lineHeight: 1.7 }}>
            <span style={{ color: "#F18029" }}>Have a project in mind?</span>
            <br />
            Contact me directly via my social media channels. I&apos;ll get back to you within 24 hours.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 60, alignItems: "start" }}>
            {/* Left: contact info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <p style={{ fontSize: 11, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 6px" }}>Email</p>
                <a href={`mailto:${DATA.email}`} style={{ fontSize: 14, color: "#ccc", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.color = "#fff"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.color = "#ccc"}>
                  {DATA.email}
                </a>
              </div>
              <div>
                <p style={{ fontSize: 11, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 6px" }}>Location</p>
                <p style={{ fontSize: 14, color: "#ccc", margin: 0 }}>{DATA.location}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, color: "#4a8a8a", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 12px" }}>Socials</p>
                <div style={{ display: "flex", gap: 8 }}>
                  {DATA.socials.map((s) => (
                    <a key={s.icon} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                      style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(3,27,27,0.5)", border: "1px solid rgba(11,94,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#999", textDecoration: "none", transition: "all 0.2s" }}
                      onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = "#fff"; el.style.borderColor = "rgba(11,94,94,0.6)"; }}
                      onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = "#999"; el.style.borderColor = "rgba(11,94,94,0.3)"; }}>
                      {ICON_MAP[s.icon]}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: "1px solid rgba(11,94,94,0.2)", padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10, position: "relative" }}>
        <img src={DATA.logo} alt="Logo" style={{ height: 28, width: "auto", objectFit: "contain", opacity: 0.6 }} />
        <p style={{ fontSize: 12, color: "#444", margin: 0 }}>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</p>
      </footer>

      {/* ── Right side nav ── */}
      <nav style={{ position: "fixed", right: 20, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 6, zIndex: 20 }} aria-label="Page sections">
        {[
          { icon: "🏠", label: "Home", href: "#home", idx: 0 },
          { icon: "👤", label: "About", href: "#about", idx: 1 },
          { icon: "🏢", label: "Experience", href: "#experience", idx: 2 },
          { icon: "✉️", label: "Contact", href: "#contact", idx: 3 },
        ].map((item) => (
          <a key={item.idx} href={item.href} aria-label={item.label} title={item.label}
            style={{ width: 40, height: 40, borderRadius: "50%", background: activeNav === item.idx ? "rgba(11,94,94,0.8)" : "#141414", border: `1px solid ${activeNav === item.idx ? "rgba(11,94,94,0.9)" : "#222"}`, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 15, transition: "all 0.2s" }}
            onClick={() => setActiveNav(item.idx)}
            onMouseEnter={(e) => { if (activeNav !== item.idx) { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(3,27,27,0.7)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(11,94,94,0.5)"; } }}
            onMouseLeave={(e) => { if (activeNav !== item.idx) { (e.currentTarget as HTMLAnchorElement).style.background = "#141414"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "#222"; } }}>
            {item.icon}
          </a>
        ))}
        <WorkNavItem />
      </nav>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        html { scroll-behavior: smooth; }
        @media (max-width: 768px) {
          section[id="home"] { grid-template-columns: 1fr !important; }
          section[id="about"] > div > div:last-child,
          section[id="experience"] > div > div,
          section[id="contact"] > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}