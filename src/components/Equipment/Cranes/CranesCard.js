import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { CRANE_CARD, CRANE_SPEC_ICONS } from "../../../constants";
import "./CraneCard.css";

const CraneCard = ({ crane, view = "grid" }) => {
    const { brand, brandLogo, name, type, image, specs, detailsHref, quoteHref } = crane;

    return (
        <article className={`card-custom crane-card${view === "list" ? " crane-card--list" : ""}`}>
            {/* Image */}
            <div className="crane-card-media">
                <img src={image} alt={name} className="crane-card-img" loading="lazy" />
            </div>

            {/* Body */}
            <div className="crane-card-body">
                <img src={brandLogo} alt={brand} className="crane-card-brand" loading="lazy" />

                <h3 className="crane-card-title">{name}</h3>
                <p className="crane-card-type">{type}</p>

                <ul className="crane-card-specs">
                    {specs.map((spec) => (
                        <li key={spec.label} className="crane-card-spec">
                            <span className="crane-card-spec-icon" aria-hidden="true">
                                {CRANE_SPEC_ICONS[spec.type]}
                            </span>
                            <span>
                                {spec.label}: <strong>{spec.value}</strong>
                            </span>
                        </li>
                    ))}
                </ul>

                <div className="crane-card-actions">
                    <a href={quoteHref} className="btn-primary-custom crane-btn">
                        {CRANE_CARD.quoteLabel}
                        <FiArrowRight aria-hidden="true" />
                    </a>
                    <a href={detailsHref} className="btn-secondary-custom crane-btn">
                        {CRANE_CARD.detailsLabel}
                    </a>
                </div>
            </div>
        </article>
    );
};

export default CraneCard;