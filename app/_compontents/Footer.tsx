"use client";

import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";

const socials = [
  {
    label: "X / Twitter",
    href: "https://x.com/ThisIsKhairul",
    icon: <FaXTwitter size={16} />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/khairul-islam-6a0601195/",
    icon: <FaLinkedin size={16} />,
  },
  {
    label: "GitHub",
    href: "https://github.com/Khairul-2000",
    icon: <FaGithub size={16} />,
  },
  {
    label: "Email",
    href: "mailto:kahirulislam135@gmail.com",
    icon: <MdEmail size={16} />,
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=DM+Serif+Display:ital@1&display=swap');

        .footer-wrap {
          font-family: 'DM Sans', sans-serif;
          border-top: 0.5px solid #e5e7eb;
          padding: 2.5rem 1.5rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .footer-left {}

        .footer-name {
          font-family: 'DM Serif Display', serif;
          font-style: italic;
          font-size: 1.1rem;
          font-weight: 400;
          color: #111827;
          margin-bottom: 3px;
        }

        .footer-role {
          font-size: 0.78rem;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .footer-socials {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .footer-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          border: 0.5px solid #e5e7eb;
          color: #6b7280;
          text-decoration: none;
          transition: all 0.15s;
          background: #ffffff;
        }

        .footer-social-link:hover {
          background: #f3f4f6;
          color: #111827;
          border-color: #d1d5db;
        }

        .footer-copy {
          font-size: 0.75rem;
          color: #9ca3af;
          width: 100%;
          text-align: center;
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 0.5px solid #f3f4f6;
        }

        /* ── Dark mode overrides ── */
        .dark .footer-wrap { border-color: rgba(255,255,255,0.1); }
        .dark .footer-name { color: #f9fafb; }
        .dark .footer-role { color: #71717a; }
        .dark .footer-social-link { background: #1a202c; border-color: rgba(255,255,255,0.1); color: #9ca3af; }
        .dark .footer-social-link:hover { background: #2d3748; color: #f9fafb; border-color: rgba(255,255,255,0.2); }
        .dark .footer-copy { border-color: rgba(255,255,255,0.08); color: #71717a; }
      `}</style>

      <footer className="footer-wrap">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-name">Khairul Islam</div>
            <div className="footer-role">Full Stack Developer · AI Engineer</div>
          </div>

          <ul className="footer-socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  className="footer-social-link"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="footer-copy">
          &copy; {year} Khairul Islam. All rights reserved.
        </p>
      </footer>
    </>
  );
};

export default Footer;