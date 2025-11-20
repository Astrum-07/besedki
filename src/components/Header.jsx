import React, { useState, useEffect } from "react";

const LocationIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 mr-1.5 text-yellow-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);
const ChevronDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 ml-1 text-orange-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);
const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 mr-1 text-yellow-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);
const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 mr-2 text-gray-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 mr-2 text-gray-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);
const MenuIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);
const PhoneIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
);
const CloseIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const Header = () => {
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMobileMenuOpen]);

  return (
    <header className="shadow-sm">
      <div className="hidden lg:block">
        <div className="bg-[#3a281c] text-white text-sm">
          <div className="mycontainer py-2 flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <LocationIcon />
                <span>Ваш город:</span>
                <button className="flex items-center ml-1 font-semibold">
                  Константинополь
                  <ChevronDownIcon />
                </button>
              </div>
              <div className="flex items-center">
                <LocationIcon />
                <span>Наш офис: Москва, ул. Новокосимская д.7</span>
              </div>
            </div>
            <nav className="flex items-center space-x-6">
              <a href="#" className="hover:text-yellow-400">
                Статьи
              </a>
              <a href="#" className="hover:text-yellow-400">
                Оплата
              </a>
              <a href="#" className="hover:text-yellow-400">
                Гарантия
              </a>
              <a href="#" className="hover:text-yellow-400">
                Дилерам
              </a>
              <a href="#" className="hover:text-yellow-400">
                Вакансии
              </a>
            </nav>
          </div>
        </div>

        <div className="bg-[#fdfcf7] py-4">
          <div className="mycontainer flex justify-between items-center">
            <div className="flex items-center flex-col">
              <div className="flex space-x-1 mr-3">
                <div className="w-10 h-10 bg-orange-500 rounded-md"></div>
                <div className="w-10 h-10 bg-[#3a281c] rounded-md"></div>
                <div className="w-10 h-10 bg-yellow-400 rounded-md"></div>
              </div>
              <span className="text-gray-500 text-sm w-44">
                Логотип вашего магазина
              </span>
            </div>
            <div className="flex-1 mx-8">
              <div className="flex justify-center items-center space-x-4 text-xs text-gray-600 mb-2">
                <span className="flex items-center">
                  <CheckIcon /> Лучшие цены
                </span>
                <span className="flex items-center">
                  <CheckIcon /> Бесплатная доставка
                </span>
                <span className="flex items-center">
                  <CheckIcon /> Гарантия от 3х лет
                </span>
                <span className="flex items-center">
                  <CheckIcon /> Более 1 000 товаров
                </span>
              </div>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Поиск по каталогу..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button className="bg-yellow-400 text-black font-bold px-8 py-2 rounded-r-md hover:bg-yellow-500 transition-colors">
                  Найти
                </button>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center text-sm text-gray-600">
                <ClockIcon />
                <span>Ежедневно с 9:00 до 21:00</span>
              </div>
              <div className="text-right my-1">
                <a
                  href="tel:88008000000"
                  className="text-xl font-bold text-gray-800 block"
                >
                  8 (800) 800-00-00
                </a>
                <a
                  href="tel:84957000000"
                  className="text-lg text-gray-600 block"
                >
                  8 (495) 700-00-00
                </a>
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MailIcon />
                <a href="mailto:youremail@mailbox.ru">youremail@mailbox.ru</a>
              </div>
              <button className="bg-orange-500 text-white font-bold px-6 py-2 rounded-md hover:bg-orange-600 transition-colors">
                Заказать звонок
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 bg-white">
          <div className="mycontainer flex items-center justify-between">
            <div className="relative">
              <button
                onClick={() => setIsCatalogOpen(!isCatalogOpen)}
                className="bg-yellow-400 text-black font-bold px-6 py-3 flex items-center hover:bg-yellow-500 transition-colors"
              >
                <MenuIcon className="h-6 w-6 mr-2" />
                Каталог товаров
              </button>
              {isCatalogOpen && (
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-b-md w-64 z-10 border">
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Категория 1
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Категория 2
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Категория 3
                  </a>
                </div>
              )}
            </div>
            <nav className="flex items-center justify-between w-[70%] space-x-8 ml-8 text-gray-800">
              <a href="#" className="hover:text-orange-500">
                О компании
              </a>
              <a href="#" className="hover:text-orange-500">
                Отзывы
              </a>
              <a href="#" className="hover:text-orange-500">
                Наши работы
              </a>
              <a href="#" className="hover:text-orange-500">
                Доставка
              </a>
              <a href="#" className="hover:text-orange-500">
                Контакты
              </a>
            </nav>
          </div>
        </div>
      </div>

      <div className="lg:hidden bg-[#3a281c] fixed w-full z-50 ">
        <div className="mycontainer flex items-center justify-between h-16">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-white p-2"
          >
            <MenuIcon className="h-8 w-8" />
          </button>
          <div className="flex-1 mx-4">
            <input
              type="text"
              placeholder="Поиск по каталогу..."
              className="w-full bg-white text-sm px-4 py-2 rounded-lg focus:outline-none"
            />
          </div>
          <a href="tel:88008000000" className="text-white p-2">
            <PhoneIcon className="h-7 w-7" />
          </a>
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 h-full w-full bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      ></div>
      <div
        className={`fixed top-0 left-0 h-full w-4/5 max-w-sm bg-[#3a281c] text-white z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="font-bold text-lg">Меню</h2>
          <button onClick={() => setMobileMenuOpen(false)} className="p-2">
            <CloseIcon className="h-7 w-7" />
          </button>
        </div>
        <nav className="flex flex-col p-4 space-y-2 ">
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            О компании
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Отзывы
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Наши работы
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Доставка
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Контакты
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Статьи
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Оплата
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Гарантия
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Дилерам
          </a>
          <a href="#" className="p-3 rounded-md hover:bg-gray-700">
            Вакансии
          </a>
          <div className="pt-4 mt-4 border-t border-gray-700">
            <button className="w-full bg-orange-500 text-white font-bold px-6 py-3 rounded-md hover:bg-orange-600 transition-colors">
              Заказать звонок
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
