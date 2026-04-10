import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Gallery from "./pages/Gallery.jsx";
import Favorites from "./pages/Favorites.jsx";
import "./App.css";

function Nav() {
  return (
    <nav className="nav">
      <div className="nav-brand">
        <span>галерея</span>
      </div>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Галерея
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Улюблені <FavCount />
        </NavLink>
      </div>
    </nav>
  );
}

function FavCount() {
  const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  if (favs.length === 0) return null;
  return <span className="fav-badge">{favs.length}</span>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <main className="main">
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
