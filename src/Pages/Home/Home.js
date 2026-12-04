import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_HERO, GLOBAL_HUB } from '../../constants';
import EquipmentCard from '../../components/Home/EquipmentCard';
import FeactureCard from '../../components/Home/FeactureCard';
import BusinessSection from '../../components/Home/BusinessSection';
import StatItem from '../../components/Home/StatItem';
import './index.css';

const Home = () => {
  const { title } = HOME_HERO;

  return (
    <main>

      {/* ── Hero Banner ── */}
      <section className="hero-banner">
        <div className="hero-bg">
          <img
            src={HOME_HERO.image}
            alt={HOME_HERO.imageAlt}
            className="hero-bg-img"
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="container position-relative h-100">
          <div className="row align-items-center h-100">
            <div className="col-lg-7 col-xl-6">
              <div className="hero-content">
                <p className="hero-subtitle mb-2">
                  {HOME_HERO.subtitle}
                </p>
                <h1 className="hero-title">
                  {title.line1}{' '}
                  <br className="d-none d-md-block" />
                  {title.line2} <span className="text-highlight">{title.highlight}</span>
                </h1>
                <p className="hero-description mt-3">
                  {HOME_HERO.description}
                </p>

                {/* CTA Buttons */}
                <div className="hero-buttons d-flex flex-wrap gap-3 mt-4">
                  <Link to={HOME_HERO.primaryCta.to} className="btn-hero-primary">
                    {HOME_HERO.primaryCta.label} <span>→</span>
                  </Link>
                  <Link to={HOME_HERO.secondaryCta.to} className="btn-hero-secondary">
                    {HOME_HERO.secondaryCta.label}
                  </Link>
                </div>

                {/* Feature Badges */}
                <div className="hero-features d-flex flex-wrap gap-4 mt-4 pt-2">
                  {HOME_HERO.features.map((feature) => (
                    <div className="hero-feature d-flex align-items-center gap-2" key={feature.id}>
                      <span className="hero-feature-icon">{feature.icon}</span>
                      <span className="hero-feature-text">
                        {feature.lines.map((line, i) => (
                          <React.Fragment key={line}>
                            {i > 0 && <br />}
                            {line}
                          </React.Fragment>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Explore Our Industries ── */}
      <EquipmentCard />

      {/* ── Global Equipment Intelligence Hub ── */}
      <section className="global-hub-section">
        <div className="global-hub-bg">
          <img
            src={GLOBAL_HUB.image}
            alt={GLOBAL_HUB.imageAlt}
            className="global-hub-bg-img"
            loading="lazy"
            decoding="async"
          />
          <div className="global-hub-overlay"></div>
        </div>

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center">
            {/* Left — Text */}
            <div className="col-lg-5 mb-4 mb-lg-0">
              <h2 className="global-hub-title">{GLOBAL_HUB.title}</h2>
              <p className="global-hub-desc">{GLOBAL_HUB.description}</p>
            </div>

            {/* Right — Stats */}
            <div className="col-lg-7">
              <div className="global-hub-stats">
                {GLOBAL_HUB.stats.map((stat) => (
                  <StatItem
                    key={stat.id}
                    icon={stat.icon}
                    value={stat.value}
                    duration={stat.duration}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeactureCard />
      <BusinessSection/>
    </main>
  );
};

export default Home;
