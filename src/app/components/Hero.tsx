export function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1762537132897-f6b577190e80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        alt="Elegant woman wearing luxury jewellery"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl lg:text-7xl mb-6">
          Handcrafted Jewellery for Every Occasion
        </h1>
        <p className="font-['Poppins'] text-lg md:text-xl mb-8 opacity-95">
          Elegant | Affordable | Made with Love
        </p>
        <button className="bg-gradient-to-r from-[#C9A966] to-[#D4AF6A] text-white px-10 py-4 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg font-['Poppins']">
          Shop Now
        </button>

        <div className="mt-12 inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
          <svg className="w-5 h-5 text-[#C9A966]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-gray-800 font-['Poppins'] font-medium">180+ Orders Delivered</span>
        </div>
      </div>
    </section>
  );
}
