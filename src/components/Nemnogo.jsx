import React from 'react';


import Zavod from "../assets/zavod.png";


const QuoteIcon = () => (
    <svg className="w-12 h-12 text-orange-500 absolute -top-5 -left-2" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.5 10c-1.1 0-2 .9-2 2s.9 2 2 2h2v3c0 1.1-.9 2-2 2s-2-.9-2-2H2c0 3.31 2.69 6 6 6h1c1.1 0 2-.9 2-2v-7c0-1.1-.9-2-2-2h-2.5zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2h2v3c0 1.1-.9 2-2 2s-2-.9-2-2h-2.5c0 3.31 2.69 6 6 6h1c1.1 0 2-.9 2-2v-7c0-1.1-.9-2-2-2h-2.5z"/>
    </svg>
);


const Nemnogo = () => {
    return (
        <section className="py-16 bg-white font-sans">
            <div className="mycontainer">
                <div className="max-w-xl mb-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                        Немного о нас
                    </h2>
                    <hr className="mt-2 border-t-4 border-orange-500 w-32" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <div className="text-gray-700 leading-relaxed">
                        <p className="mb-8">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. At lacus integer nunc, ornare ipsum lorem nulla est. Augue eros adipiscing nec senectus duis nibh. In faucibus adipiscing tellus enim, consequat integer accumsan. Ultrices ipsum nulla consequat malesuada enim mollis est.
                        </p>
                        
                        <div className="relative bg-[#f8f7f2] p-8 rounded-lg">
                            <QuoteIcon />
                            <p className="mb-4">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. At lacus integer nunc, ornare ipsum lorem nulla est. Augue eros adipiscing nec senectus duis nibh. In faucibus adipiscing tellus enim, consequat integer accumsan. Ultrices ipsum nulla consequat malesuada enim mollis est. Venenatis, sagittis, amet ornare donec purus suscipit nam sodales. Varius sit amet nullam dictumst massa consequat odio faucibus.
                            </p>
                            <footer className="text-sm text-gray-500">
                                Никита Данилов, Руководитель компании
                            </footer>
                        </div>
                    </div>


                    <div className="lg:order-first"> 
                        <div className="bg-white p-2 rounded-xl shadow-lg">
                            <img 
                                src={Zavod} 
                                alt="Производство" 
                                className="w-full h-auto object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Nemnogo;