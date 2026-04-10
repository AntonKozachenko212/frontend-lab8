import { useState } from "react";
import InventoryCard from "./InventoryCard.jsx";
import InventoryQuickView from "./InventoryQuickView.jsx";
import "./InventoryGallery.css";

export default function InventoryGallery({ items, favorites, onToggleFav }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, i) => (
          <div key={item.id} style={{ animationDelay: `${i * 0.05}s` }}>
            <InventoryCard
              item={item}
              isFav={favorites.includes(item.id)}
              onToggleFav={onToggleFav}
              onClick={setSelected}
            />
          </div>
        ))}
      </div>

      {selected && (
        <InventoryQuickView
          item={selected}
          isFav={favorites.includes(selected.id)}
          onToggleFav={onToggleFav}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
