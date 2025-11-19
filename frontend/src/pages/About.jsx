import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image from '../images/Basava.jpg';

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  return (
    <div className="about-page font-sans text-gray-800">
      <section className="about-hero relative bg-gradient-to-r from-orange-500 to-orange-600 min-h-[70vh] text-white overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="container mx-auto px-4 py-20 relative z-10 flex flex-col md:flex-row items-center">
          <div className="hero-text md:w-1/2 mb-12 md:mb-0" data-aos="fade-right">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">About Bandhavya Matrimony</h1>
            <p className="text-xl md:text-2xl opacity-90">Connecting Hearts, Building Relationships Since 2010</p>
          </div>
          <div className="hero-image md:w-1/2 flex justify-center" data-aos="fade-left">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-orange-500/20 rounded-lg"></div>
              {/* <img 
                src="/images/about-story-img.jpg" 
                alt="Our Story" 
                className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-500 max-w-md"
              /> */}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
            <path fill="#ffffff" fillOpacity="1" d="M0,96L48,122.7C96,149,192,203,288,224C384,245,480,235,576,202.7C672,171,768,117,864,101.3C960,85,1056,107,1152,122.7C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      <section className="mission-section py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800" data-aos="fade-up">
            Our Commitment to Excellence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="mission-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-gray-800">Our Mission</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                To provide a trusted platform for Lingayatha community members to find their perfect life partners through authentic matches, cultural understanding, and personalized service.
              </p>
            </div>
            
            <div className="mission-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-gray-800">Our Vision</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                To be the most preferred matrimonial service for the Lingayatha community, known for integrity, reliability, and successful marriages built on shared values and traditions.
              </p>
            </div>
            
            <div className="mission-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-gray-800">Our Promise</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Every profile is verified, every match is meaningful, and every relationship we help build is based on trust, compatibility, and cultural harmony.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="story-section py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="story-text md:w-1/2" data-aos="fade-right">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Bhandhavya Matrimony was founded in 2010 with a simple yet profound vision: to create meaningful connections within the Lingayatha community while preserving our rich cultural heritage and values.
                </p>
                <p>
                  What started as a small initiative to help families find suitable matches has grown into Karnataka's most trusted matrimonial platform. Over the years, we've successfully helped thousands of individuals find their life partners, building strong families rooted in Lingayatha traditions.
                </p>
                <p>
                  Our name "Bhandhavya" symbolizes the deep bonds and relationships we help create — bonds that last a lifetime and strengthen our community fabric.
                </p>
              </div>

              <div className="stats-grid grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
                <div className="stat-item p-4 bg-orange-50 rounded-lg text-center transform hover:scale-105 transition-transform duration-300" data-aos="zoom-in" data-aos-delay="100">
                  <h4 className="text-4xl font-bold text-orange-500 mb-2">5000+</h4>
                  <p className="text-gray-600">Successful Matches</p>
                </div>
                <div className="stat-item p-4 bg-orange-50 rounded-lg text-center transform hover:scale-105 transition-transform duration-300" data-aos="zoom-in" data-aos-delay="200">
                  <h4 className="text-4xl font-bold text-orange-500 mb-2">12+</h4>
                  <p className="text-gray-600">Years of Service</p>
                </div>
                <div className="stat-item p-4 bg-orange-50 rounded-lg text-center transform hover:scale-105 transition-transform duration-300" data-aos="zoom-in" data-aos-delay="300">
                  <h4 className="text-4xl font-bold text-orange-500 mb-2">50+</h4>
                  <p className="text-gray-600">Cities Covered</p>
                </div>
                <div className="stat-item p-4 bg-orange-50 rounded-lg text-center transform hover:scale-105 transition-transform duration-300" data-aos="zoom-in" data-aos-delay="400">
                  <h4 className="text-4xl font-bold text-orange-500 mb-2">98%</h4>
                  <p className="text-gray-600">Customer Satisfaction</p>
                </div>
              </div>
            </div>
            
          <div className="story-image md:w-1/2" data-aos="fade-left">
                <div className="relative">
                  <div className="absolute -inset-4 rounded-lg transform rotate-3 align-right"></div>
                  <img 
                    src={image} 
                    alt="Community Celebration" 
                    className="rounded-xl relative z-10 transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

          </div>
        </div>
      </section>

      <section className="values-section py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800 text-center" data-aos="fade-up">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="value-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4 text-center text-gray-800">Trust & Integrity</h4>
              <p className="text-gray-600 text-center">We maintain the highest standards of honesty and transparency in all our matchmaking processes.</p>
            </div>
            
            <div className="value-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4 text-center text-gray-800">Cultural Preservation</h4>
              <p className="text-gray-600 text-center">We honor and preserve Lingayatha traditions while helping modern couples find compatibility.</p>
            </div>
            
            <div className="value-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7a4 4 0 00-8 0" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4 text-center text-gray-800">Privacy First</h4>
              <p className="text-gray-600 text-center">Your personal information and search preferences are protected with utmost confidentiality.</p>
            </div>
            
            <div className="value-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="400">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4 text-center text-gray-800">Personal Touch</h4>
              <p className="text-gray-600 text-center">We provide personalized assistance and guidance throughout your partner search journey.</p>
            </div>
            
            <div className="value-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="500">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4 text-center text-gray-800">Quality Assurance</h4>
              <p className="text-gray-600 text-center">Every profile undergoes thorough verification to ensure authenticity and reliability.</p>
            </div>
            
            <div className="value-card p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="600">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-4 text-center text-gray-800">Community Focus</h4>
              <p className="text-gray-600 text-center">We're committed to strengthening the Lingayatha community through meaningful alliances.</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default About;
