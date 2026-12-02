import { Search } from "react-bootstrap-icons";

// Search box + status filter tabs shown at the top of list tables.
const TableToolbar = ({
  search,
  onSearch,
  placeholder = "Search…",
  statuses = [],
  status,
  onStatus,
}) => {
  return (
    <div className="gm-table-toolbar">
      <div className="gm-search">
        <Search size={13} />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={placeholder}
        />
      </div>

      {statuses.length > 1 && (
        <div className="gm-tabs">
          {statuses.map((s) => (
            <button
              key={s}
              type="button"
              className={`gm-tab${status === s ? " active" : ""}`}
              onClick={() => onStatus(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TableToolbar;
