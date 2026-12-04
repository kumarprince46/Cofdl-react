import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './EquipmentCategoryCard.css';

/**
 * One card in "Explore Equipment Categories".
 * The whole card is clickable (the "View Models" link is stretched over it),
 * which gives phones a big tap target; the button still shows as the visible cue.
 */
const EquipmentCategoryCard = ({ title, description, image, imageAlt, link, ctaLabel }) => (
    <article className="equip-card">
        <div className="equip-card-img">
            <img src={image} alt={imageAlt || ''} loading="lazy" decoding="async" />
        </div>

        <div className="equip-card-body">
            <h3 className="equip-card-title">{title}</h3>
            <p className="equip-card-text">{description}</p>

            <Link to={link} className="equip-card-btn">
                {ctaLabel}
                {/* announce "View Models – Excavators" instead of five identical links */}
                <span className="visually-hidden"> – {title}</span>
                <FiArrowRight aria-hidden="true" />
            </Link>
        </div>
    </article>
);

export default EquipmentCategoryCard;