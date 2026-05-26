import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const ItemCard = React.memo(({ item }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorited = isFavorite(item.id);

  const handleFavorite = React.useCallback(() => {
    if (favorited) removeFavorite(item.id);
    else addFavorite(item);
  }, [favorited, item.id, addFavorite, removeFavorite]);

  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>{item.shortDesc}</p>
      <p><strong>Цена:</strong> {item.price} ₽</p>
      <Link to={`/list/${item.id}`}>Подробнее →</Link>
      <button onClick={handleFavorite} className={favorited ? 'favorite' : ''}>
        {favorited ? '❤️ В избранном' : '🤍 В избранное'}
      </button>
    </div>
  );
});