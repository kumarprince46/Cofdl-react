import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { CRANE_CARD, CRANE_SPEC_ICONS } from "../../../constants";
import { cardSpecs, equipmentImage, equipmentPath, quotePath, specText } from "../../../utils/catalog";
import "./CraneCard.css";

// Pick an icon from the spec label ("Max Lifting Capacity" -> capacity icon).
const iconFor = (label = "") => {
    const l = label.toLowerCase();
    if (l.includes("capacity")) return CRANE_SPEC_ICONS.capacity;
    if (l.includes("boom") || l.includes("length")) return CRANE_SPEC_ICONS.boom;
    if (l.includes("power") || l.includes("engine")) return CRANE_SPEC_ICONS.power;
    if (l.includes("weight")) return CRANE_SPEC_ICONS.weight;
    return null;
};

// One equipment record from GET /v1/public/equipment.
const CraneCard = ({ item, view = "grid" }) => {
    const brand = item.manufacturer;

    return (
        <article className={`card-custom crane-card${view === "list" ? " crane-card--list" : ""}`}>
            <div className="crane-card-media">
                <img src={equipmentImage(item)} alt={item.name} className="crane-card-img" loading="lazy" />
            </div>

            <div className="crane-card-body">
                {brand?.logo ? (
                    <img src={brand.logo} alt={brand.name} className="crane-card-brand" loading="lazy" />
                ) : (
                    brand && <p className="crane-card-type fw-semibold mb-1">{brand.name}</p>
                )}

                <h3 className="crane-card-title">{item.name}</h3>
                <p className="crane-card-type">{item.type || item.category?.name}</p>

                <ul className="crane-card-specs">
                    {cardSpecs(item).map((spec) => (
                        <li key={spec.label} className="crane-card-spec">
                            <span className="crane-card-spec-icon" aria-hidden="true">{iconFor(spec.label)}</span>
                            <span>{spec.label}: <strong>{specText(spec)}</strong></span>
                        </li>
                    ))}
                </ul>

                <div className="crane-card-actions">
                    <Link to={quotePath(item)} className="btn-primary-custom crane-btn">
                        {CRANE_CARD.quoteLabel}
                        <FiArrowRight aria-hidden="true" />
                    </Link>
                    <Link to={equipmentPath(item)} className="btn-secondary-custom crane-btn">
                        {CRANE_CARD.detailsLabel}
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default CraneCard;
