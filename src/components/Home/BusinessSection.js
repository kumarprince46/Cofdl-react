import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { BUSINESS_SECTION } from "../../constants";
import './BusinessSection.css';

const BusinessSection = ({
    image = BUSINESS_SECTION.image,
    imageAlt = BUSINESS_SECTION.imageAlt,
    ctaHref = BUSINESS_SECTION.ctaHref,
}) => {
    const { eyebrow, title, text, ctaLabel, points } = BUSINESS_SECTION;

    return (
        <section className="business-section" aria-labelledby="business-heading">
            <div className="container-fluid p-0">
                <div className="row g-0 align-items-stretch">
                    {/* ── Left: image with diagonal edge ── */}
                    <div className="col-lg-5">
                        <div className="business-image-wrap">
                            <img src={image} alt={imageAlt} className="business-image" loading="lazy" decoding="async" />
                        </div>
                    </div>

                    {/* ── Right: content ── */}
                    <div className="col-lg-7">
                        <div className="business-content">
                            <div className="row g-4 align-items-center">
                                {/* Text + list */}
                                <div className="col-xl-8">
                                    <p className="business-eyebrow">
                                        <span className="section-accent" aria-hidden="true" />
                                        {eyebrow}
                                    </p>

                                    <h2 id="business-heading" className="business-title">
                                        {title}
                                    </h2>

                                    <p className="business-text">{text}</p>

                                    <ul className="business-list">
                                        {points.map((item) => (
                                            <li key={item.id} className="business-list-item">
                                                <span className="business-list-icon" aria-hidden="true">
                                                    {item.icon}
                                                </span>
                                                <span>{item.label}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Divider + CTA */}
                                <div className="col-xl-4">
                                    <div className="business-cta">
                                        <a href={ctaHref} className="btn-primary-custom">
                                            {ctaLabel}
                                            <FiArrowRight aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BusinessSection;
