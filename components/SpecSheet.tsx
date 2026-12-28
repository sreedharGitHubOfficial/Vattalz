"use client";

import { Fragment, useMemo, useState, type CSSProperties } from "react";
import {
  flavors,
  ingredientGroups,
  type IngredientGroupKey,
} from "@/lib/flavors";

type GroupFilter = "all" | IngredientGroupKey;
type ScopeFilter = "all" | "shared" | "unique";

type MatrixRow = {
  group: IngredientGroupKey;
  groupLabel: string;
  name: string;
  presence: boolean[];
  count: number;
};

const allRows: MatrixRow[] = ingredientGroups.flatMap((group) => {
  const seen = new Set<string>();
  const names: string[] = [];
  for (const flavor of flavors) {
    for (const item of flavor[group.key]) {
      if (!seen.has(item)) {
        seen.add(item);
        names.push(item);
      }
    }
  }
  return names.map((name) => {
    const presence = flavors.map((flavor) => flavor[group.key].includes(name));
    const count = presence.filter(Boolean).length;
    return {
      group: group.key,
      groupLabel: group.label,
      name,
      presence,
      count,
    };
  });
});

export function SpecSheet() {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("all");
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>("all");
  const [query, setQuery] = useState("");

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allRows.filter((row) => {
      if (groupFilter !== "all" && row.group !== groupFilter) return false;
      if (scopeFilter === "shared" && row.count !== flavors.length) return false;
      if (scopeFilter === "unique" && row.count !== 1) return false;
      if (q && !row.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [groupFilter, scopeFilter, query]);

  const groupedVisible = useMemo(() => {
    return ingredientGroups
      .map((group) => ({
        ...group,
        rows: filteredRows.filter((row) => row.group === group.key),
      }))
      .filter((group) => group.rows.length > 0);
  }, [filteredRows]);

  const resetFilters = () => {
    setGroupFilter("all");
    setScopeFilter("all");
    setQuery("");
  };

  return (
    <section
      className="spec-section"
      id="ingredients"
      aria-labelledby="spec-heading"
    >
      <div className="spec-top">
        <div>
          <p className="spec-kicker">FULL INGREDIENT COMPARISON</p>
          <h2 id="spec-heading">Ingredient specification matrix.</h2>
        </div>
        <div className="spec-top-right">
          <p>
            Every printed base ingredient, spice, finish, and allergen advisory
            mapped across all four 40g canisters.
          </p>
          <button
            type="button"
            className="print-btn"
            onClick={() => window.print()}
          >
            Print ingredient list
          </button>
        </div>
      </div>

      <div className="spec-toolbar">
        <div className="toolbar-group" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={groupFilter === "all" ? "filter-pill active" : "filter-pill"}
            onClick={() => setGroupFilter("all")}
          >
            All ({allRows.length})
          </button>
          {ingredientGroups.map((group) => (
            <button
              key={group.key}
              type="button"
              className={
                groupFilter === group.key ? "filter-pill active" : "filter-pill"
              }
              onClick={() => setGroupFilter(group.key)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div className="toolbar-right">
          <div className="toolbar-group" role="group" aria-label="Filter by overlap">
            <button
              type="button"
              className={scopeFilter === "all" ? "scope-chip active" : "scope-chip"}
              onClick={() => setScopeFilter("all")}
            >
              Any
            </button>
            <button
              type="button"
              className={
                scopeFilter === "shared" ? "scope-chip active" : "scope-chip"
              }
              onClick={() => setScopeFilter("shared")}
            >
              All 4
            </button>
            <button
              type="button"
              className={
                scopeFilter === "unique" ? "scope-chip active" : "scope-chip"
              }
              onClick={() => setScopeFilter("unique")}
            >
              Unique
            </button>
          </div>

          <label className="search-wrap">
            <span className="sr-only">Search ingredients</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search spice or allergen…"
              className="spec-search"
            />
          </label>
        </div>
      </div>

      <div className="spec-status-bar">
        <span>
          SHOWING <strong>{filteredRows.length}</strong> OF {allRows.length}{" "}
          DECLARATION ENTRIES
        </span>
        {(groupFilter !== "all" || scopeFilter !== "all" || query) ? (
          <button type="button" className="reset-btn" onClick={resetFilters}>
            Reset filters
          </button>
        ) : null}
      </div>

      <div className="table-wrap">
        <table className="spec-table">
          <thead>
            <tr>
              <th>Ingredient / Component</th>
              {flavors.map((flavor) => (
                <th
                  key={flavor.id}
                  style={{ ["--col-accent" as string]: flavor.accent } as CSSProperties}
                >
                  <span className="th-name">{flavor.packName}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groupedVisible.length > 0 ? (
              groupedVisible.map((group) => (
                <Fragment key={group.key}>
                  <tr className="group-row">
                    <td colSpan={5}>{group.label}</td>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={`${row.group}-${row.name}`}>
                      <td>
                        <span className="ing-name">{row.name}</span>
                        {row.count === 1 ? (
                          <span className="unique-tag">Signature</span>
                        ) : null}
                      </td>
                      {flavors.map((flavor, idx) => {
                        const present = row.presence[idx];
                        return (
                          <td key={flavor.id} className="cell-mark">
                            {present ? (
                              <span
                                className="dot-yes"
                                style={{ backgroundColor: flavor.accent }}
                                aria-label={`Present in ${flavor.name}`}
                                title={`Present in ${flavor.name}`}
                              />
                            ) : (
                              <span
                                className="dot-no"
                                aria-label={`Not in ${flavor.name}`}
                              >
                                —
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </Fragment>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="empty-row">
                  No ingredients match &ldquo;{query}&rdquo;.{" "}
                  <button type="button" className="reset-inline" onClick={resetFilters}>
                    Clear filter
                  </button>
                </td>
              </tr>
            )}

            <tr className="group-row allergen-group">
              <td colSpan={5}>
                Allergen Advisory &amp; Dietary Status
              </td>
            </tr>
            <tr className="allergen-row">
              <td>Contains (Declared Allergens)</td>
              {flavors.map((flavor) => (
                <td key={flavor.id}>
                  <span className="allergen-text">
                    {flavor.allergens.join(", ")}
                  </span>
                </td>
              ))}
            </tr>
            <tr>
              <td>Vegetarian / Palm Oil Free</td>
              {flavors.map((flavor) => (
                <td key={flavor.id}>
                  <span className="ok-text">Yes · 100%</span>
                </td>
              ))}
            </tr>
            <tr>
              <td>Net Weight per Tin</td>
              {flavors.map((flavor) => (
                <td key={flavor.id}>
                  <span className="mono-cell">{flavor.netWeight}</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <p className="spec-footnote">
        * Compiled directly from Discibrix VattalZ 40g tin packaging labels. Note:
        Barbeque pack declares Corn Starch before Wheat Starch; Sour Cream &amp;
        Onion, Tomato Chilli, and Peri Peri declare Wheat Starch before Corn
        Starch. Sour Cream &amp; Onion declares Sea Salt in both the base crisp
        and seasoning blend.
      </p>
    </section>
  );
}
