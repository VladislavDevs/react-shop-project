const BASE_URL = 'http://localhost:3001'; // для json-server

// Или используем заглушку с задержкой (если json-server не запущен)
const mockItems = [
  {
    id: 1,
    name: 'Кроссовки Nike Air',
    shortDesc: 'Лёгкие и дышащие',
    fullDesc: 'Идеальны для бега и повседневной носки. Амортизация, сетчатый верх.',
    price: 4990,
    image: 'https://via.placeholder.com/300?text=Nike+Air',
    category: 'Обувь'
  },
  {
    id: 2,
    name: 'Рюкзак Herschel',
    shortDesc: 'Вместительный и стильный',
    fullDesc: '15-дюймовый ноутбук, отделение для обуви, водоотталкивающий материал.',
    price: 2990,
    image: 'https://via.placeholder.com/300?text=Herschel',
    category: 'Аксессуары'
  },
  {
    id: 3,
    name: 'Умные часы',
    shortDesc: 'Мониторинг здоровья',
    fullDesc: 'Шагомер, пульсометр, уведомления с телефона. До 5 дней работы.',
    price: 7990,
    image: 'https://via.placeholder.com/300?text=Smart+Watch',
    category: 'Электроника'
  }
];

// Эмуляция задержки сети
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchItems = async () => {
  // Раскомментировать для работы с json-server:
  // const res = await fetch(`${BASE_URL}/items`);
  // if (!res.ok) throw new Error('Ошибка загрузки списка');
  // return res.json();

  await delay(800);
  return mockItems;
};

export const fetchItemById = async (id) => {
  // const res = await fetch(`${BASE_URL}/items/${id}`);
  // if (!res.ok) throw new Error('Товар не найден');
  // return res.json();

  await delay(500);
  const item = mockItems.find(i => i.id === Number(id));
  if (!item) throw new Error('Товар не найден');
  return item;
};