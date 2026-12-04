import React, { useMemo, useState } from "react";
import { FiSearch, FiChevronDown, FiGrid, FiList } from "react-icons/fi";
import CraneCard from "./CranesCard";
import { CRANE_LISTING, CRANE_SORT_OPTIONS, DEMO_CRANES } from "../../../constants";
import './CranesListing.css'


const CranesListing = ({ cranes = DEMO_CRANES, totalResults = CRANE_LISTING.totalResults }) => {
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [sort, setSort] = useState("relevance");
  const [view, setView] = useState("grid"); // "grid" | "list"

  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedQuery(query);
  };

  // Demo filtering/sorting on the client — replace with your API call if needed
  const visible = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();
    const list = cranes.filter(
      (c) =>
        !q ||
        [c.brand, c.name, c.type, ...c.specs.map((s) => s.value)]
          .join(" ")
          .toLowerCase()
          .includes(q)
    );
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "capacity") list.sort((a, b) => b.capacityTon - a.capacityTon);
    return list;
  }, [cranes, appliedQuery, sort]);

  const total = appliedQuery.trim() ? visible.length : Math.max(totalResults, visible.length);

  return (
    <section className="cranes-listing" aria-label={CRANE_LISTING.ariaLabel}>
      {/* ── Search box ── */}
      <form className="listing-search" onSubmit={handleSearch} role="search">
        <span className="listing-search-icon" aria-hidden="true">
          <FiSearch />
        </span>
        <input
          type="search"
          className="listing-search-input"
          placeholder={CRANE_LISTING.searchPlaceholder}
          aria-label={CRANE_LISTING.searchLabel}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn-primary-custom listing-search-btn">
          {CRANE_LISTING.searchButton}
        </button>
      </form>

      {/* ── Toolbar: count, sort, view toggle ── */}
      <div className="listing-toolbar">
        <p className="listing-count" aria-live="polite">
          {CRANE_LISTING.countText(visible.length, total)}
        </p>

        <div className="listing-controls">
          <div className="listing-sort">
            <label htmlFor="crane-sort" className="listing-sort-label">
              {CRANE_LISTING.sortLabel}
            </label>
            <div className="listing-sort-wrap">
              <select
                id="crane-sort"
                className="listing-sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {CRANE_SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <FiChevronDown className="listing-sort-chevron" aria-hidden="true" />
            </div>
          </div>

          <div className="listing-view" role="group" aria-label={CRANE_LISTING.layoutLabel}>
            <button
              type="button"
              className={`listing-view-btn${view === "grid" ? " is-active" : ""}`}
              onClick={() => setView("grid")}
              aria-label={CRANE_LISTING.gridViewLabel}
              aria-pressed={view === "grid"}
            >
              <FiGrid />
            </button>
            <button
              type="button"
              className={`listing-view-btn${view === "list" ? " is-active" : ""}`}
              onClick={() => setView("list")}
              aria-label={CRANE_LISTING.listViewLabel}
              aria-pressed={view === "list"}
            >
              <FiList />
            </button>
          </div>
        </div>
      </div>

      {/* ── Cards ── */}
      {visible.length ? (
        <div className="row g-4">
          {visible.map((crane) => (
            <div
              key={crane.id}
              className={`crane-col col-12 ${
                view === "grid" ? "col-md-6 col-xxl-4" : ""
              }`}
            >
              <CraneCard crane={crane} view={view} />
            </div>
          ))}
        </div>
      ) : (
        <div className="listing-empty">
          <p>{CRANE_LISTING.emptyMessage}</p>
        </div>
      )}
    </section>
  );
};

export default CranesListing;