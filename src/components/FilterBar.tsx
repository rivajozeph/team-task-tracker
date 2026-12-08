"use client";

import { STATUS_LABELS, type TaskStatus } from "@/lib/types";

interface FilterBarProps {
  status: TaskStatus | "all";
  query: string;
  onStatusChange: (status: TaskStatus | "all") => void;
  onQueryChange: (query: string) => void;
}

export function FilterBar({ status, query, onStatusChange, onQueryChange }: FilterBarProps) {
  return (
    <div className="filters card">
      <div className="field">
        <label htmlFor="status-filter">Filter by status</label>
        <select
          id="status-filter"
          value={status}
          onChange={(e) => onStatusChange(e.target.value as TaskStatus | "all")}
        >
          <option value="all">All</option>
          {(Object.keys(STATUS_LABELS) as TaskStatus[]).map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="title-search">Search by title</label>
        <input
          id="title-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Type to search"
          autoComplete="off"
        />
      </div>
    </div>
  );
}
