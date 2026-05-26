import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { FavoritesProvider } from '../context/FavoritesContext';
import { ItemsProvider } from '../context/ItemsContext';

test('переход на страницу избранного', () => {
  render(
    <MemoryRouter initialEntries={['/favourites']}>
      <ItemsProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </ItemsProvider>
    </MemoryRouter>
  );
  expect(screen.getByText(/Избранное/i)).toBeInTheDocument();
});