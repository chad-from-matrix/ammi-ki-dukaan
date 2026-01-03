
import React from 'react';
import { Link } from 'react-router-dom';
import { getWhatsAppLink } from '../constants/data';

const Home: React.FC = () => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="z-10">
              <div className="flex flex-col mb-8">
                <div className="inline-block px-4 py-1.5 mb-2 text-xs font-semibold tracking-widest text-tata-blue uppercase bg-blue-50 rounded-full self-start">
                  Professional & Creative
                </div>
                <div className="text-sm font-medium text-goprakritik-green italic">
                  In alliance with GoPrakritik
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] mb-8">
                A One-Stop World of <span className="text-tata-blue">Stationery</span> and <span className="highlighter">Creativity</span>.
              </h1>
              <p className="text-tata-blue font-semibold text-xl mb-4 italic">
                Ammi Ki Dukaan – Bachchon ka Jahan
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-lg">
                From premium writing tools to advanced printing services, Ammi Ki Dukaan provides reliable supplies for individual artisans and large-scale educational institutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" className="btn-primary px-8 py-4 rounded-md font-medium text-center">
                  Explore Products
                </Link>
                <a
                  href={getWhatsAppLink("Hello! I'm interested in a bulk quotation from Ammi Ki Dukaan.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white border border-gray-200 text-gray-700 hover:border-tata-blue hover:text-tata-blue transition-all rounded-md font-medium text-center flex items-center justify-center space-x-2"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                  <span>Institutional Inquiry</span>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://res.cloudinary.com/duik3dpki/image/upload/v1767468508/4684029b998487badf0355370af0666f_wwnvc2.jpg" 
                  alt="Modern Stationery Showcase" 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Message Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Elegance Meets Utility</h2>
          <div className="w-16 h-1 bg-tata-blue mx-auto mb-10"></div>
          <p className="text-xl text-gray-600 leading-relaxed italic">
            "At Ammi Ki Dukaan, we believe that the right tools can inspire brilliance. Whether it is a child's first notebook or a school's annual printing requirement, we bring the same level of commitment and quality to every piece we deliver."
          </p>
        </div>
      </section>

      {/* Categories Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Offerings</h2>
              <p className="text-gray-500">Carefully curated supplies for every need.</p>
            </div>
            <Link to="/products" className="text-tata-blue font-semibold flex items-center space-x-2 hover:underline">
              <span>View All Categories</span>
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group">
              <div className="aspect-video mb-6 overflow-hidden rounded-lg">
                <img src="https://res.cloudinary.com/duik3dpki/image/upload/v1767321566/d83c5b0a67203595092a22c09b67887b_1_uf2dg7.jpg" alt="Stationery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Fine Writing & Paper</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Elegant pens, journals, and specialty papers for personal and professional use.</p>
            </div>
            <div className="group">
              <div className="aspect-video mb-6 overflow-hidden rounded-lg">
                <img src="https://res.cloudinary.com/duik3dpki/image/upload/v1767321567/c7482cb620e79b6e59f29cc53918d5a7_lusvd4.jpg" alt="Coding" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Digital & Print Solutions</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Professional printing and digital assets tailored for modern business and academic needs.</p>
            </div>
            <div className="group">
              <div className="aspect-video mb-6 overflow-hidden rounded-lg">
                <img src="https://res.cloudinary.com/duik3dpki/image/upload/v1767321567/eafbaef331e400c32bde4b0130790e0b_dnuztb.jpg" alt="Crafts" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Craft & Creativity</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Tools and supplies for artisans, students, and DIY enthusiasts.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
