import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const NavMenu = () => {
  const { favorites } = useFavorites();
  return (
    <div className="nav">
      <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Главная</NavLink>
      <NavLink to="/list" className={({ isActive }) => isActive ? 'active' : ''}>Товары</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>О нас</NavLink>
      <div style={{ marginLeft: 'auto', color: 'white' }}>
        ⭐ Избранное: {favorites.length}
      </div>
    </div>
  );
};