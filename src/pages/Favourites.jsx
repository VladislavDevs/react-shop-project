import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { FavoriteItem } from '../components/FavoriteItem';

export const Favourites = () => {
  const { favorites, removeFavorite } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="container">
        <h2>Избранное</h2>
        <p>У вас пока нет избранных товаров.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Избранное ({favorites.length})</h2>
      <div className="grid">
        {favorites.map(item => (
          <FavoriteItem key={item.id} item={item} onRemove={removeFavorite} />
        ))}
      </div>
    </div>
  );
};