import React, { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { FOOTER, ROUTES } from "../../constants";
import "./Footer.css";

const Footer = ({ logo = FOOTER.logo, logoAlt = FOOTER.logoAlt }) => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("");

    const handleSubscribe = (e) => {
        e.preventDefault();
        // TODO: replace with your API call
        setStatus(FOOTER.subscribe.successMessage);
        setEmail("");
    };

    return (
        <footer className="site-footer section-dark section-padding-sm">
            <div className="container">
                <div className="row g-4 g-xl-5">
                    {/* ── Brand ── */}
                    <div className="col-lg-4">
                        <div className="footer-brand">
                            <a href={ROUTES.home} aria-label={FOOTER.homeLabel}>
                                <img src={logo} alt={logoAlt} className="footer-logo" />
                            </a>
                            <p className="footer-brand-text">{FOOTER.description}</p>
                        </div>
                    </div>

                    {/* ── Link columns ── */}
                    <div className="col-lg-5">
                        <div className="row g-4">
                            {FOOTER.columns.map((col) => (
                                <div className="col-6 col-md-4" key={col.title}>
                                    <h4 className="footer-heading">{col.title}</h4>
                                    <ul className="footer-links">
                                        {col.links.map((link) => (
                                            <li key={link.label}>
                                                <a href={link.href} className="footer-link">
                                                    {link.label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Subscribe ── */}
                    <div className="col-lg-3">
                        <h4 className="footer-heading">{FOOTER.subscribe.heading}</h4>
                        <form className="footer-subscribe" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                className="footer-input"
                                placeholder={FOOTER.subscribe.placeholder}
                                aria-label={FOOTER.subscribe.inputLabel}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <button
                                type="submit"
                                className="btn-primary-custom footer-subscribe-btn"
                                aria-label={FOOTER.subscribe.buttonLabel}
                            >
                                <FiArrowRight aria-hidden="true" />
                            </button>
                        </form>
                        {status && (
                            <p className="footer-status" role="status">
                                {status}
                            </p>
                        )}
                    </div>
                </div>

                {/* ── Bottom bar ── */}
                <div className="footer-bottom">
                    <p className="footer-copy">
                        © {new Date().getFullYear()} {FOOTER.copyright}
                    </p>
                    <ul className="footer-legal">
                        {FOOTER.legalLinks.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} className="footer-link">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;