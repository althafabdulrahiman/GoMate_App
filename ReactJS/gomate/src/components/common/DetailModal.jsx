import { useEffect } from "react";
import { XLg } from "react-bootstrap-icons";

// Read-only details dialog used by the driver / vehicle / order popups.
// items: [{ label, value, full }] — `full` makes the row span both columns.
const DetailModal = ({ title, subtitle, icon, badge, items, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="gm-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onClick={(e) => e.stopPropagation()}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="gm-dialog" role="dialog" aria-modal="true">
        <div className="gm-dialog-header">
          {icon && <div className="gm-panel-icon">{icon}</div>}
          <div className="gm-dialog-heading">
            <h5>{title}</h5>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {badge}
          <button className="gm-action-btn" onClick={onClose} title="Close">
            <XLg size={12} />
          </button>
        </div>

        <dl className="gm-detail-grid">
          {items
            .filter((item) => !item.hidden)
            .map((item) => (
              <div
                key={item.label}
                className={`gm-detail${item.full ? " full" : ""}`}
              >
                <dt>{item.label}</dt>
                <dd>
                  {item.value === undefined ||
                  item.value === null ||
                  item.value === ""
                    ? "—"
                    : item.value}
                </dd>
              </div>
            ))}
        </dl>

        <div className="gm-dialog-footer">
          <button className="btn gm-btn-gold px-4" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
