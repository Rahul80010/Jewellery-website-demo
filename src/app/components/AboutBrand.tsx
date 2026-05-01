import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutBrand() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#FFF8F0] to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1715374033196-0ff662284a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
              alt="Handmade jewellery crafting"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-gray-800">
              Our Story
            </h2>
            <p className="font-['Poppins'] text-gray-600 text-lg leading-relaxed">
              At PS Jewellery, we believe in the beauty of handcrafted elegance. Each piece is meticulously created with love, passion, and attention to detail.
            </p>
            <p className="font-['Poppins'] text-gray-600 text-lg leading-relaxed">
              From delicate earrings to stunning necklaces, our collection celebrates the art of handmade jewellery that's both timeless and contemporary.
            </p>
            <div className="bg-gradient-to-r from-[#FFE8D6] to-[#FFF8F0] p-6 rounded-2xl border-l-4 border-[#C9A966]">
              <p className="font-['Poppins'] text-gray-800">
                <span className="text-[#C9A966] font-semibold text-2xl">180+ Orders Delivered</span>
                <br />
                <span className="text-gray-600">Across India with love and care</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
