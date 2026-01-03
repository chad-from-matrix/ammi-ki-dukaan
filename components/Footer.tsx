
import React from 'react';
import { Link } from 'react-router-dom';
import { NAVIGATION_LINKS, getWhatsAppLink } from '../constants/data';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex flex-col mb-4">
              <span className="text-xl font-bold text-tata-blue leading-none">AMMI KI DUKAAN</span>
              <span className="text-[9px] tracking-[0.2em] text-gray-400 mt-1">BACHCHON KA JAHAN</span>
            </Link>
            <p className="text-xs font-semibold text-goprakritik-green mb-6 italic">
              In alliance with GoPrakritik
            </p>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              A premium destination for creative minds and educational institutions. Quality stationery and printing solutions delivered with integrity.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold text-gray-900 mb-6 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-4">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-gray-500 hover:text-tata-blue transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Details */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold text-gray-900 mb-6 uppercase tracking-wider">Business</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>Open: Mon - Sun</li>
              <li>Hours: 9:00 AM - 10:00 PM</li>
              <li>Location: Telco</li>
              <li>GST Registered</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold text-gray-900 mb-6 uppercase tracking-wider">Connect</h4>
            <a
              href={getWhatsAppLink("Hello Ammi Ki Dukaan, I would like to inquire about your services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-tata-blue hover:text-[#16367a] font-medium"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
              <span>WhatsApp Us Directly</span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">
            &copy; {new Date().getFullYear()} Ammi Ki Dukaan. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
