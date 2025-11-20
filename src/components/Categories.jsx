import React from 'react';


import BesedkaImg from '../assets/besedka.png';
import BanyaImg from '../assets/banya.png';
import PlaygroundImg from '../assets/playground.png';
import PergolaImg from '../assets/pergola.png';
import HouseImg from '../assets/house.png';
import BrandImg from '../assets/brand-star.png';

const Categories = () => {
    const categoriesData = [
        {
            title: 'Беседки',
            image: BesedkaImg,
            subcategories: [
                'Подкатегория 1', 'Подкатегория 2', 'Подкатегория 3',
                'Подкатегория 4', 'Подкатегория 5', 'Подкатегория 6'
            ],

            gridConfig: 'lg:row-span-2',
            mobileTitle: 'Беседки'
        },
        {
            title: 'Бани',
            image: BanyaImg,
            subcategories: ['Подкатегория 1', 'Подкатегория 2', '--'],
            gridConfig: '',
            mobileTitle: 'Бани'
        },
        {
            title: 'Детские площадки',
            image: PlaygroundImg,
            subcategories: [
                'Подкатегория 1', 'Подкатегория 2', 'Подкатегория 3',
                'Подкатегория 4', 'Подкатегория 5'
            ],

            gridConfig: '', 
            mobileTitle: 'Площадки'
        },
        {
            title: 'Перголы',
            image: PergolaImg,
            subcategories: ['Подкатегория 1', 'Подкатегория 2', '--'],
            gridConfig: '',
            mobileTitle: 'Перголы'
        },
        {
            title: 'Дома',
            image: HouseImg,
            subcategories: [
                'Подкатегория 1', 'Подкатегория 2', 'Подкатегория 3', 'Подкатегория 4'
            ],

            gridConfig: '',
            mobileTitle: 'Дома'
        },
        {
            title: 'Бренды',
            image: BrandImg,
            subcategories: ['Подкатегория 1', 'Подкатегория 2', '--'],
            gridConfig: '',
            mobileTitle: 'Бренды'
        },
    ];

    return (
        <section className="py-12 bg-white">
            <div className="mycontainer">
                <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">Категории</h2>

            
                <div className="hidden lg:grid grid-cols-3 gap-6 auto-rows-min">
                    {categoriesData.map((cat, index) => (
                        <div key={index} className={`relative bg-[#fffbeb] rounded-xl p-8 overflow-hidden transition-shadow hover:shadow-lg ${cat.gridConfig}`}>
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold mb-4">{cat.title}</h3>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-gray-700">
                                    {cat.subcategories.map((sub, i) => (
                                        <a key={i} href="#" className="hover:text-orange-500">{sub}</a>
                                    ))}
                                </div>
                            </div>
                            <img 
                                src={cat.image} 
                                alt={cat.title} 
                                className={`absolute z-0 
                                    ${index === 0 ? 'w-full bottom-0 right-0' : 'w-48'} 
                                    ${index !== 0 ? 'top-1/2 right-8 transform -translate-y-1/2' : ''}
                                `}
                            />
                        </div>
                    ))}
                </div>

              
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4">
                    {categoriesData.map((cat, index) => (
                        <a href="#" key={index} className="bg-[#f8f7f2] rounded-xl p-4 flex items-center justify-between transition-shadow hover:shadow-md">
                            <h3 className="text-xl font-semibold text-gray-800">{cat.mobileTitle}</h3>
                            <img src={cat.image} alt={cat.mobileTitle} className="w-24 h-auto" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;