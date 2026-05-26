export const About = () => {
  return (
    <div className="container">
      <h1>О проекте</h1>
      <p>Демонстрационное React-приложение интернет-магазина.</p>
      <p>Используемые технологии: React, React Router, Context API, локальное хранилище избранного.</p>
      <p>Маршруты: / (главная), /list (каталог), /list/:id (детали), /about (о нас).</p>
    </div>
  );
};