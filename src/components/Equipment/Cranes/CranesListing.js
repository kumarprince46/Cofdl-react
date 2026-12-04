import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiChevronDown, FiGrid, FiList } from "react-icons/fi";
import CraneCard from "./CranesCard";
import { CRANE_LISTING } from "../../../constants";
import { publicApi } from "api/endpoints";
import useAsync from "hooks/useAsync";
import Pagination from "component/common/Pagination";
import { Spinner, ErrorState } from "component/common/Spinner";
import "./CranesListing.css";

const PAGE_SIZE = 12;
const SORTS = {
  newest: { label: "Newest", sortBy: "createdAt", sortType: "desc" },
  name: { label: "Name (A–Z)", sortBy: "name", sortType: "asc" },
};

// Equipment from GET /v1/public/equipment.
//   category: category slug ("cranes"); omit for everything
//   filters:  { manufacturer, condition } from the filter sidebar
//   noun:     plural word for the count line ("Cranes")
const CranesListing = ({ category, filters = {}, noun = "Cranes" }) => {
  const [sp] = useSearchParams();
  const initialKeyword = sp.get("keyword") || "";
  const [query, setQuery] = useState(initialKeyword);
  const [appliedQuery, setAppliedQuery] = useState(initialKeyword);
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("grid"); // "grid" | "list"
  const [page, setPage] = useState(1);

  // Follow the address bar when a search sends us here.
  useEffect(() => {
    setQuery(initialKeyword);
    setAppliedQuery(initialKeyword);
  }, [initialKeyword]);

  // Any change to what is being asked for starts again from page 1.
  useEffect(() => setPage(1), [category, appliedQuery, sort, filters.manufacturer, filters.condition]);

  const { data, loading, error, reload } = useAsync(
    () =>
      publicApi.equipment({
        category,
        keyword: appliedQuery.trim() || undefined,
        manufacturer: filters.manufacturer || undefined,
        condition: filters.condition || undefined,
        sortBy: SORTS[sort].sortBy,
        sortType: SORTS[sort].sortType,
        page,
        pageSize: PAGE_SIZE,
      }),
    [category, appliedQuery, sort, page, filters.manufacturer, filters.condition]
  );

  const items = data?.docs || [];
  const totalDocs = data?.totalDocs || 0;
  const from = items.length ? (page - 1) * PAGE_SIZE + 1 : 0;

  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedQuery(query);
  };

  return (
    <section className="cranes-listing" aria-label={`${noun} results`}>
      {/* ── Search box ── */}
      <form className="listing-search" onSubmit={handleSearch} role="search">
        <span className="listing-search-icon" aria-hidden="true">
          <FiSearch />
        </span>
        <input
          type="search"
          className="listing-search-input"
          placeholder={`Search ${noun.toLowerCase()} by model, manufacturer or type...`}
          aria-label={`Search ${noun.toLowerCase()}`}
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
          {loading
            ? "Loading…"
            : `Showing ${from ? `${from} – ${from + items.length - 1}` : 0} of ${totalDocs} ${noun}`}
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
                {Object.entries(SORTS).map(([value, opt]) => (
                  <option key={value} value={value}>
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
      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : loading && !items.length ? (
        <Spinner />
      ) : items.length ? (
        <>
          <div className="row g-4">
            {items.map((item) => (
              <div
                key={item._id}
                className={`crane-col col-12 ${view === "grid" ? "col-md-6 col-xxl-4" : ""}`}
              >
                <CraneCard item={item} view={view} />
              </div>
            ))}
          </div>
          <div className="mt-4 border rounded">
            <Pagination
              page={page}
              totalPages={data.totalPages}
              totalDocs={totalDocs}
              pageSize={PAGE_SIZE}
              onChange={setPage}
            />
          </div>
        </>
      ) : (
        <div className="listing-empty">
          <p>{CRANE_LISTING.emptyMessage}</p>
        </div>
      )}
    </section>
  );
};

export default CranesListing;
