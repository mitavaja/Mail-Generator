import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Mail, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Blog", to: "/blog" },
  { label: "About Us", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact Us", to: "/contact" }
];

export default function Header() {
  const [openForPath, setOpenForPath] = useState(null);
  const { pathname } = useLocation();
  const menuOpen = openForPath === pathname;

  return (
    <header className="main-navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" aria-label="GetTempMail Home">
          <div className="logo-icon-wrapper">
            <Mail className="logo-icon" size={22} aria-hidden="true" />
          </div>
          <span className="logo-text">
            Get<span className="text-highlight">TempMail</span>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-right">
          <div className="navbar-status" aria-label="Service status">
            <span className="status-dot" aria-hidden="true"></span>
            <span className="status-text">Live Inbox</span>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation-drawer"
          className="mobile-nav-drawer"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "mobile-nav-link-active" : ""}`
              }
              onClick={() => setOpenForPath(null)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
