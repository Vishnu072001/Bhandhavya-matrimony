import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import backgroundImage from '../images/karnataka.jpg';

const Home = () => {

  // ⭐ FIX: Initialize AOS so that animations work on FIRST PAGE LOAD
  useEffect(() => {
    setTimeout(() => {
      AOS.init({
        duration: 800,
        once: true,
      });
      AOS.refresh();
    }, 200);
  }, []);

  return (
    <div className="home">
      <section
        className="relative min-h-screen flex items-center justify-center text-white bg-gradient-to-r from-orange-600 to-orange-400"
      >
        <div className="absolute inset-0" style={{ 
          backgroundImage: `url(${backgroundImage})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          opacity: '0.2'
        }}></div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-orange-900/50"></div>

        <div className="relative z-10 text-center px-4" data-aos="fade-up">
          <h1 className="text-7xl md:text-8xl font-extrabold tracking-wide mb-4" style={{ fontFamily: 'Noto Sans Kannada, sans-serif' }}>
            ಭಾಂಧವ್ಯ
          </h1>
          <h2 className="text-4xl mt-4 font-semibold">Lingayatha Matrimony</h2>
          <p className="mt-8 text-2xl max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'Noto Sans Kannada, sans-serif' }}>
            ಭಾಂಧವ್ಯ ಮ್ಯಾಟ್ರಿಮೋನಿ - ಇದು ಕರ್ನಾಟಕದ ಒಂದು ಪ್ರಸಿದ್ಧ ವಿವಾಹ ಮಧ್ಯಸ್ಥಿಕೆ ಸೇವೆ
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
            <path fill="#fff" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 mb-16 text-center" data-aos="fade-up">
            Why Choose <span className="text-orange-600">Bandhavya Matrimony</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="p-8 bg-gradient-to-b from-orange-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-gray-800">Verified Profiles</h3>
              <p className="text-gray-600 text-center">All profiles are thoroughly verified for authenticity and trust.</p>
            </div>

            <div className="p-8 bg-gradient-to-b from-orange-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-gray-800">Smart Matching</h3>
              <p className="text-gray-600 text-center">Advanced algorithms to help you find your perfect life partner.</p>
            </div>

            <div className="p-8 bg-gradient-to-b from-orange-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7a4 4 0 00-8 0" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-gray-800">Privacy & Security</h3>
              <p className="text-gray-600 text-center">Your privacy and data security are our top priorities.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
