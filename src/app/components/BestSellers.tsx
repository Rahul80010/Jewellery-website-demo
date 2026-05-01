import { ImageWithFallback } from './figma/ImageWithFallback';

export function BestSellers() {
  const products = [
    {
      name: 'Pearl Drop Earrings',
      price: '₹899',
      image: 'https://images.unsplash.com/photo-1653903414969-0df006d9b6fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500'
    },
    {
      name: 'Golden Chain Necklace',
      price: '₹1,299',
      image: 'https://images.unsplash.com/photo-1767391255584-763f98ced9d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500'
    },
    {
      name: 'Minimalist Bracelet',
      price: '₹699',
      image: 'https://images.unsplash.com/photo-1609252908235-20aeac3bbf8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500'
    },
    {
      name: 'Statement Earrings',
      price: '₹1,099',
      image: 'https://images.unsplash.com/photo-1609252907817-fad418fb02ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500'
    },
    {
      name: 'Layered Necklace Set',
      price: '₹1,499',
      image: 'https://images.unsplash.com/photo-1727784635955-6e533b45463a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500'
    },
    {
      name: 'Crystal Studs',
      price: '₹599',
      image: 'https://images.unsplash.com/photo-1669814697763-85415492124d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500'
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-center mb-4 text-gray-800">
          Best Sellers
        </h2>
        <p className="font-['Poppins'] text-center text-gray-600 mb-12">
          Our most loved pieces
        </p>

        <div className="overflow-x-auto pb-4 -mx-6 px-6">
          <div className="flex gap-6 min-w-min">
            {products.map((product, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-72 bg-[#FFFBF5] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-['Poppins'] text-lg mb-2 text-gray-800">{product.name}</h3>
                  <p className="text-[#C9A966] font-semibold text-xl mb-4">{product.price}</p>
                  <button className="w-full bg-white border-2 border-[#C9A966] text-[#C9A966] py-3 rounded-full hover:bg-[#C9A966] hover:text-white transition-all duration-300 font-['Poppins']">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
