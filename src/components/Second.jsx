import React, { useState } from 'react';
import { PRODUCT } from '../api';

const Second = () => {
  const categories = ['Беседки', 'Бани', 'Площадки', 'Дома', 'Перголы', 'Бренды'];
  const [activeTab, setActiveTab] = useState('Беседки');

  return (
    <div className="">
      <section className="py-8 bg-white font-sans">
        <div className="mycontainer">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Акционные модели
            </h2>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors whitespace-nowrap">
              Все товары 
            </a>
          </div>

          <div className="border-b border-gray-200">
            <div className="overflow-x-auto">
              <div className="flex whitespace-nowrap">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveTab(category)}
                    className={`py-3 px-6 text-lg transition-colors duration-200 focus:outline-none 
                      ${
                        activeTab === category
                          ? 'text-gray-900 font-bold border-b-4 border-orange-500'
                          : 'text-gray-500 hover:bg-gray-200 bg-[#f8f7f2]'
                      }`
                    }
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className='mycontainer grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2'>
        {PRODUCT.map((item) => {
          return (
            <div className="w-full max-w-sm p-4 bg-white border border-solid border-gray-200">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover rounded-lg"
              />

              <div className="flex justify-between text-gray-500 text-sm mt-2">
                <span>Артикул:</span>
                <span>{item.id}</span>
              </div>

              <h2 className="text-lg font-semibold mt-1 leading-tight">
                {item.title}
              </h2>

              <div className="mt-3 space-y-1 text-sm">
                <div className="flex justify-between border-b border-dotted">
                  <span className="flex items-center gap-1">📏 Размеры:</span>
                  <span>{item.specs.size}</span>
                </div>

                <div className="flex justify-between border-b border-dotted">
                  <span className="flex items-center gap-1">📐 Площадь:</span>
                  <span>{item.specs.area}</span>
                </div>

                <div className="flex justify-between border-b border-dotted">
                  <span className="flex items-center gap-1">👥 Вместимость:</span>
                  <span>{item.specs.capacity}</span>
                </div>

                <div className="flex justify-between border-b border-dotted">
                  <span className="flex items-center gap-1">🛡 Гарантия:</span>
                  <span>{item.specs.guarantee}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-2">
                  <span className="line-through text-gray-400">{item.oldPrice}</span>
                  <span className="bg-yellow-400 text-black px-2 py-0.5 rounded text-sm font-semibold">
                    {item.discount}
                  </span>
                </div>
                <div className="text-2xl font-bold text-red-600">{item.price}</div>
              </div>

              <button className="w-full mt-3 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg">
                Купить
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Second;