import React from 'react';

export const FavoriteItem = React.memo(({ item, onRemove }) => {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p><strong>Количество:</strong> 1</p> {/* по условию, можно добавить счётчик */}
      <p><strong>Цена:</strong> {item.price} ₽</p>
      <p><strong>Категория:</strong> {item.category}</p>
      <button onClick={() => onRemove(item.id)}>Удалить из избранного</button>
    </div>
  );
});