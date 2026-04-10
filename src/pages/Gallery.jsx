import { useState } from "react";
import { useInventory } from "../store/InventoryContext.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import InventoryGallery from "../components/gallery/InventoryGallery.jsx";
import FavoritesBar from "../components/gallery/FavoritesBar.jsx";
import InventoryQuickView from "../components/gallery/InventoryQuickView.jsx";
import "./Gallery.css";

export default function Gallery() {
  const { items } = useInventory();
  const { favorites, toggle, remove } = useFavorites();
  const [quickViewItem, setQuickViewItem] = useState(null);

  const favItems = items.filter((item) => favorites.includes(item.id));

  return (
    <div>
      <div className="gallery-header">
        <div>
          <h1 className="gallery-title">Інвентар</h1>
          <p className="gallery-subtitle">{items.length} позицій на складі</p>
        </div>
      </div>

      {favItems.length > 0 && (
        <FavoritesBar
          items={favItems}
          onRemove={remove}
          onOpen={setQuickViewItem}
        />
      )}

      {items.length === 0 && (
        <div className="state-box empty-state">
          <span className="state-icon">◫</span>
          <p>Інвентар порожній</p>
        </div>
      )}

      {items.length > 0 && (
        <InventoryGallery
          items={items}
          favorites={favorites}
          onToggleFav={toggle}
        />
      )}

      {quickViewItem && (
        <InventoryQuickView
          item={quickViewItem}
          isFav={favorites.includes(quickViewItem.id)}
          onToggleFav={toggle}
          onClose={() => setQuickViewItem(null)}
        />
      )}
    </div>
  );
}
