"use client";

import Link from "next/link";
import flowmazon from "./images/Photo6.png"


export default function Home() {
  return (
    <div className="portfolio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Serif+Display:ital@0;1&display=swap');

        .portfolio { font-family: 'DM Sans', sans-serif; max-width: 860px; margin: 0 auto; padding: 2rem 1.5rem 4rem; }

        .hero { padding: 3.5rem 0 3rem; border-bottom: 1px solid #e5e7eb; margin-bottom: 3rem; }
        .hero-tag { display: inline-block; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #1d4ed8; background: #eff6ff; padding: 4px 12px; border-radius: 99px; margin-bottom: 1.25rem; }
        .hero h1 { font-family: 'DM Serif Display', serif; font-size: clamp(2.4rem, 6vw, 3.8rem); font-weight: 400; line-height: 1.1; margin-bottom: 1rem; }
        .hero h1 em { font-style: italic; color: #6b7280; }
        .hero p { font-size: 1.05rem; color: #6b7280; max-width: 480px; line-height: 1.7; font-weight: 300; }

        .section { margin-bottom: 3.5rem; }
        .section-label { display: flex; align-items: center; gap: 12px; margin-bottom: 1.75rem; }
        .section-label h2 { font-family: 'DM Serif Display', serif; font-size: 1.6rem; font-weight: 400; white-space: nowrap; }
        .section-label-line { flex: 1; height: 0.5px; background: #e5e7eb; }

        .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1px; background: #e5e7eb; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; }
        .project-card { background: #ffffff; padding: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem; transition: background 0.15s; }
        .project-card:hover { background: #f9fafb; }
        .project-thumb { width: 100%; aspect-ratio: 16/9; background: #f3f4f6; border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center; margin-bottom: 0.25rem; }
        .project-thumb img { width: 100%; height: 100%; object-fit: cover; }
        .project-thumb-placeholder { font-size: 2rem; opacity: 0.35; }
        .project-meta { display: flex; align-items: center; justify-content: space-between; }
        .project-name { font-size: 0.95rem; font-weight: 500; }
        .project-links { display: flex; gap: 8px; }
        .project-link { display: flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 6px; border: 1px solid #e5e7eb; color: #6b7280; text-decoration: none; transition: all 0.15s; }
        .project-link:hover { background: #eff6ff; border-color: transparent; color: #1d4ed8; }
        .project-desc { font-size: 0.82rem; color: #6b7280; line-height: 1.6; font-weight: 300; }
        .project-stack { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 0.25rem; }
        .stack-pill { font-size: 11px; padding: 2px 8px; border-radius: 99px; border: 1px solid #e5e7eb; color: #9ca3af; }

        .edu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
        .edu-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .edu-degree { font-size: 0.75rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.06em; color: #1d4ed8; }
        .edu-inst { font-size: 0.9rem; font-weight: 500; line-height: 1.4; }
        .edu-field { font-size: 0.8rem; color: #6b7280; }
        .edu-result { margin-top: auto; padding-top: 0.75rem; border-top: 1px solid #f3f4f6; display: flex; align-items: baseline; gap: 6px; }
        .edu-score { font-family: 'DM Serif Display', serif; font-size: 1.5rem; }
        .edu-max { font-size: 0.8rem; color: #9ca3af; }

        .skills-section { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem; }
        .skills-intro { font-size: 0.85rem; color: #6b7280; margin-bottom: 1.5rem; max-width: 440px; line-height: 1.6; }
        .skills-groups { display: flex; flex-direction: column; gap: 1rem; }
        .skill-group { display: flex; gap: 1rem; align-items: flex-start; flex-wrap: wrap; }
        .skill-group-label { font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: #9ca3af; min-width: 80px; padding-top: 6px; }
        .skill-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .skill-chip { display: flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 99px; border: 1px solid #e5e7eb; font-size: 13px; color: #374151; background: #f9fafb; }

        .certs-list { display: flex; flex-direction: column; gap: 12px; }
        .cert-item { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 1.25rem 1.5rem; display: flex; align-items: center; gap: 1.25rem; }
        .cert-logo { width: 40px; height: 40px; object-fit: contain; flex-shrink: 0; border-radius: 8px; background: #f3f4f6; padding: 4px; }
        .cert-body { flex: 1; }
        .cert-source { font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.07em; color: #9ca3af; margin-bottom: 3px; }
        .cert-title { font-size: 0.9rem; font-weight: 500; margin-bottom: 2px; }
        .cert-date { font-size: 0.8rem; color: #6b7280; }
        .cert-link { font-size: 12px; color: #1d4ed8; text-decoration: none; padding: 5px 12px; border: 1px solid #bfdbfe; border-radius: 99px; white-space: nowrap; flex-shrink: 0; transition: all 0.15s; }
        .cert-link:hover { background: #eff6ff; }

        @media (max-width: 600px) {
          .cert-item { flex-wrap: wrap; }
          .cert-link { width: 100%; text-align: center; }
          .skill-group { flex-direction: column; gap: 0.5rem; }
        }

        /* ── Dark mode overrides ── */
        .dark .hero { border-color: rgba(255,255,255,0.1); }
        .dark .hero-tag { background: rgba(59, 130, 246, 0.15); color: #60a5fa; }
        .dark .hero h1 em { color: #9ca3af; }
        .dark .hero p { color: #9ca3af; }
        .dark .section-label-line { background: rgba(255,255,255,0.1); }
        .dark .projects-grid { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.1); }
        .dark .project-card { background: #1a202c; }
        .dark .project-card:hover { background: #2d3748; }
        .dark .project-thumb { background: #2d3748; }
        .dark .project-name { color: #f9fafb; }
        .dark .project-link { border-color: rgba(255,255,255,0.1); color: #9ca3af; }
        .dark .project-link:hover { background: rgba(59, 130, 246, 0.1); color: #60a5fa; border-color: transparent; }
        .dark .project-desc { color: #9ca3af; }
        .dark .stack-pill { border-color: rgba(255,255,255,0.1); color: #71717a; }
        .dark .edu-card { background: #1a202c; border-color: rgba(255,255,255,0.1); }
        .dark .edu-degree { color: #60a5fa; }
        .dark .edu-inst { color: #f9fafb; }
        .dark .edu-field { color: #9ca3af; }
        .dark .edu-result { border-color: rgba(255,255,255,0.08); }
        .dark .edu-score { color: #f9fafb; }
        .dark .edu-max { color: #71717a; }
        .dark .skills-section { background: #1a202c; border-color: rgba(255,255,255,0.1); }
        .dark .skills-intro { color: #9ca3af; }
        .dark .skill-group-label { color: #71717a; }
        .dark .skill-chip { background: #2d3748; border-color: rgba(255,255,255,0.1); color: #d1d5db; }
        .dark .cert-item { background: #1a202c; border-color: rgba(255,255,255,0.1); }
        .dark .cert-logo { background: #2d3748; }
        .dark .cert-title { color: #f9fafb; }
        .dark .cert-date { color: #9ca3af; }
        .dark .cert-link { border-color: #3b82f6; color: #60a5fa; }
        .dark .cert-link:hover { background: rgba(59, 130, 246, 0.1); }
      `}</style>

      {/* Hero */}
      <div className="hero">
        <div className="hero-tag">Available for work</div>
        <h1>Hey, I&apos;m <em>Khairul</em></h1>
        <p>
          Full-stack developer from Bangladesh. I build thoughtful, performant
          things for the web — from polished UIs to robust server-side systems.
        </p>
      </div>

      {/* Projects */}
      <div className="section">
        <div className="section-label">
          <h2>Projects</h2>
          <div className="section-label-line" />
        </div>
        <div className="projects-grid">
          {[
            {
              emoji: "📋",
              name: "OrganizeMe",
              desc: "A secure full-stack to-do app with JWT authentication, built on React (Vite) and Express.js.",
              stack: ["React", "Express.js", "JWT", "Vite"],
              github: "https://github.com/Khairul-2000/OrganizeMe",
              live: "https://organize-me-khairul-islams-projects-c9bdf592.vercel.app/",
            },
            {
              emoji: "🛒",
              name: "Flowmazon",
              desc: "Full-featured e-commerce platform with a modern, responsive shopping experience.",
              stack: ["Next.js", "Tailwind", "Prisma"],
              github: "https://github.com/Khairul-2000/Flowmazon",
              live: "https://flowmazon-black.vercel.app/",
            },
            {
              emoji: "🍵",
              name: "Tea Station",
              desc: "A sleek tea shop landing page using modern CSS layout with Flexbox and Grid.",
              stack: ["HTML", "CSS", "Flexbox"],
              github: "https://github.com/Khairul-2000/Tea-Station",
              live: "https://fabulous-caramel-876aba.netlify.app/",
            },
            {
              emoji: "🐾",
              name: "Pet Grooming",
              desc: "Next.js pet grooming service page with smooth animations using Tailwind and Motion.",
              stack: ["Next.js", "Tailwind", "Motion"],
              github: "https://github.com/Khairul-2000/PetGrooming",
              live: "https://pet-grooming-peach.vercel.app/",
            },
            {
              emoji: "🗺️",
              name: "Back Roads",
              desc: "A travel agency website showcasing Flexbox and Grid layout techniques.",
              stack: ["HTML", "CSS", "Grid"],
              github: "https://github.com/Khairul-2000/Back-Roads",
              live: "https://back-roads-webapp.netlify.app/",
            },
          ].map((project) => (
            <div className="project-card" key={project.name}>
              <div className="project-thumb">
                <span className="project-thumb-placeholder">{project.emoji}</span>
              </div>
              <div className="project-meta">
                <span className="project-name">{project.name}</span>
                <div className="project-links">
                  <Link className="project-link" href={project.github} target="_blank" title="GitHub">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </Link>
                  <Link className="project-link" href={project.live} target="_blank" title="Live demo">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </Link>
                </div>
              </div>
              <p className="project-desc">{project.desc}</p>
              <div className="project-stack">
                {project.stack.map((s) => (
                  <span className="stack-pill" key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="section">
        <div className="section-label">
          <h2>Education</h2>
          <div className="section-label-line" />
        </div>
        <div className="edu-grid">
          {[
            {
              degree: "Bachelor's",
              institution: "East West University",
              field: "Computer Science & Engineering",
              score: "3.48",
              max: "4.0 CGPA",
            },
            {
              degree: "HSC",
              institution: "Dr. Mahbubur Rahman Mollah College",
              field: "Higher Secondary Certificate",
              score: "5.0",
              max: "5.0 GPA",
            },
            {
              degree: "SSC",
              institution: "Motijheel Model High School",
              field: "Secondary School Certificate",
              score: "5.0",
              max: "5.0 GPA",
            },
          ].map((edu) => (
            <div className="edu-card" key={edu.degree}>
              <div className="edu-degree">{edu.degree}</div>
              <div className="edu-inst">{edu.institution}</div>
              <div className="edu-field">{edu.field}</div>
              <div className="edu-result">
                <span className="edu-score">{edu.score}</span>
                <span className="edu-max">/ {edu.max}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="section">
        <div className="section-label">
          <h2>Skills</h2>
          <div className="section-label-line" />
        </div>
        <div className="skills-section">
          <p className="skills-intro">
            Picked up through university coursework and platforms like Frontend
            Masters and Udemy.
          </p>
          <div className="skills-groups">
            {[
              {
                label: "Frontend",
                chips: ["HTML", "CSS", "React", "TypeScript", "Next.js", "Tailwind"],
              },
              {
                label: "Backend",
                chips: ["Node.js", "Express.js", "MongoDB", "Prisma"],
              },
              {
                label: "Languages",
                chips: ["Java", "Python", "C", "C++"],
              },
            ].map((group) => (
              <div className="skill-group" key={group.label}>
                <span className="skill-group-label">{group.label}</span>
                <div className="skill-chips">
                  {group.chips.map((chip) => (
                    <span className="skill-chip" key={chip}>{chip}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="section">
        <div className="section-label">
          <h2>Certifications</h2>
          <div className="section-label-line" />
        </div>
        <div className="certs-list">
          {[
            {
              title: "API Design in Node.js, v4",
              date: "Issued October 2024",
              url: "https://static.frontendmasters.com/ud/c/c8c76b262a/AYUIUpryxz/api-design-nodejs-v4.pdf",
            },
            {
              title: "Introduction to Next.js 13, v3",
              date: "Issued October 2024",
              url: "https://static.frontendmasters.com/ud/c/c8c76b262a/IUcTZCIWvj/next-js-v3.pdf",
            },
            {
              title: "Introduction to Node.js, v3",
              date: "Issued September 2024",
              url: "https://static.frontendmasters.com/ud/c/c8c76b262a/ehyaBEyiou/node-js-v3.pdf",
            },
          ].map((cert) => (
            <div className="cert-item" key={cert.title}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="cert-logo"
                src="https://frontendmasters.com/static-assets/core/m-transparent.webp"
                alt="Frontend Masters"
              />
              <div className="cert-body">
                <div className="cert-source">Frontend Masters</div>
                <div className="cert-title">{cert.title}</div>
                <div className="cert-date">{cert.date}</div>
              </div>
              <Link className="cert-link" href={cert.url} target="_blank">
                View credential
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}