import React from 'react';


const ArticleCard = ({ title, date, excerpt }) => (
    <div className="flex flex-col">

        <div className="bg-gray-200 aspect-video w-full rounded-lg mb-4"></div>
        
        <h3 className="text-xl font-semibold text-orange-500">{title}</h3>
        <p className="text-sm text-gray-400 my-2">{date}</p>
        <p className="text-gray-600 text-sm leading-relaxed flex-grow">
            {excerpt}
        </p>
        <a href="#" className="text-gray-400 text-sm mt-3 hover:text-orange-500 self-start">
            Читать далее 
        </a>
    </div>
);

const Stat = () => {

    const articlesData = [
        { title: 'Как выбрать беседку для дачи', date: '19 сентября 2021', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare felis faucibus turpis justo, ipsum sed sit. Nist mauris adipiscing congue tortor bibendum condimentum sociis lorem. Nibth ut ornare nec est pharetra, tortor egestas quam non. Aenean felis sed mauris eu. Nisi pellentesque.' },
        { title: 'Как выбрать беседку для дачи', date: '19 сентября 2021', excerpt: 'Дружная команда инженеров, наладчиков и мастеров высокого класса с большим вниманием и любовью относится к своей работе.' },
        { title: 'Как выбрать беседку для дачи', date: '19 сентября 2021', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisi sit vitae vitae, sed tellus. Semper vitae, et sed sed magna. At magna diam praesent amet, phasellus gravida. Sagittis ut odio dignissim pellentesque. Tincidunt suspendisse quam aliquam mus placerat platea facilis libero, platea. Etiam lacus, pellentesque molestie feugiat. Aliquam interdum varius nunc sed pellentesque mattis.' },
        { title: 'Как выбрать беседку для дачи', date: '19 сентября 2021', excerpt: 'Дружная команда инженеров, наладчиков и мастеров высокого класса с большим вниманием и любовью относится к своей работе.' },
        { title: 'Как выбрать беседку для дачи', date: '19 сентября 2021', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare felis faucibus turpis justo, ipsum sed sit. Nist mauris adipiscing congue tortor bibendum condimentum sociis lorem. Nibth ut ornare nec est pharetra, tortor egestas quam non. Aenean felis sed mauris eu. Nisi pellentesque.' },
        { title: 'Как выбрать беседку для дачи', date: '19 сентября 2021', excerpt: 'Дружная команда инженеров, наладчиков и мастеров высокого класса с большим вниманием и любовью относится к своей работе.' },
    ];

    return (
        <section className="py-16 bg-white font-sans">
            <div className="mycontainer">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10">
                    Статьи, новости и обзоры
                </h2>

                {/* Maqolalar setkasi */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {articlesData.map((article, index) => (
                        <ArticleCard 
                            key={index}
                            title={article.title}
                            date={article.date}
                            excerpt={article.excerpt}
                        />
                    ))}
                </div>
                

                <div className="text-center mt-12 lg:hidden">
                    <button className="bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors w-full sm:w-auto">
                        Больше статей
                    </button>
                </div>


                <div className="mt-20 text-center">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                        Хотите быть в курсе выгодных предложений, акций и новинок?
                    </h3>
                    <form className="flex flex-col lg:flex-row items-center justify-between gap-4  mx-auto">
                        <input 
                            type="text" 
                            placeholder="Имя"
                            className="w-full lg:w-1/3 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                        <input 
                            type="email" 
                            placeholder="Email"
                            className="w-full lg:w-1/3 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                        <button 
                            type="submit"
                            className="w-full lg:w-auto bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors flex-shrink-0"
                        >
                            Подписаться
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Stat;