import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const NavMenu = () => {
  const { favorites } = useFavorites();
  return (
    <div className="nav">
      <NavLink to="/">Главная</NavLink>
      <NavLink to="/list">Товары</NavLink>
      <NavLink to="/favourites">Избранное ({favorites.length})</NavLink>
      <NavLink to="/about">О нас</NavLink>
    </div>
  );
};