import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchItems } from '../services/api';

const ItemsContext = createContext();

export const useItems = () => useContext(ItemsContext);

export const ItemsProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadItems = async () => {
    if (items.length > 0) return; // уже загружены
    setLoading(true);
    try {
      const data = await fetchItems();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ItemsContext.Provider value={{ items, loading, error, loadItems, setItems }}>
      {children}
    </ItemsContext.Provider>
  );
};