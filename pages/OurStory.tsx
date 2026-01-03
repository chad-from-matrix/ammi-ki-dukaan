
import React from 'react';

const OurStory: React.FC = () => {
  return (
    <div className="fade-in bg-white">
      {/* Header */}
      <section className="pt-24 pb-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Our Story</h1>
            <p className="text-tata-blue font-bold text-xl mb-4 italic">Ammi Ki Dukaan – Bachchon ka Jahan</p>
            <p className="text-sm font-semibold text-goprakritik-green mb-6 uppercase tracking-wider italic">In alliance with GoPrakritik</p>
          </div>
          <p className="text-lg text-gray-500 max-w-2xl italic font-light">
            Rooted in tradition, driven by creativity, and committed to professional excellence.
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">A Journey of Passion</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Ammi Ki Dukaan was founded with a simple vision: to provide a space where functionality and inspiration coexist. What began as a small boutique for stationery enthusiasts has evolved into a trusted partner for some of the region's leading educational institutions.
                </p>
                <p>
                  The name "Ammi Ki Dukaan" reflects our philosophy of gathering specialized, meaningful items in one house—a sanctuary for those who value the tactile beauty of high-quality paper and the precision of a fine-nibbed pen.
                </p>
                <p>
                  In strategic alliance with <strong>GoPrakritik</strong>, we leverage decades of heritage and trust to bring you the best in class stationery and educational supplies. This partnership ensures that we maintain the highest standards of ethics and quality across our entire catalog.
                </p>
                <p>
                  Over the years, we have expanded our capabilities to include high-volume institutional supplies and complex printing services, never losing the personal touch that defines us.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-sm">
                <img src="https://res.cloudinary.com/duik3dpki/image/upload/v1767468537/file_000000001b74720691b80e3dea96c42a_t7ub2j.png" alt="History" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-gray-900 mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-50 text-tata-blue rounded-full flex items-center justify-center mb-8">
                <i className="fa-solid fa-check text-xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Quality Assurance</h3>
              <p className="text-gray-500 leading-relaxed">
                We source only from reputable brands and ensure every product meets our rigorous standards of durability and performance.
              </p>
            </div>
            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-50 text-tata-blue rounded-full flex items-center justify-center mb-8">
                <i className="fa-solid fa-handshake text-xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Reliable Partnerships</h3>
              <p className="text-gray-500 leading-relaxed">
                Our institutional clients value our punctuality and our ability to deliver accurate, large-scale orders on time, every time.
              </p>
            </div>
            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-50 text-tata-blue rounded-full flex items-center justify-center mb-8">
                <i className="fa-solid fa-lightbulb text-xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Creative Spirit</h3>
              <p className="text-gray-500 leading-relaxed">
                We stay ahead of trends in the creative world, offering unique supplies that spark imagination and foster innovation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;
