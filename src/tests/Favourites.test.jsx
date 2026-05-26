import { render, screen, fireEvent } from '@testing-library/react';
import { Favourites } from '../pages/Favourites';
import { FavoritesProvider } from '../context/FavoritesContext';

const mockFavorites = [
  { id: 1, name: 'Тестовый товар', price: 100, category: 'Тест', shortDesc: 'описание' }
];

describe('Favourites Page', () => {
  test('отображает сообщение, если избранное пусто', () => {
    render(
      <FavoritesProvider>
        <Favourites />
      </FavoritesProvider>
    );
    expect(screen.getByText(/У вас пока нет избранных товаров/i)).toBeInTheDocument();
  });

  test('отображает список избранных товаров', () => {
    // Мокаем начальное состояние favorites
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(JSON.stringify(mockFavorites));
    render(
      <FavoritesProvider>
        <Favourites />
      </FavoritesProvider>
    );
    expect(screen.getByText('Тестовый товар')).toBeInTheDocument();
    expect(screen.getByText('Цена: 100 ₽')).toBeInTheDocument();
  });

  test('удаление товара из избранного', () => {
    const removeFavoriteMock = jest.fn();
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(JSON.stringify(mockFavorites));
    render(
      <FavoritesProvider>
        <Favourites />
      </FavoritesProvider>
    );
    const removeButton = screen.getByText(/Удалить из избранного/i);
    fireEvent.click(removeButton);
    // Проверяем, что элемент удалён (в реальном контексте нужно проверить, но здесь просто отсутствие)
    expect(screen.queryByText('Тестовый товар')).not.toBeInTheDocument();
  });
});