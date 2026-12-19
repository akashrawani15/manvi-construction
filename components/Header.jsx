"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { menu, phoneLink, serviceDetails } from "../data/site";
import BrandLogo from "./BrandLogo";

const topSlugs = ["interior-design", "exterior-design", "floor-design"];
const dropdownServices = [
  ...topSlugs.map((slug) => serviceDetails.find((s) => s.slug === slug)).filter(Boolean),
  ...serviceDetails.filter((s) => !topSlugs.includes(s.slug)),
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeAll = () => {
    setServicesOpen(false);
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="wrap header-inner">
        <BrandLogo />
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? "×" : "☰"}
        </button>
        <nav className={open ? "nav open" : "nav"}>
          {menu.map(([hi, en, id]) =>
            id === "services" ? (
              <div
                key={id}
                ref={dropdownRef}
                className={`nav-dropdown${servicesOpen ? " open" : ""}`}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  className="nav-dropdown-trigger"
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  onClick={() => setServicesOpen((prev) => !prev)}
                >
                  <span>
                    {en} <em className="nav-caret">▾</em>
                  </span>
                  <small>{hi}</small>
                </button>
                <div className="nav-dropdown-menu" role="menu">
                  {dropdownServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="nav-dropdown-item"
                      role="menuitem"
                      onClick={closeAll}
                    >
                      <span className="nav-dropdown-icon">{s.icon}</span>
                      <span>
                        <b>{s.en}</b>
                        <small>{s.hi}</small>
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="nav-dropdown-all"
                    role="menuitem"
                    onClick={closeAll}
                  >
                    View All Services • सभी सेवाएं देखें →
                  </Link>
                </div>
              </div>
            ) : (
              <Link key={id} href={id === "contact" ? "/contact" : `/#${id}`} onClick={closeAll}>
                <span>{en}</span>
                <small>{hi}</small>
              </Link>
            )
          )}
        </nav>
        <a className="talk-button" href={phoneLink}>
          <span>☎</span>
          <span>Talk To Us</span>
        </a>
      </div>
    </header>
  );
}
