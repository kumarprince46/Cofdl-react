import React, { useMemo, useState } from "react";
import { FiChevronRight, FiSliders } from "react-icons/fi";
import { CRANES_PAGE } from "../../constants";
import './Cranes.css'
import CranesListing from "../../components/Equipment/Cranes/CranesListing";
import CranesFilter from "../../components/Equipment/Cranes/CranesFilter";
import { publicApi } from "api/endpoints";
import useAsync from "hooks/useAsync";
import { CONDITION_OPTIONS } from "utils/catalog";

// Equipment listing for one category (default: cranes). The other category pages
// reuse it with their own title / category slug; category={null} lists everything.
const Cranes = ({
    category = "cranes",
    noun = "Cranes",
    title = CRANES_PAGE.title,
    description = CRANES_PAGE.description,
    icon = CRANES_PAGE.icon,
    image = CRANES_PAGE.image,
    imageAlt = CRANES_PAGE.imageAlt,
    breadcrumbs = CRANES_PAGE.breadcrumbs,
    features = CRANES_PAGE.features,
}) => {
    // Mobile / tablet: the filter panel is collapsed behind a button so the
    // results aren't pushed far below the fold. (Always visible on desktop.)
    const [filtersOpen, setFiltersOpen] = useState(false);

    const [filters, setFilters] = useState({});
    const { data: manufacturers } = useAsync(() => publicApi.manufacturers(), []);
    const groups = useMemo(
        () => [
            {
                id: "manufacturer",
                title: "Manufacturer",
                defaultOpen: true,
                options: (manufacturers || []).map((m) => ({ value: m.slug, label: m.name })),
            },
            { id: "condition", title: "Condition", defaultOpen: true, options: CONDITION_OPTIONS },
        ],
        [manufacturers]
    );

    // Receives the ticked filter values from the sidebar, e.g.
    // { manufacturer: ["liebherr"], condition: ["new"] }
    const handleApplyFilters = (selected) => {
        setFilters({ manufacturer: selected.manufacturer?.[0], condition: selected.condition?.[0] });
        setFiltersOpen(false); // show the results again on small screens
    };

    return (
        <>
            {/* ───────────── Banner ───────────── */}
            <section className="cranes-banner" aria-labelledby="banner-title">
                {/* ── Content (left) ── */}
                <div className="container-fluid banner-container">
                    <div className="row">
                        <div className="col-lg-7">
                            {/* Breadcrumb */}
                            <nav className="banner-breadcrumb" aria-label={CRANES_PAGE.breadcrumbLabel}>
                                <ol>
                                    {breadcrumbs.map((crumb, index) => {
                                        const isLast = index === breadcrumbs.length - 1;
                                        return (
                                            <li key={crumb.label}>
                                                {isLast || !crumb.href ? (
                                                    <span aria-current="page">{crumb.label}</span>
                                                ) : (
                                                    <>
                                                        <a href={crumb.href}>{crumb.label}</a>
                                                        <FiChevronRight className="banner-crumb-sep" aria-hidden="true" />
                                                    </>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ol>
                            </nav>

                            {/* Icon + title */}
                            <div className="banner-heading">
                                <span className="banner-icon" aria-hidden="true">
                                    {icon}
                                </span>
                                <h1 id="banner-title" className="banner-title">
                                    {title}
                                </h1>
                            </div>

                            <p className="banner-text">{description}</p>

                            {/* Feature highlights */}
                            <ul className="banner-features">
                                {features.map((item) => (
                                    <li key={item.id} className="banner-feature">
                                        <span className="banner-feature-icon" aria-hidden="true">
                                            {item.icon}
                                        </span>
                                        <span>{item.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ── Image (right) with diagonal edge + gold stripe ── */}
                <div className="banner-media">
                    <span className="banner-media-stripe" aria-hidden="true" />
                    <img src={image} alt={imageAlt} className="banner-media-img" />
                </div>
            </section>

            {/* ───────────── Filter (left) + Search & Cards (right) ───────────── */}
            <section className="section-padding-sm">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-4 col-xl-3">
                            <button
                                type="button"
                                className="btn-secondary-custom crane-filter-toggle d-lg-none"
                                onClick={() => setFiltersOpen((open) => !open)}
                                aria-expanded={filtersOpen}
                                aria-controls="crane-filter-panel"
                            >
                                <FiSliders aria-hidden="true" />
                                {filtersOpen ? CRANES_PAGE.hideFiltersLabel : CRANES_PAGE.showFiltersLabel}
                            </button>

                            <div
                                id="crane-filter-panel"
                                className={`crane-filter-panel${filtersOpen ? " is-open" : ""}`}
                            >
                                <CranesFilter groups={groups} onApply={handleApplyFilters} />
                            </div>
                        </div>

                        <div className="col-lg-8 col-xl-9">
                            <CranesListing category={category || undefined} filters={filters} noun={noun} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Cranes;