import React from 'react';

const Logo = () => (
    <div className="flex items-center">
        <div className="flex space-x-1 mr-3">
            <div className="w-8 h-8 bg-orange-500 rounded-md"></div>
            <div className="w-8 h-8 bg-white rounded-md"></div>
            <div className="w-8 h-8 bg-yellow-400 rounded-md"></div>
        </div>
        <span className="text-gray-400 text-sm w-24">Логотип вашего магазина</span>
    </div>
);

const SocialIcons = () => (
    <div className="flex items-center justify-center space-x-3 mt-2">
        <a href="#" className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16.6 7.4c-.3-.3-.8-.3-1.1 0L12 10.9 8.5 7.4c-.3-.3-.8-.3-1.1 0-.3.3-.3.8 0 1.1l3.5 3.5-3.5 3.5c-.3.3-.3.8 0 1.1.3.3.8.3 1.1 0L12 13.1l3.5 3.5c.3.3.8.3 1.1 0 .3-.3.3-.8 0-1.1L13.1 12l3.5-3.5c.3-.3.3-.8 0-1.1z"/></svg>
        </a>
        <a href="#" className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm-2-12h4v8h-4v-8z"/></svg>
        </a>
        <a href="#" className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 14c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/></svg>
        </a>
    </div>
);

const PaymentIcons = () => (
    <div className="flex items-center justify-center lg:justify-start flex-wrap gap-4">
        <img src="https://via.placeholder.com/50x30/ccc/000?text=VISA" alt="Visa" className="h-6" />
        <img src="https://via.placeholder.com/50x30/ccc/000?text=MC" alt="MasterCard" className="h-6" />
        <img src="https://via.placeholder.com/50x30/ccc/000?text=Maestro" alt="Maestro" className="h-6" />
        <img src="https://via.placeholder.com/50x30/ccc/000?text=Yandex" alt="Yandex" className="h-6" />
        <img src="https://via.placeholder.com/50x30/ccc/000?text=MIR" alt="Mir" className="h-6" />
    </div>
);


const Footer = () => {
    const buyerLinks = ['Доставка', 'Гарантия', 'Политика конфиденциальности', 'Отзывы', 'Наши работы'];
    const companyLinks = ['О Нас', 'Доставка и оплата', 'Наши работы', 'Контакты', 'Гарантия'];
    const categoryLinks = ['Беседки', 'Бани', 'Площадки', 'Дома', 'Перголы', 'Бренды'];

    return (
        <footer className="bg-[#2B2B2B] text-gray-300 font-sans">
            <div className="mycontainer py-10">

                {/* Desktop Version */}
                <div className="hidden lg:block">
                    <div className="flex justify-between items-center">
                        <Logo />
                        <div>
                            <p className="text-sm text-gray-400">Наш адрес:</p>
                            <p>Москва, ул. Новокосимская д.7</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">График работы:</p>
                            <p>Ежедневно с <span className="text-orange-500">9:00</span> до <span className="text-orange-500">21:00</span></p>
                        </div>
                        <button className="bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors">
                            Заказать звонок
                        </button>
                    </div>

                    <hr className="border-gray-700 my-8" />

                    <div className="grid grid-cols-5 gap-8">
                        <div>
                            <h4 className="font-bold mb-4">Для покупателей:</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                {buyerLinks.map(link => <li key={link}><a href="#" className="hover:text-white">{link}</a></li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">О компании:</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                {companyLinks.map(link => <li key={link}><a href="#" className="hover:text-white">{link}</a></li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Категории:</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                {categoryLinks.map(link => <li key={link}><a href="#" className="hover:text-white">{link}</a></li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Для регионов</h4>
                            <p className="text-sm text-gray-400">(звонок бесплатный)</p>
                            <a href="tel:88008000000" className="text-xl font-bold text-orange-500 block my-2">8 (800) 800-00-00</a>
                            <p className="text-sm text-gray-400">Email: <a href="mailto:youremail@mailbox.ru" className="text-white hover:underline">youremail@mailbox.ru</a></p>
                            <p className="text-sm text-gray-400 mt-4">Мы в соц.сетях:</p>
                            <SocialIcons />
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Для Москвы и Московской области</h4>
                            <a href="tel:84957000000" className="text-xl font-bold text-orange-500 block mb-2">8 (495) 700-00-00</a>
                            <a href="#" className="text-sm text-gray-400 hover:underline">Сообщить об ошибке на сайте</a>
                            <div className="text-xs text-gray-500 mt-4 space-y-1">
                                <p>ООО "Фаза Групп"</p>
                                <p>ИНН: 7751140879</p>
                                <p>ОГРН: 1187746275461</p>
                            </div>
                        </div>
                    </div>

                    <hr className="border-gray-700 my-8" />

                    <div className="flex justify-between items-center text-sm">
                        <div className="text-gray-400">
                            <a href="#" className="text-white hover:underline">Публичная оферта</a>
                            <p className="text-xs mt-1">2013-2021 - Товары для дач, деревянные конструкции под любые нужды</p>
                        </div>
                        <div>
                            <p className="text-gray-400 mb-2">Принимаем к оплате:</p>
                            <PaymentIcons />
                        </div>
                    </div>
                </div>

                {/* Mobile Version */}
                <div className="lg:hidden text-center">
                    <div className="flex justify-center mb-8">
                        <Logo />
                    </div>

                    <hr className="border-gray-700 my-8" />
                    
                    <div className="grid grid-cols-2 gap-8 text-left mb-8">
                        <div>
                            <h4 className="font-bold mb-4">Для покупателей:</h4>
                            <ul className="space-y-2 text-sm text-gray-400">{buyerLinks.slice(0, 5).map(link => <li key={link}><a href="#" className="hover:text-white">{link}</a></li>)}</ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">О компании:</h4>
                            <ul className="space-y-2 text-sm text-gray-400">{companyLinks.map(link => <li key={link}><a href="#" className="hover:text-white">{link}</a></li>)}</ul>
                        </div>
                    </div>
                     <div className="text-left">
                        <h4 className="font-bold mb-4">Категории:</h4>
                        <div className="grid grid-cols-2 gap-x-8">
                            <ul className="space-y-2 text-sm text-gray-400">{categoryLinks.slice(0, 3).map(link => <li key={link}><a href="#" className="hover:text-white">{link}</a></li>)}</ul>
                            <ul className="space-y-2 text-sm text-gray-400">{categoryLinks.slice(3).map(link => <li key={link}><a href="#" className="hover:text-white">{link}</a></li>)}</ul>
                        </div>
                    </div>

                    <hr className="border-gray-700 my-8" />

                    <h3 className="text-xl font-bold mb-6">Контакты</h3>
                    <div className="space-y-4">
                        <p>Наш адрес: <span className="font-semibold text-white">Москва, ул. Новокосимская д.7</span></p>
                        <p>График работы: <span className="font-semibold text-white">Ежедневно с <span className="text-orange-500">9:00</span> до <span className="text-orange-500">21:00</span></span></p>
                        <div className="py-4">
                            <p className="text-sm text-gray-400">Для регионов (звонок бесплатный)</p>
                            <a href="tel:88008000000" className="text-2xl font-bold text-orange-500">8 (800) 800-00-00</a>
                            <p className="text-sm text-gray-400 mt-2">Для Москвы и Московской области</p>
                            <a href="tel:84957000000" className="text-2xl font-bold text-orange-500">8 (495) 700-00-00</a>
                        </div>
                        <button className="bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 w-full">
                            Заказать звонок
                        </button>
                        <p>Email: <a href="mailto:youremail@mailbox.ru" className="font-semibold text-white hover:underline">youremail@mailbox.ru</a></p>
                        <p>Мы в соц.сетях:</p>
                        <SocialIcons />
                        <a href="#" className="text-sm text-gray-400 hover:underline pt-2 inline-block">Сообщить об ошибке на сайте</a>
                    </div>
                    
                    <hr className="border-gray-700 my-8" />

                    <div className="space-y-6">
                        <p className="text-gray-400">Принимаем к оплате:</p>
                        <PaymentIcons />
                        <div className="text-xs text-gray-500 space-y-1">
                            <p>ООО "Фаза Групп"</p>
                            <p>ИНН: 7751140879, ОГРН: 1187746275461</p>
                        </div>
                         <div className="text-gray-400 text-sm">
                            <a href="#" className="text-white hover:underline">Публичная оферта</a>
                            <p className="text-xs mt-1">2013-2021 - Товары для дач, деревянные конструкции под любые нужды</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;