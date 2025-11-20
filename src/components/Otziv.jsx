import React from 'react';


import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';


const StarIcon = ({ isFilled }) => (
  <svg
    className={`w-5 h-5 ${isFilled ? 'text-yellow-400' : 'text-gray-300'}`}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);


const PrevArrow = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>;
const NextArrow = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>;


const Otziv = () => {

    const reviewsData = [
        { name: 'Алексей С.А.', date: '28 июня 2021', rating: 5, score: 4.8, text: '«Цена хорошая, все соответствует ожиданиям. Подбирала перголу для своего участка. Также мне хотелось бы отметить вежливость работников компании, все подробно рассказали. Я считаю этот магазин отличным. И наверняка буду покупать снова или советовать коллегам.»' },
        { name: 'Елена В.П.', date: '15 июня 2021', rating: 5, score: 5.0, text: '«Отличный сервис и качество продукции! Заказывали детскую площадку, дети в восторге. Сборка прошла быстро и профессионально. Большое спасибо, будем рекомендовать друзьям.»' },
        { name: 'Иван И.К.', date: '02 июня 2021', rating: 4, score: 4.5, text: '«В целом все понравилось. Была небольшая задержка с доставкой, но менеджер всегда был на связи. Качество бани на высоте, именно то, что мы искали. Спасибо за вашу работу.»' },
        { name: 'Мария А.Н.', date: '25 мая 2021', rating: 5, score: 4.9, text: '«Долго выбирали беседку и остановились на этой компании. Не пожалели! Все наши пожелания учли, изготовили и доставили в срок. Теперь это любимое место отдыха всей семьи.»' },
    ];

    return (
        <section className="py-12 bg-[#f8f7f2]">
            <div className="mycontainer">
                <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-gray-900">
                    Отзывы наших клиентов
                </h2>

                <div className="relative">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation={{
                            nextEl: '.review-swiper-button-next',
                            prevEl: '.review-swiper-button-prev',
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="!pb-4" // Paginatsiya uchun joy
                    >
                        {reviewsData.map((review, index) => (
                            <SwiperSlide key={index}>
                                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 h-full flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="font-bold text-lg text-gray-900">{review.name}</h3>
                                            <p className="text-sm text-gray-500">{review.date}</p>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <div className="flex">
                                                {[...Array(5)].map((_, i) => (
                                                    <StarIcon key={i} isFilled={i < review.rating} />
                                                ))}
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">Общая оценка: ({String(review.score).replace('.', ',')})</p>
                                        </div>
                                    </div>
                                    <hr className="mb-4" />
                                    <p className="text-gray-700 text-sm leading-relaxed flex-grow">
                                        {review.text}
                                    </p>
                                    <a href="#" className="text-orange-500 font-semibold mt-4 hover:underline">
                                        Читать полностью
                                    </a>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    

                    <div className="review-swiper-button-prev absolute top-1/2 -left-4 sm:-left-6 transform -translate-y-1/2 z-10 cursor-pointer bg-white rounded-full shadow-md w-10 h-10 flex items-center justify-center hover:bg-gray-100">
                        <PrevArrow/>
                    </div>
                    <div className="review-swiper-button-next absolute top-1/2 -right-4 sm:-right-6 transform -translate-y-1/2 z-10 cursor-pointer bg-white rounded-full shadow-md w-10 h-10 flex items-center justify-center hover:bg-gray-100">
                        <NextArrow/>
                    </div>
                </div>

                <div className="text-center mt-10">
                    <button className="bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors">
                        Открыть все отзывы
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Otziv;