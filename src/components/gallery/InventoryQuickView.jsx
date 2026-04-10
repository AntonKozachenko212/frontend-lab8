import { useEffect, useState } from "react";
import { getInventoryItem, getPhotoUrl } from "../../services/inventoryApi.js";
import "./InventoryQuickView.css";

export default function InventoryQuickView({ item, isFav, onToggleFav, onClose }) {
  const [details, setDetails] = useState(item);
  const [loading, setLoading] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setLoading(true);
    getInventoryItem(item.id)
      .then(setDetails)
      .catch(() => setDetails(item))
      .finally(() => setLoading(false));
  }, [item.id]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent background scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="qv-overlay" onClick={onClose}>
      <div className="qv-panel fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="qv-close" onClick={onClose} title="Закрити">✕</button>

        <div className="qv-img-wrap">
          {!imgLoaded && !imgError && <div className="skeleton qv-img-skel" />}
          {!imgError ? (
            <img
              src={getPhotoUrl(details.id)}
              alt={details.inventory_name}
              className={`qv-img ${imgLoaded ? "loaded" : "hidden"}`}
              onLoad={() => setImgLoaded(true)}
              onError={() => { setImgError(true); setImgLoaded(true); }}
            />
          ) : (
            <div className="qv-img-placeholder">
              <span>{details.inventory_name.slice(0, 2).toUpperCase()}</span>
            </div>
          )}
        </div>

        <div className="qv-content">
          <div className="qv-tag">ІНВЕНТАР</div>
          <h2 className="qv-title">{details.inventory_name}</h2>

          {loading ? (
            <div className="qv-desc-skel">
              <div className="skeleton" style={{ height: 14, width: "100%", marginBottom: 8 }} />
              <div className="skeleton" style={{ height: 14, width: "80%" }} />
            </div>
          ) : (
            <p className="qv-desc">{details.description || "Опис відсутній."}</p>
          )}

          <div className="qv-meta">
            <span className="qv-id">ID: {details.id?.slice(0, 8)}…</span>
            {details.createdAt && (
              <span className="qv-date">
                {new Date(details.createdAt).toLocaleDateString("uk-UA")}
              </span>
            )}
          </div>

          <button
            className={`qv-fav-btn ${isFav ? "is-fav" : ""}`}
            onClick={() => onToggleFav(details.id)}
          >
            {isFav ? "♥ Видалити з улюблених" : "♡ Додати в улюблені"}
          </button>
        </div>
      </div>
    </div>
  );
}
