
import React from 'react';
import { getWhatsAppLink } from '../constants/data';

const BulkWholesale: React.FC = () => {
  return (
    <div className="fade-in bg-white">
      {/* Header */}
      <section className="pt-24 pb-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Institutional Partnerships</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Tailored solutions for schools, colleges, and corporate offices. We provide high-volume supply chains and specialized printing services with uncompromising reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Bulk Supply Capabilities</h2>
              <div className="space-y-4">
                {[
                  "Annual School Stationery Kits",
                  "Office Essentials & Paper Supplies",
                  "STEM Kits & Educational Materials",
                  "Art Supplies for Workshops",
                  "Competitive Institutional Pricing",
                  "Doorstep Delivery Logistics"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 text-gray-700">
                    <i className="fa-solid fa-circle-check text-tata-blue"></i>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Specialized Printing</h2>
              <div className="space-y-4">
                {[
                  "School Diaries & Planners",
                  "Student Identity Cards",
                  "Prospectus & Annual Reports",
                  "Exam Papers & Result Sheets",
                  "Certificates & Graduation Materials",
                  "Custom Branded Merchandise"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 text-gray-700">
                    <i className="fa-solid fa-circle-check text-tata-blue"></i>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quotation CTA */}
          <div className="bg-white border-2 border-tata-blue rounded-2xl p-8 md:p-16 text-center shadow-sm">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Request a Formal Quotation</h2>
            <p className="text-gray-500 mb-10 max-w-2xl mx-auto text-lg">
              Partner with Ammi Ki Dukaan for your institution's annual requirements. Our team will prepare a comprehensive proposal tailored to your specific budget and quality standards.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={getWhatsAppLink("Hello Ammi Ki Dukaan, I am reaching out from [Institution Name] for a bulk supply inquiry. Please provide more information on your quotation process.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-10 py-5 rounded-md font-bold text-lg flex items-center justify-center space-x-3 shadow-lg"
              >
                <i className="fa-brands fa-whatsapp text-2xl"></i>
                <span>Institutional WhatsApp Inquiry</span>
              </a>
            </div>
            <p className="mt-8 text-sm text-gray-400 font-medium uppercase tracking-widest">
              Dedicated Support for Institutional Clients
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BulkWholesale;
