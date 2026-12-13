import React from "react";
import {
  Search,
  Filter,
  X,
} from "lucide-react";

function Filters({
  search,
  setSearch,
  topic,
  setTopic,
  difficulty,
  setDifficulty,
  topics,
  onClear,
  resultCount,
}) {
  const hasFilters =
    search.trim() !== "" ||
    topic !== "All" ||
    difficulty !== "All";

  return (
    <section className="filters-section">
      <div className="filters-heading">
        <div>
          <h2>
            <Filter size={20} />
            Find Questions
          </h2>
          <p>Search and filter your interview questions.</p>
        </div>

        <span className="result-count">
          {resultCount} Results
        </span>
      </div>

      <div className="filters-container">
        {/* Search */}
        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search questions, answers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              title="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        {/* Topic Filter */}
        <div className="filter-control">
          <label>Topic</label>

          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="All">All Topics</option>

            {topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Filter */}
        <div className="filter-control">
          <label>Difficulty</label>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Clear Filters */}
        {hasFilters && (
          <button
            type="button"
            className="clear-filters-button"
            onClick={onClear}
          >
            <X size={16} />
            Clear Filters
          </button>
        )}
      </div>
    </section>
  );
}

export default Filters;
