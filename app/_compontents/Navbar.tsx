"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MdDarkMode, MdOutlineWbSunny } from "react-icons/md";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/about.pdf", external: true },
];

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=DM+Serif+Display:ital@1&display=swap');

        .navbar-outer {
          display: flex;
          justify-content: center;
          padding: 1.5rem 1rem 0;
          position: sticky;
          top: 0;
          z-index: 50;
          pointer-events: none;
        }

        .navbar {
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(255,255,255,0.85);
          border: 0.5px solid #e5e7eb;
          border-radius: 99px;
          padding: 5px 5px 5px 6px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
          pointer-events: all;
        }

        .dark .navbar {
          background: rgba(17,24,39,0.85);
          border-color: rgba(255,255,255,0.08);
          box-shadow: 0 1px 3px rgba(0,0,0,0.4);
        }

        .nav-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #111827;
          color: #ffffff;
          font-family: 'DM Serif Display', serif;
          font-style: italic;
          font-size: 0.85rem;
          text-decoration: none;
          flex-shrink: 0;
          transition: opacity 0.15s;
        }
        .nav-logo:hover { opacity: 0.8; }
        .dark .nav-logo { background: #ffffff; color: #111827; }

        .nav-divider {
          width: 0.5px;
          height: 18px;
          background: #e5e7eb;
          margin: 0 2px;
          flex-shrink: 0;
        }
        .dark .nav-divider { background: rgba(255,255,255,0.12); }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          display: block;
          padding: 6px 14px;
          border-radius: 99px;
          font-size: 0.85rem;
          font-weight: 400;
          color: #6b7280;
          text-decoration: none;
          transition: all 0.15s;
          white-space: nowrap;
        }
        .nav-link:hover { color: #111827; background: #f3f4f6; }
        .dark .nav-link:hover { color: #f9fafb; background: rgba(255,255,255,0.08); }

        .nav-link.active {
          color: #111827;
          background: #f3f4f6;
          font-weight: 500;
        }
        .dark .nav-link.active { color: #f9fafb; background: rgba(255,255,255,0.1); }

        .nav-link.resume {
          color: #111827;
          border: 0.5px solid #e5e7eb;
        }
        .dark .nav-link.resume { color: #f9fafb; border-color: rgba(255,255,255,0.12); }
        .nav-link.resume:hover { background: #111827; color: #ffffff; border-color: transparent; }
        .dark .nav-link.resume:hover { background: #ffffff; color: #111827; border-color: transparent; }

        .nav-theme-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 0.5px solid #e5e7eb;
          background: transparent;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.15s;
          flex-shrink: 0;
        }
        .nav-theme-btn:hover { background: #f3f4f6; color: #111827; }
        .dark .nav-theme-btn { border-color: rgba(255,255,255,0.12); color: #9ca3af; }
        .dark .nav-theme-btn:hover { background: rgba(255,255,255,0.08); color: #f9fafb; }
      `}</style>

      <div className="navbar-outer">
        <nav className="navbar">
          <Link href="/" className="nav-logo" aria-label="Home">
            KI
          </Link>

          <div className="nav-divider" />

          <ul className="nav-links">
            {links.map((link) => {
              const isActive = !link.external && pathname === link.href;
              const isResume = link.external;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link${isActive ? " active" : ""}${isResume ? " resume" : ""}`}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="nav-divider" />

          <button
            className="nav-theme-btn"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode
              ? <MdOutlineWbSunny size={16} />
              : <MdDarkMode size={16} />
            }
          </button>
        </nav>
      </div>
    </>
  );
};

export default Navbar;