import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { EQUIPMENT_SECTION } from '../../constants';
import './EquipmentCard.css';

const EquipmentCard = () => {
    const { label, title, description, cards } = EQUIPMENT_SECTION;

    return (
        <section className="equipment-section section-padding">
            <div className="container">
                {/* Section Header */}
                <div className="text-center mb-5">
                    <p className="section-label">
                        <span className="section-accent"></span>
                        {label}
                        <span className="section-accent"></span>
                    </p>
                    <h2 className="section-title">{title}</h2>
                    <p className="section-desc mx-auto">{description}</p>
                </div>

                {/* Cards Row */}
                <div className="row g-4">
                    {cards.map((card) => (
                        <div className="col-md-6 col-lg-4" key={card.id}>
                            <div className="equipment-card h-100">
                                {/* Card Image */}
                                <div className="equipment-card-img">
                                    <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
                                </div>

                                {/* Card Body */}
                                <div className="equipment-card-body">
                                    {/* Icon + Title */}
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <span className="equipment-card-icon">{card.icon}</span>
                                        <h3 className="equipment-card-title mb-0">{card.title}</h3>
                                    </div>

                                    <p className="equipment-card-desc">{card.description}</p>

                                    <Link to={card.link} className="equipment-card-link">
                                        {card.linkText} <FiArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EquipmentCard;
