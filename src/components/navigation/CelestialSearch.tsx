import { useEffect, useMemo, useRef, useState } from "react";
import {
  requestOverviewReset,
  selectBody,
} from "../../store/selectionStore";
import { searchCelestialBodies } from "../../utils/searchBodies";
import "./CelestialSearch.css";

/**
 * Responsive search and navigation bar for jumping to any of the eight
 * planets or 18 moons and returning to the Solar System overview.
 */
export function CelestialSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => searchCelestialBodies(query), [query]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const handleSelect = (bodyId: string) => {
    selectBody(bodyId);
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery("");
    setIsOpen(false);
    requestOverviewReset();
  };

  return (
    <div ref={containerRef} className="celestial-search">
      <div className="celestial-search-bar">
        <input
          type="search"
          className="celestial-search-input"
          value={query}
          placeholder="Search planets & moons..."
          aria-label="Search planets and moons"
          aria-expanded={isOpen}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setIsOpen(false);
            } else if (e.key === "ArrowDown" && results.length > 0) {
              e.preventDefault();
              setIsOpen(true);
              setActiveIndex((prev) => (prev + 1) % results.length);
            } else if (e.key === "ArrowUp" && results.length > 0) {
              e.preventDefault();
              setIsOpen(true);
              setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
            } else if (e.key === "Enter" && results.length > 0) {
              const target = results[activeIndex] ?? results[0];
              handleSelect(target.id);
            }
          }}
        />
        {query && (
          <button
            type="button"
            className="celestial-search-clear"
            aria-label="Clear search and return to overview"
            onClick={handleClear}
          >
            Clear
          </button>
        )}
      </div>

      {isOpen && (
        <ul
          className="celestial-search-results"
          role="listbox"
          aria-label="Celestial body search results"
        >
          {results.length === 0 ? (
            <li className="celestial-search-empty">No matching bodies</li>
          ) : (
            results.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === activeIndex}
                  className="celestial-search-option"
                  onClick={() => handleSelect(item.id)}
                >
                  <span>{item.name}</span>
                  <span className="celestial-search-meta">
                    {item.parentName ? `Moon of ${item.parentName}` : "Planet"}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
