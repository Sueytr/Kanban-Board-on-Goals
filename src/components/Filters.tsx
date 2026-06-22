import React from 'react';

interface FiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  priorityFilter: string;
  setPriorityFilter: (priority: string) => void;
  columnFilter: string;
  setColumnFilter: (columnId: string) => void;
  onAddGoalClick: () => void;
}

export const Filters: React.FC<FiltersProps> = ({
  searchQuery,
  setSearchQuery,
  priorityFilter,
  setPriorityFilter,
  columnFilter,
  setColumnFilter,
  onAddGoalClick,
}) => {
  return (
    <div className="controls-bar">
      <div className="filters-group">
        {/* Search Input */}
        <div className="search-input-wrapper">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            style={{ pointerEvents: 'none' }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z"
            />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search goals by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Priority Filter */}
        <select
          className="filter-select"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          aria-label="Filter by priority"
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        {/* Column Filter */}
        <select
          className="filter-select"
          value={columnFilter}
          onChange={(e) => setColumnFilter(e.target.value)}
          aria-label="Filter by column status"
        >
          <option value="all">All Columns</option>
          <option value="planning">Planning</option>
          <option value="in-progress">In Progress</option>
          <option value="review">Review</option>
          <option value="achieved">Achieved</option>
        </select>
      </div>

      {/* Add Goal Button */}
      <button className="btn-primary" onClick={onAddGoalClick}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          style={{ width: '1.15rem', height: '1.15rem' }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        <span>Add Goal</span>
      </button>
    </div>
  );
};
