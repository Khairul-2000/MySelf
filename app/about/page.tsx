"use client";

import Image from "next/image";
import myself from "../images/my_self.png";


const stats = [
  { label: "Years learning", value: "3+" },
  { label: "Projects shipped", value: "10+" },
  { label: "Certifications", value: "3" },
  { label: "CGPA", value: "3.48" },
];

const focuses = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Full Stack Development",
    desc: "End-to-end web apps from database design to pixel-perfect UIs.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    title: "AI System Building",
    desc: "Integrating LLMs and AI pipelines into production-grade products.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Performance Optimization",
    desc: "Fast load times, efficient queries, and smooth user experiences.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
        <path d="M12 12h.01" />
      </svg>
    ),
    title: "Product-Focused Delivery",
    desc: "Shipping software that solves real problems and drives business value.",
  },
];

const About = () => {
  return (
    <div>
  
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Serif+Display:ital@0;1&display=swap');

        .about-page { font-family: 'DM Sans', sans-serif; max-width: 900px; margin: 0 auto; padding: 3rem 1.5rem 5rem; }

        /* ── Section label ── */
        .about-label { display: flex; align-items: center; gap: 12px; margin-bottom: 2.5rem; }
        .about-label h1 { font-family: 'DM Serif Display', serif; font-size: clamp(2rem, 5vw, 3rem); font-weight: 400; white-space: nowrap; }
        .about-label-line { flex: 1; height: 0.5px; background: #e5e7eb; }

        /* ── Main grid ── */
        .about-grid { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 3rem; align-items: start; }
        @media (max-width: 720px) { .about-grid { grid-template-columns: 1fr; } }

        /* ── Photo column ── */
        .photo-col { display: flex; flex-direction: column; gap: 1rem; }
        .photo-wrap { position: relative; border-radius: 12px; overflow: hidden; border: 1px solid #e5e7eb; }
        .photo-wrap img { width: 100%; height: auto; display: block; }
        .photo-badge { display: flex; align-items: center; gap: 8px; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 0.75rem 1rem; }
        .badge-dot { width: 8px; height: 8px; border-radius: 50%; background: #16a34a; flex-shrink: 0; box-shadow: 0 0 0 3px #dcfce7; }
        .badge-text { font-size: 0.8rem; font-weight: 500; color: #374151; }
        .badge-sub { font-size: 0.75rem; color: #9ca3af; display: block; }

        /* ── Stats row ── */
        .stats-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
        .stat-card { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 10px; padding: 0.85rem 1rem; }
        .stat-value { font-family: 'DM Serif Display', serif; font-size: 1.6rem; line-height: 1; }
        .stat-label { font-size: 0.72rem; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.06em; margin-top: 3px; }

        /* ── Bio column ── */
        .bio-col { display: flex; flex-direction: column; gap: 1.5rem; }
        .bio-text { font-size: 1rem; line-height: 1.8; color: #4b5563; font-weight: 300; }
        .bio-text strong { font-weight: 500; color: #111827; }

        /* ── Divider ── */
        .bio-divider { height: 0.5px; background: #f3f4f6; }

        /* ── Focus grid ── */
        .focus-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        @media (max-width: 480px) { .focus-grid { grid-template-columns: 1fr; } }
        .focus-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1rem 1.1rem; display: flex; flex-direction: column; gap: 0.4rem; }
        .focus-icon { color: #374151; margin-bottom: 0.2rem; }
        .focus-title { font-size: 0.875rem; font-weight: 500; color: #111827; }
        .focus-desc { font-size: 0.78rem; color: #9ca3af; line-height: 1.5; font-weight: 300; }

        /* ── CTA row ── */
        .cta-row { display: flex; gap: 10px; flex-wrap: wrap; }
        .cta-primary { display: inline-flex; align-items: center; gap: 7px; padding: 9px 20px; border-radius: 99px; background: #111827; color: #ffffff; font-size: 13px; font-weight: 500; text-decoration: none; transition: opacity 0.15s; }
        .cta-primary:hover { opacity: 0.85; }
        .cta-secondary { display: inline-flex; align-items: center; gap: 7px; padding: 9px 20px; border-radius: 99px; border: 1px solid #e5e7eb; color: #374151; font-size: 13px; font-weight: 500; text-decoration: none; transition: background 0.15s; }
        .cta-secondary:hover { background: #f9fafb; }

        /* ── Dark mode overrides ── */
        .dark .about-label-line { background: rgba(255,255,255,0.1); }
        .dark .photo-wrap { border-color: rgba(255,255,255,0.1); }
        .dark .photo-badge { background: #1a202c; border-color: rgba(255,255,255,0.1); }
        .dark .badge-text { color: #f9fafb; }
        .dark .badge-sub { color: #9ca3af; }
        .dark .stat-card { background: rgba(255,255,255,0.03); border-color: rgba(255,255,255,0.08); }
        .dark .stat-value { color: #f9fafb; }
        .dark .stat-label { color: #71717a; }
        .dark .bio-text { color: #d1d5db; }
        .dark .bio-text strong { color: #ffffff; }
        .dark .bio-divider { background: rgba(255,255,255,0.08); }
        .dark .focus-card { background: rgba(255,255,255,0.03); border-color: rgba(255,255,255,0.08); }
        .dark .focus-icon { color: #d1d5db; }
        .dark .focus-title { color: #f9fafb; }
        .dark .focus-desc { color: #9ca3af; }
        .dark .cta-secondary { border-color: rgba(255,255,255,0.12); color: #d1d5db; }
        .dark .cta-secondary:hover { background: rgba(255,255,255,0.05); }
      `}</style>

      <div className="about-page">

        <div className="about-label">
          <h1>About me</h1>
          <div className="about-label-line" />
        </div>

        <div className="about-grid">

          {/* ── Left column: photo + stats ── */}
          <div className="photo-col">
            <div className="photo-wrap">
              <Image
                src={myself}
                alt="Khairul Islam"
                width={800}
                height={1000}
                style={{ objectFit: "cover" }}
                priority
              />
            </div>

            <div className="photo-badge">
              <div className="badge-dot" />
              <div>
                <span className="badge-text">Available for work</span>
                <span className="badge-sub">Dhaka, Bangladesh · GMT+6</span>
              </div>
            </div>

            <div className="stats-row">
              {stats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column: bio + focus ── */}
          <div className="bio-col">
            <p className="bio-text">
              Hi, I&apos;m <strong>Khairul Islam</strong> — an{" "}
              <strong>AI Engineer</strong> from Dhaka, Bangladesh. Alongside my work in AI,
              I have a growing interest in <strong>Full-Stack Development</strong> and
              enjoy building modern web applications that combine intelligent features with
              great user experiences.
            </p>

            <p className="bio-text">
              I currently work at <strong>SparkTech Agency</strong>, where I
              deliver scalable web platforms and AI-powered client solutions. I
              enjoy solving product problems end-to-end and am always looking for
              opportunities where I can ship meaningful software and keep growing.
            </p>

            <p className="bio-text">
              I completed my BSc in{" "}
              <strong>Computer Science & Engineering</strong> at East West
              University with a CGPA of 3.48, and hold certifications from
              Frontend Masters in Node.js and Next.js.
            </p>

            <div className="bio-divider" />

            <div>
              <p style={{ fontSize: "0.78rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.07em", color: "#9ca3af", marginBottom: "0.75rem" }}>
                What I focus on
              </p>
              <div className="focus-grid">
                {focuses.map((f) => (
                  <div className="focus-card" key={f.title}>
                    <div className="focus-icon">{f.icon}</div>
                    <div className="focus-title">{f.title}</div>
                    <div className="focus-desc">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cta-row">
              <a
                className="cta-primary"
                href="mailto:khairul@example.com"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Get in touch
              </a>
              <a
                className="cta-secondary"
                href="https://github.com/Khairul-2000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default About;