import React, { useEffect, useCallback } from 'react';
import { useItems } from '../context/ItemsContext';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { ItemCard } from '../components/ItemCard';

export const List = () => {
  const { items, loading, error, loadItems } = useItems();

  useEffect(() => {
    loadItems();
  }, [loadItems]); // loadItems стабилен благодаря useCallback в контексте

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container">
      <h2>Каталог товаров</h2>
      <div className="grid">
        {items.map(item => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};