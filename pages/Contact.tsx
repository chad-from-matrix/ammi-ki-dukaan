
import React from 'react';
import { getWhatsAppLink } from '../constants/data';

const Contact: React.FC = () => {
  return (
    <div className="fade-in bg-white">
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Get in Touch</h1>
          <p className="text-lg text-gray-500 max-w-2xl">
            We prioritize direct communication to ensure your needs are met with precision. Connect with us via WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <div className="space-y-12">
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Direct Communication</h3>
                  <a
                    href={getWhatsAppLink("Hi Ammi Ki Dukaan, I have a general inquiry about your products and services.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 group"
                  >
                    <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                      <i className="fa-brands fa-whatsapp text-2xl"></i>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Message us on WhatsApp</p>
                      <p className="text-xl font-bold text-gray-900">+91 62071 71523</p>
                    </div>
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Visit Our Store</h3>
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-blue-50 text-tata-blue rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-location-dot text-2xl"></i>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Physical Location</p>
                      <p className="text-xl font-bold text-gray-900 leading-relaxed">
                        Ammi Ki Dukaan Stationery & Crafts<br />
                        Shop No. 2, Barinagar,<br />
                        Telco, PIN-831004
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Business Hours</h3>
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-clock text-2xl"></i>
                    </div>
                    <div>
                      <p className="text-lg font-medium text-gray-700">Mon - Sat: 9:00 AM - 10:00 PM</p>
                      <p className="text-sm text-gray-400">Closed on friday and National Holidays</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual/Map Placeholder */}
            <div>
              <div className="h-full min-h-[400px] bg-gray-100 rounded-2xl overflow-hidden relative group">
                {/* Simulated Map / Store Front Visual */}
                <img 
                  src="https://picsum.photos/id/1/1200/800" 
                  alt="Our Location" 
                  className="w-full h-full object-cover filter saturate-50 contrast-125"
                />
                <div className="absolute inset-0 bg-tata-blue/10"></div>
                <div className="absolute bottom-8 left-8 right-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-2">Finding Us</h4>
                  <p className="text-sm text-gray-500 mb-4">Located right next to the Central Library. Ample parking available for institutional vehicles.</p>
                  <button className="text-tata-blue text-sm font-bold flex items-center space-x-2">
                    <span>Open in Google Maps</span>
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Brand Footer Message */}
      <section className="py-24 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 uppercase tracking-widest">Connect with Professionalism</h2>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Whether you are an individual looking for a specific pen or a school administrator planning for the next academic year, we are here to assist with expert advice and reliable supply solutions.
          </p>
          <div className="inline-flex space-x-4">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-tata-blue hover:border-tata-blue transition-colors cursor-pointer">
              <i className="fa-brands fa-instagram"></i>
            </div>
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-tata-blue hover:border-tata-blue transition-colors cursor-pointer">
              <i className="fa-brands fa-linkedin-in"></i>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
