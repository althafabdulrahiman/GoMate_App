// Coloured pill for a record's Status value.
const StatusBadge = ({ status }) => {
  const value = status || "Unknown";
  const tone =
    value === "Active"
      ? "gm-status-success"
      : value === "Inactive"
      ? "gm-status-muted"
      : "gm-status-warning";

  return (
    <span className={`gm-status ${tone}`}>
      <span className="gm-status-dot" />
      {value}
    </span>
  );
};

export default StatusBadge;
