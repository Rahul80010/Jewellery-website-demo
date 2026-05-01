import { ImageWithFallback } from './figma/ImageWithFallback';

export function FeaturedCollections() {
  const collections = [
    {
      name: 'Earrings',
      image: 'https://images.unsplash.com/photo-1653903414969-0df006d9b6fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      icon: '💎'
    },
    {
      name: 'Necklaces',
      image: 'https://images.unsplash.com/photo-1767391255584-763f98ced9d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      icon: '✨'
    },
    {
      name: 'Bracelets',
      image: 'https://images.unsplash.com/photo-1609252908235-20aeac3bbf8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      icon: '🌸'
    },
    {
      name: 'Combos',
      image: 'https://images.unsplash.com/photo-1727784635955-6e533b45463a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      icon: '💫'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-[#FFF8F0]">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-center mb-4 text-gray-800">
          Featured Collections
        </h2>
        <p className="font-['Poppins'] text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Discover our curated selection of handmade jewellery pieces
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer hover:scale-105"
            >
              <div className="aspect-square overflow-hidden">
                <ImageWithFallback
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-center">
                <div className="text-3xl mb-2">{collection.icon}</div>
                <h3 className="font-['Playfair_Display'] text-2xl text-gray-800">{collection.name}</h3>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#FFE8D6]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
