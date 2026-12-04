import React, { useState } from "react";
import { FiChevronUp, FiChevronDown, FiFilter, FiRotateCcw } from "react-icons/fi";
import { CRANE_FILTER } from "../../../constants";
import "./CranesFilter.css";

// `groups`: [{ id, title, defaultOpen, options: [{ value, label, count? }] }]
// The API filters by one value per group, so ticking an option replaces the
// previous one in that group (tick it again to clear).
const CranesFilter = ({ groups = [], onApply }) => {
  // which groups are expanded
  const [openGroups, setOpenGroups] = useState(() =>
    Object.fromEntries(groups.map((g) => [g.id, Boolean(g.defaultOpen)]))
  );
  // ticked options, e.g. { type: ["mobile", "tower"], capacity: ["50-100"] }
  const [selected, setSelected] = useState({});

  const toggleGroup = (id) =>
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleOption = (groupId, value) =>
    setSelected((prev) => {
      const next = (prev[groupId] || []).includes(value) ? [] : [value];
      return { ...prev, [groupId]: next };
    });

  const handleApply = () => onApply?.(selected);

  const handleReset = () => {
    setSelected({});
    onApply?.({});
  };

  return (
    <aside className="crane-filter section-light" aria-label={CRANE_FILTER.ariaLabel}>
      <h2 className="crane-filter-title">{CRANE_FILTER.title}</h2>

      {groups.map((group) => {
        const isOpen = openGroups[group.id];
        const panelId = `filter-panel-${group.id}`;

        return (
          <div className="filter-group" key={group.id}>
            <button
              type="button"
              className="filter-group-toggle"
              onClick={() => toggleGroup(group.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span>{group.title}</span>
              {isOpen ? <FiChevronUp aria-hidden="true" /> : <FiChevronDown aria-hidden="true" />}
            </button>

            <ul id={panelId} className="filter-options" hidden={!isOpen}>
              {group.options.map((opt) => {
                const inputId = `${group.id}-${opt.value}`;
                const checked = (selected[group.id] || []).includes(opt.value);

                return (
                  <li key={opt.value}>
                    <label htmlFor={inputId} className="filter-option">
                      <input
                        id={inputId}
                        type="checkbox"
                        className="filter-checkbox"
                        checked={checked}
                        onChange={() => toggleOption(group.id, opt.value)}
                      />
                      <span>
                        {opt.label}
                        {opt.count !== undefined && <span className="filter-count"> ({opt.count})</span>}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      <div className="crane-filter-actions">
        <button type="button" className="btn-primary-custom filter-btn" onClick={handleApply}>
          <FiFilter aria-hidden="true" />
          {CRANE_FILTER.applyLabel}
        </button>
        <button type="button" className="btn-secondary-custom filter-btn" onClick={handleReset}>
          <FiRotateCcw aria-hidden="true" />
          {CRANE_FILTER.resetLabel}
        </button>
      </div>
    </aside>
  );
};

export default CranesFilter;