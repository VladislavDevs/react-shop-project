import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const ItemCard = ({ item }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorited = isFavorite(item.id);

  const handleFavorite = () => {
    if (favorited) removeFavorite(item.id);
    else addFavorite(item);
  };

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
};