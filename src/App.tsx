import { useState } from 'react';

const dishes = [
  { id: 1, name: 'Шашлык', price: '250₽', desc: 'Сочное мясо на углях' },
  { id: 2, name: 'Люля-кебаб', price: '250₽', desc: 'Рубленое мясо со специями' },
  { id: 3, name: 'Шаурма', price: '280₽', desc: 'Классическая с фирменным соусом' },
  { id: 4, name: 'Шампиньоны на гриле', price: '250₽', desc: 'Грибы на гриле со специями' },
  { id: 5, name: 'Плов с говядиной', price: '300₽', desc: 'Порция 400 грамм' },
  { id: 6, name: 'Картофель фри', price: '150₽', desc: 'Хрустящий золотистый' },
  { id: 7, name: 'Манты', price: '100₽/шт', desc: 'С мясной начинкой на пару' },
];

export default function App() {
  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1510] to-[#0d0a08] text-white">
      <nav className="fixed top-0 w-full bg-[#1a1510]/95 backdrop-blur z-50 border-b border-amber-500/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-serif text-amber-500">Хан-Мангал</div>
          <div className="hidden md:flex gap-6">
            <button onClick={() => scroll('menu')} className="hover:text-amber-500">Меню</button>
            <button onClick={() => scroll('about')} className="hover:text-amber-500">О нас</button>
            <button onClick={() => scroll('contacts')} className="hover:text-amber-500">Контакты</button>
            <a href="tel:+79234680170" className="bg-amber-500 text-black px-4 py-2 rounded">Заказать</a>
          </div>
        </div>
      </nav>

      <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center px-6 max-w-4xl">
          <p className="text-amber-500 tracking-widest uppercase text-sm mb-6">Настоящий кавказский вкус</p>
          <h1 className="font-serif text-7xl md:text-9xl mb-8">Хан-Мангал</h1>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Ароматный шашлык, сочные хинкали и блюда кавказской кухни
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => scroll('menu')} className="bg-amber-500 text-black px-8 py-4 rounded-lg text-lg font-semibold">
              Смотреть меню
            </button>
            <a href="tel:+79234680170" className="border-2 border-amber-500 text-amber-500 px-8 py-4 rounded-lg text-lg font-semibold">
              Позвонить нам
            </a>
          </div>
        </div>
      </section>

      <section id="menu" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-500 tracking-widest uppercase text-sm mb-4">Наши блюда</p>
            <h2 className="font-serif text-5xl md:text-6xl">Меню</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes.map(dish => (
              <div key={dish.id} className="bg-[#251f18] rounded-xl p-6 border border-amber-500/10 hover:border-amber-500/30 transition">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif text-2xl">{dish.name}</h3>
                  <span className="text-amber-500 font-semibold text-lg">{dish.price}</span>
                </div>
                <p className="text-gray-400">{dish.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-12">Полное меню и цены уточняйте по телефону</p>
        </div>
      </section>

      <section id="about" className="py-24 px-6 bg-[#15110d]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-500 tracking-widest uppercase text-sm mb-4">Наша история</p>
            <h2 className="font-serif text-5xl md:text-6xl">О нас</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Хан-Мангал — место, где традиции кавказской кухни встречаются с гостеприимством.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-amber-500">10+</div>
                  <div className="text-gray-400">Лет опыта</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-amber-500">50K+</div>
                  <div className="text-gray-400">Гостей</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-amber-500">100%</div>
                  <div className="text-gray-400">Свежесть</div>
                </div>
              </div>
            </div>
            <div className="bg-[#1a1510] rounded-2xl p-8 border border-amber-500/20">
              <div className="text-5xl mb-6">🔥</div>
              <h3 className="font-serif text-2xl mb-6">Наши принципы</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex gap-3"><span className="text-amber-500">✦</span>Готовим только на живом огне</li>
                <li className="flex gap-3"><span className="text-amber-500">✦</span>Мясо высшего качества</li>
                <li className="flex gap-3"><span className="text-amber-500">✦</span>Свежие ингредиенты</li>
                <li className="flex gap-3"><span className="text-amber-500">✦</span>Семейные рецепты</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contacts" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-500 tracking-widest uppercase text-sm mb-4">Свяжитесь с нами</p>
            <h2 className="font-serif text-5xl md:text-6xl">Контакты</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-[#251f18] rounded-xl p-8 text-center border border-amber-500/10">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="font-semibold text-lg mb-2">Адрес</h3>
              <p className="text-amber-500">Улица Тухачевского, 50/11<br/>город Кемерово</p>
            </div>
            <div className="bg-[#251f18] rounded-xl p-8 text-center border border-amber-500/10">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="font-semibold text-lg mb-2">Телефон</h3>
              <a href="tel:+79234680170" className="text-amber-500 text-xl">+7-923-468-01-70</a>
            </div>
            <div className="bg-[#251f18] rounded-xl p-8 text-center border border-amber-500/10">
              <div className="text-4xl mb-4">🕐</div>
              <h3 className="font-semibold text-lg mb-2">Режим работы</h3>
              <p className="text-gray-300">Ежедневно<br/>09:00 — 21:00</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-2xl p-12 text-center border border-amber-500/20">
            <h3 className="font-serif text-3xl mb-4">Забронировать стол</h3>
            <div className="flex gap-4 justify-center mt-6">
              <a href="tel:+79234680170" className="bg-amber-500 text-black px-8 py-3 rounded-lg font-semibold">
                📞 Позвонить
              </a>
              <a href="https://t.me/+79234680170" className="border-2 border-amber-500 text-amber-500 px-8 py-3 rounded-lg font-semibold">
                💬 Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-amber-500/20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="font-serif text-2xl text-amber-500 mb-2">Хан-Мангал</div>
          <p className="text-gray-500">Настоящий кавказский вкус в Кемерово</p>
        </div>
      </footer>
    </div>
  );
}
