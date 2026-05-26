import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { FavoritesProvider } from './context/FavoritesContext';
import { ItemsProvider } from './context/ItemsContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ItemsProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </ItemsProvider>
    </BrowserRouter>
  </React.StrictMode>
);