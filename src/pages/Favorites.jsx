import { useInventory } from "../store/InventoryContext.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import InventoryGallery from "../components/gallery/InventoryGallery.jsx";
import { Link } from "react-router-dom";
import "./Favorites.css";

export default function Favorites() {
  const { items } = useInventory();
  const { favorites, toggle } = useFavorites();

  const favItems = items.filter((item) => favorites.includes(item.id));

  return (
    <div>
      <div className="fav-page-header">
        <div>
          <h1 className="fav-page-title">Улюблені</h1>
          <p className="fav-page-sub">{favItems.length} збережених позицій</p>
        </div>
        <Link to="/" className="back-link">← До галереї</Link>
      </div>

      {favItems.length === 0 && (
        <div className="fav-empty">
          <span className="fav-empty-icon">♡</span>
          <p>Тут поки нічого немає</p>
          <Link to="/" className="fav-empty-link">Перейти до галереї</Link>
        </div>
      )}

      {favItems.length > 0 && (
        <InventoryGallery
          items={favItems}
          favorites={favorites}
          onToggleFav={toggle}
        />
      )}
    </div>
  );
}
