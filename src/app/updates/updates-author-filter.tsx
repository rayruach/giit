"use client";

import { useEffect, useRef } from "react";

const storageKey = "giit-updates-author-filter";
const authors = [
  { value: "all", label: "All authors" },
  { value: "giit", label: "Go Invent Team" },
  { value: "nadia", label: "Nadia Patel" },
  { value: "james", label: "James Osei" },
];

export function UpdatesAuthorFilter() {
  const selectRef = useRef<HTMLSelectElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const select = selectRef.current;
    if (!select) return;

    const updateCards = document.querySelectorAll<HTMLElement>("[data-update-author]");
    const applyFilter = (selectedAuthor: string) => {
      let count = 0;
      updateCards.forEach((card) => {
        const matches = selectedAuthor === "all" || card.dataset.updateAuthor === selectedAuthor;
        card.hidden = !matches;
        if (matches) count += 1;
      });

      if (statusRef.current) {
        statusRef.current.textContent = `Showing ${count} updates`;
      }

      try {
        if (selectedAuthor === "all") {
          window.localStorage.removeItem(storageKey);
        } else {
          window.localStorage.setItem(storageKey, selectedAuthor);
        }
      } catch (error) {
        console.error("Could not save the updates author filter.", error);
      }
    };

    try {
      const savedAuthor = window.localStorage.getItem(storageKey);
      if (authors.some((author) => author.value === savedAuthor)) {
        select.value = savedAuthor ?? "all";
      }
    } catch (error) {
      console.error("Could not load the saved updates author filter.", error);
    }

    applyFilter(select.value);
    const handleChange = () => applyFilter(select.value);
    select.addEventListener("change", handleChange);
    return () => select.removeEventListener("change", handleChange);
  }, []);

  return (
    <div className="update-author-filter">
      <label htmlFor="updates-author-filter">Filter updates by author
      <select
        ref={selectRef}
        id="updates-author-filter"
        defaultValue="all"
      >
        {authors.map((author) => (
          <option value={author.value} key={author.value}>
            {author.label}
          </option>
        ))}
      </select>
      </label>
      <button className="btn ghost update-filter-reset" type="button" onClick={() => {
        if (selectRef.current) {
          selectRef.current.value = "all";
          selectRef.current.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }}>Reset</button>
      <span className="update-filter-status" aria-live="polite" ref={statusRef} />
    </div>
  );
}
