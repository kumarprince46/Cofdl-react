import React, { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ROUTES, SITE, HEADER, NAV_ITEMS } from '../../constants';
import './header.css';

const Header = () => {
  const { pathname } = useLocation();
  const menuRef = useRef(null);
  const togglerRef = useRef(null);

  // Mobile / tablet: close the collapsed menu after navigating. React Router changes the
  // page without a reload, so Bootstrap's collapse would otherwise stay open.
  useEffect(() => {
    if (menuRef.current?.classList.contains('show')) {
      togglerRef.current?.click();
    }
  }, [pathname]);

  return (
    <header className="site-header">

      {/* ── Top Bar ── */}
      <div className="top-bar py-1">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <p className="top-bar-text mb-0 d-none d-lg-block">
              {HEADER.topBarText}
            </p>
            <div className="top-bar-actions d-flex align-items-center mx-auto mx-lg-0">
              <div className="language-selector d-flex align-items-center gap-1">
                <span>{HEADER.languageIcon}</span>
                <span>{HEADER.language}</span>
                <span className="dropdown-arrow">▾</span>
              </div>
              {HEADER.topBarLinks.map((link) => (
                <React.Fragment key={link.to}>
                  <span className="top-bar-divider">|</span>
                  <Link to={link.to} className="top-bar-link">{link.label}</Link>
                </React.Fragment>
              ))}
              <span className="top-bar-divider">|</span>
              <div className="dropdown">
                <button
                  type="button"
                  className="top-bar-link dropdown-toggle border-0 bg-transparent"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {HEADER.loginLabel}
                </button>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-custom">
                  {HEADER.loginMenu.map((item) => (
                    <li key={item.label}><Link className="dropdown-item" to={item.to}>{item.label}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav className="navbar navbar-expand-xl navbar-light bg-white main-nav sticky-top">
        <div className="container">

          {/* Logo */}
          <Link className="navbar-brand d-flex align-items-center gap-2" to={ROUTES.home}>
            <span className="logo-circle">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <circle cx="15" cy="15" r="14" stroke="#E8A824" strokeWidth="2" />
                <path d="M8 15 C8 10, 15 6, 22 10 C22 10, 18 8, 15 10 C12 12, 10 15, 15 18 C20 21, 22 15, 22 15 C22 20, 15 24, 8 20 C8 20, 12 22, 15 20 C18 18, 20 15, 15 12 C10 9, 8 15, 8 15Z" fill="#E8A824" />
              </svg>
            </span>
            <div className="d-flex flex-column lh-1">
              <span className="logo-name fw-bold">{SITE.name}</span>
              <span className="logo-tagline">{SITE.tagline}</span>
            </div>
          </Link>

          {/* Hamburger */}
          <button
            ref={togglerRef}
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label={HEADER.toggleLabel}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Links */}
          <div className="collapse navbar-collapse" id="mainNavbar" ref={menuRef}>
            <ul className="navbar-nav mx-auto mb-2 mb-xl-0">

              {NAV_ITEMS.map((item) =>
                item.children ? (
                  /* Dropdown */
                  <li className="nav-item dropdown" key={item.label}>
                    <a
                      className="nav-link dropdown-toggle"
                      href="#!"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      {item.label}
                    </a>
                    <ul className="dropdown-menu dropdown-menu-custom">
                      {item.children.map((child) => (
                        <React.Fragment key={child.to}>
                          {child.dividerBefore && (
                            <li><hr className="dropdown-divider" /></li>
                          )}
                          <li><Link className="dropdown-item" to={child.to}>{child.label}</Link></li>
                        </React.Fragment>
                      ))}
                    </ul>
                  </li>
                ) : (
                  /* Plain link */
                  <li className="nav-item" key={item.to}>
                    <NavLink
                      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                      to={item.to}
                      end={item.end}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>

            {/* Right Actions */}
            <div className="d-flex align-items-center gap-3">
              <button className="btn search-btn p-1" aria-label={HEADER.searchLabel}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
              <Link to={HEADER.cta.to} className="btn btn-quote d-none d-xl-inline-flex">
                {HEADER.cta.label} <span>→</span>
              </Link>
              {/* Mobile CTA */}
              <Link to={HEADER.cta.to} className="btn btn-quote d-xl-none w-100 justify-content-center mt-2">
                {HEADER.cta.label} <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
