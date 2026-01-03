
import React from 'react';
import { PRODUCT_CATEGORIES, getWhatsAppLink } from '../constants/data';

const Products: React.FC = () => {
  return (
    <div className="fade-in bg-white">
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Curated Collections</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Discover a wide array of premium supplies and professional services. We specialize in quality items that empower students and professionals alike.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {PRODUCT_CATEGORIES.map((category, index) => (
              <div 
                key={category.title} 
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <img 
                      src={category.image} 
                      alt={category.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">{category.title}</h2>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {category.description}
                  </p>
                  <a
                    href={getWhatsAppLink(`Hi Ammi Ki Dukaan, I'm interested in learning more about your ${category.title} collection.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-tata-blue font-bold border-b-2 border-tata-blue pb-1 hover:text-[#16367a] hover:border-[#16367a] transition-all"
                  >
                    <span>Inquire about this collection</span>
                    <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Request CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-6">Looking for something specific?</h2>
          <p className="text-gray-600 mb-10 max-w-xl mx-auto">
            We offer sourcing services for unique stationery and creative items not listed above. Contact our sourcing team via WhatsApp.
          </p>
          <a
            href={getWhatsAppLink("Hello! I am looking for a specific stationery item from Ammi Ki Dukaan and would like to know if you can source it for me.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-10 py-4 rounded-md inline-flex items-center space-x-3"
          >
            <i className="fa-brands fa-whatsapp text-xl"></i>
            <span>Special Request via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Products;
