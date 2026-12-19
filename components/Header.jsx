"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { menu, phoneLink, serviceDetails } from "../data/site";
import BrandLogo from "./BrandLogo";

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
                    {hi} <em className="nav-caret">▾</em>
                  </span>
                  <small>{en}</small>
                </button>
                <div className="nav-dropdown-menu" role="menu">
                  {serviceDetails.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="nav-dropdown-item"
                      role="menuitem"
                      onClick={closeAll}
                    >
                      <span className="nav-dropdown-icon">{s.icon}</span>
                      <span>
                        <b>{s.hi}</b>
                        <small>{s.en}</small>
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="nav-dropdown-all"
                    role="menuitem"
                    onClick={closeAll}
                  >
                    सभी सेवाएं देखें • View All Services →
                  </Link>
                </div>
              </div>
            ) : (
              <Link key={id} href={`/#${id}`} onClick={closeAll}>
                <span>{hi}</span>
                <small>{en}</small>
              </Link>
            )
          )}
        </nav>
        <a className="talk-button" href={phoneLink}>
          <span>☎</span>
          <span>
            हमसे बात करें<small>Talk To Us</small>
          </span>
        </a>
      </div>
    </header>
  );
}
