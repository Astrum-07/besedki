import React from 'react';

import Show from "../assets/img/Banner.png"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const Icon1 = () => <svg className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;
const Icon2 = () => <svg className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>;
const Icon3 = () => <svg className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"></path><path d="M12 6v6l4 2"></path></svg>;
const Icon4 = () => <svg className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12 12 0 0012 21.944a12 12 0 008.618-3.04A11.955 11.955 0 0112 2.944z"></path></svg>;
const Icon5 = () => <svg className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"></path></svg>;

const Showcase = () => {
  const heroData = { title: "Беседки под ключ", subtitle: "за 7 дней" };
  const slidesData = [
    { image: Show, alt: "Беседка на траве" }, 
    { image: Show, alt: "Другая беседка" },
    { image: Show, alt: "Третья беседка" },
  ];
  const benefitsData = [
    { icon: <Icon1 />, text: 'Изготавливаем конструкции по вашему дизайн-проекту' },
    { icon: <Icon2 />, text: 'Изготовили более 2 400 деревянных конструкций' },
    { icon: <Icon3 />, text: 'Собственное производство площадью 6 000 м²' },
    { icon: <Icon5 />, text: 'Производим изделия из дерева с 1998 года', mobileHidden: true },
    { icon: <Icon4 />, text: 'Гарантия от 3х лет на все конструкции' }
  ];

  return (
    <section className="py-8 bg-white lg:bg-[#f8f7f2] pt-20">
      <div className="mycontainer">
        <div className="relative rounded-lg overflow-hidden">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            className="w-full aspect-video lg:aspect-[2.5/1]"
          >
            {slidesData.map((slide, index) => (
              <SwiperSlide key={index}>
                <img src={slide.image} alt={slide.alt} className="w-full h-full object-cover" />
              </SwiperSlide>
            ))}
          </Swiper>
          
          <div className="absolute inset-0 bg-black/30 z-10"></div>
          
          <div className="absolute top-1/2 left-4 sm:left-8 lg:left-16 transform -translate-y-1/2 text-white z-20">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold">{heroData.title}</h1>
            <p className="text-4xl sm:text-5xl lg:text-7xl font-bold">{heroData.subtitle}</p>
          </div>
          
          <div className="hidden lg:flex absolute bottom-0 left-0 w-full z-20 ">
              <div className="bg-orange-500 text-white flex items-center justify-center space-x-16 text-xl font-semibold py-5 max-w-[calc(100%-500px)] rounded-tr-xl">
                  <span>Выгода до 24%</span>
                  <span>Сборка за 1 день</span>
              </div>
          </div>
        </div>

        <div className="lg:hidden mt-6">
            <button className="w-full bg-yellow-400 text-black font-bold text-lg py-3 rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                Каталог товаров
            </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 text-center pt-8">
          {benefitsData.map((benefit, index) => (
            <div key={index} className={`flex flex-col items-center p-2 sm:p-4 ${benefit.mobileHidden ? 'hidden lg:flex' : 'flex'}`}>
              <div className="bg-gray-100 rounded-full p-3 sm:p-4">
                {benefit.icon}
              </div>
              <p className="text-xs sm:text-sm text-gray-700 mt-2">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;