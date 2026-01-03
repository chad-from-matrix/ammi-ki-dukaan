
import React from 'react';

const GALLERY_IMAGES = [
  { id: 1, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767322666/a6211aabf1454d7d28e65c18951e7976_bnufwc.jpg', category: 'Stationery' },
  { id: 2, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767323239/86b0d7c8eba24e014120f7c4d9bc3540_qup2bd.jpg', category: 'School Essentials' },
  { id: 3, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767323240/1a411cd37264859ce84bd8837a28d614_r4tmrt.jpg', category: 'Custom Printing' },
  { id: 4, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767402312/c83be599fabe6d34957d1e37a77e0a77_hqsnti.jpg', category: 'Printing' },
  { id: 5, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767323240/56c9b52ea41cb5982859fd71ebcd61d5_xxavlh.jpg', category: 'Office' },
  { id: 6, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767321886/IMG20251201081451_id4rn6.jpg', category: 'Clay' },
  { id: 7, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767321890/IMG20251201081405_amgrtf.jpg', category: 'Aesthetics' },
  { id: 8, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767321891/IMG20251201080628_p5zpwd.jpg', category: 'Chocolate Dairies' },
  { id: 9, src: 'https://res.cloudinary.com/duik3dpki/image/upload/v1767321880/IMG20251201082341_oaaosc.jpg', category: 'Gifts' },
];

const Gallery: React.FC = () => {
  return (
    <div className="fade-in bg-white">
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Visual Stories</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            A glimpse into the world of Ammi Ki Dukaan. From fine pens to professional workspaces, see the quality we stand for.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img) => (
              <div key={img.id} className="group relative overflow-hidden rounded-xl bg-gray-100 aspect-square">
                <img 
                  src={img.src} 
                  alt={`Gallery ${img.id}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-sm font-medium tracking-widest uppercase px-4 py-2 border border-white">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Quote */}
      <section className="py-24 bg-tata-blue text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-2xl font-light italic leading-relaxed">
            "A well-organized workspace is the first step toward a focused mind. We are proud to provide the elements that build those spaces."
          </p>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
