import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { fetchItemById } from '../services/api';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useFavorites } from '../context/FavoritesContext';

export const Details = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchItemById(id);
        setItem(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!item) return <ErrorMessage message="Товар не найден" />;

  const favorited = isFavorite(item.id);

  const handleFavorite = () => {
    if (favorited) removeFavorite(item.id);
    else addFavorite(item);
  };

  return (
    <div className="container">
      <h1>{item.name}</h1>
      <img src={item.image} alt={item.name} style={{ maxWidth: '300px', borderRadius: '8px' }} />
      <p><strong>Цена:</strong> {item.price} ₽</p>
      <p><strong>Категория:</strong> {item.category}</p>
      <p>{item.fullDesc}</p>
      <button onClick={handleFavorite} className={favorited ? 'favorite' : ''}>
        {favorited ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </div>
  );
};