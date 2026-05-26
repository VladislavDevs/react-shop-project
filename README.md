# React Shop App – оптимизированная версия

[Ссылка на развёрнутое приложение]()

## Функционал
- Главная, каталог, детали, о нас, **избранное**
- Добавление/удаление из избранного (сохраняется в localStorage)
- Ленивая загрузка страниц (React.lazy + Suspense)
- Мемоизация компонентов (React.memo, useCallback, useMemo)

## Запуск
```bash
npm install
npm run dev        # разработка
npm run build      # сборка
npm run preview    # предпросмотр сборки
npm run server     # json-server (опционально)
npm run test       # запуск тестов