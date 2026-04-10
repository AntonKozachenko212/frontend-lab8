import { useState } from "react";
import { getPhotoUrl } from "../../services/inventoryApi.js";
import "./InventoryCard.css";

export default function InventoryCard({ item, isFav, onToggleFav, onClick }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <article className="card fade-in" onClick={() => onClick(item)}>
      <div className="card-img-wrap">
        {!imgLoaded && !imgError && <div className="skeleton card-img-skeleton" />}
        {!imgError ? (
          <img
            src={getPhotoUrl(item.id)}
            alt={item.inventory_name}
            className={`card-img ${imgLoaded ? "loaded" : "hidden"}`}
            onLoad={() => setImgLoaded(true)}
            onError={() => { setImgError(true); setImgLoaded(true); }}
          />
        ) : (
          <div className="card-img-placeholder">
            <span>{item.inventory_name.slice(0, 2).toUpperCase()}</span>
          </div>
        )}
        <button
          className={`fav-btn ${isFav ? "is-fav" : ""}`}
          onClick={(e) => { e.stopPropagation(); onToggleFav(item.id); }}
          title={isFav ? "Видалити з улюблених" : "Додати в улюблені"}
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-body">
        <h3 className="card-title">{item.inventory_name}</h3>
        <p className="card-desc">{item.description || "Без опису"}</p>
        <span className="card-cta">Детальніше →</span>
      </div>
    </article>
  );
}
