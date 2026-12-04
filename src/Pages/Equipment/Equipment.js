import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiChevronRight, FiSearch, FiArrowRight } from 'react-icons/fi';
import { EQUIPMENT_PAGE, ROUTES } from '../../constants';
import EquipmentCategoryCard from '../../components/Equipment/EquipmentCategoryCard';
import './Equipment.css';

/**
 * /equipment — landing page for all equipment categories.
 * All copy, links and images come from EQUIPMENT_PAGE in constants.js.
 *
 * `onSearch(query)` is called with the trimmed text when the search form is
 * submitted — hook it up to your search / listing page.
 */
const Equipment = ({ onSearch }) => {
  const {
    breadcrumbLabel,
    breadcrumbs,
    title,
    description,
    heroImage,
    search,
    features,
    categoriesTitle,
    categories,
    cardCta,
    compare,
  } = EQUIPMENT_PAGE;

  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    onSearch?.(q);
    navigate(q ? `${ROUTES.equipmentAll}?keyword=${encodeURIComponent(q)}` : ROUTES.equipmentAll);
  };

  return (
    <main className="equipment-page">

      {/* ───────────── Hero ───────────── */}
      <section className="equip-hero" aria-labelledby="equip-title">
        <img className="equip-hero-img" src={heroImage} alt="" />
        <div className="equip-hero-overlay" aria-hidden="true"></div>

        <div className="container equip-hero-inner">
          {/* Breadcrumb */}
          <nav className="equip-breadcrumb" aria-label={breadcrumbLabel}>
            <ol>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label}>
                    {isLast || !crumb.href ? (
                      <span aria-current="page">{crumb.label}</span>
                    ) : (
                      <>
                        <Link to={crumb.href}>{crumb.label}</Link>
                        <FiChevronRight className="equip-crumb-sep" aria-hidden="true" />
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <h1 id="equip-title" className="equip-title">{title}</h1>
          <p className="equip-hero-text">{description}</p>

          {/* Search */}
          <form className="equip-search" role="search" onSubmit={handleSearch}>
            <FiSearch className="equip-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="equip-search-input"
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={search.placeholder}
              aria-label={search.label}
              autoComplete="off"
            />
            <button type="submit" className="equip-search-btn">
              <span className="equip-search-btn-text">{search.button}</span>
              <FiSearch className="equip-search-btn-icon" aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {/* ───────────── Feature strip ───────────── */}
      <section className="equip-features">
        <ul className="container equip-features-list">
          {features.map((item) => (
            <li key={item.id} className="equip-feature">
              <span className="equip-feature-icon" aria-hidden="true">{item.icon}</span>
              <div>
                <p className="equip-feature-title">{item.title}</p>
                <p className="equip-feature-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────────── Categories ───────────── */}
      <section className="equip-categories" aria-labelledby="equip-categories-title">
        <div className="container">
          <h2 id="equip-categories-title" className="equip-section-title">
            {categoriesTitle}
          </h2>

          <div className="equip-grid">
            {categories.map((cat) => (
              <EquipmentCategoryCard
                key={cat.id}
                title={cat.title}
                description={cat.description}
                image={cat.image}
                imageAlt={cat.imageAlt}
                link={cat.link}
                ctaLabel={cardCta}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Compare banner ───────────── */}
      <section className="equip-compare-section" aria-labelledby="equip-compare-title">
        <div className="container">
          <div className="equip-compare">
            <img
              className="equip-compare-img"
              src={compare.image}
              alt=""
              loading="lazy"
              decoding="async"
            />

            <div className="equip-compare-body">
              <span className="equip-compare-icon" aria-hidden="true">{compare.icon}</span>
              <div>
                <h2 id="equip-compare-title" className="equip-compare-title">{compare.title}</h2>
                <p className="equip-compare-text">{compare.description}</p>
              </div>
            </div>

            <Link to={compare.cta.to} className="equip-compare-btn">
              {compare.cta.label} <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Equipment;