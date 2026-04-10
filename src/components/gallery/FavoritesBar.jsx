import { getPhotoUrl } from "../../services/inventoryApi.js";
import "./FavoritesBar.css";

export default function FavoritesBar({ items, onRemove, onOpen }) {
  if (items.length === 0) return null;

  return (
    <div className="fav-bar">
      <span className="fav-bar-label">Улюблені ({items.length})</span>
      <div className="fav-bar-list">
        {items.map((item) => (
          <div key={item.id} className="fav-chip" onClick={() => onOpen(item)} title={item.inventory_name}>
            <img src={getPhotoUrl(item.id)} alt={item.inventory_name} className="fav-chip-img" onError={(e) => { e.target.style.display = "none"; }} />
            <span className="fav-chip-name">{item.inventory_name}</span>
            <button
              className="fav-chip-remove"
              onClick={(e) => { e.stopPropagation(); onRemove(item.id); }}
              title="Видалити"
            >✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}
