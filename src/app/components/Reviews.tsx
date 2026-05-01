import { ImageWithFallback } from './figma/ImageWithFallback';

export function Reviews() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      review: 'Absolutely stunning pieces! The quality is exceptional and the designs are so elegant. Perfect for both daily wear and special occasions.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1669659033487-203d254e35a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200'
    },
    {
      name: 'Ananya Patel',
      review: 'I love how unique and beautiful each piece is. The craftsmanship is incredible and the prices are so reasonable. Highly recommend!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1626092499365-f11373cafa68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200'
    },
    {
      name: 'Riya Kapoor',
      review: 'Fast delivery and gorgeous jewellery! I have ordered multiple times and each piece is as beautiful as the last. My go-to for gifts!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1668885970226-127d55451092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#FFF0F5] to-[#FFF8F0]">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-center mb-4 text-gray-800">
          What Our Customers Say
        </h2>
        <p className="font-['Poppins'] text-center text-gray-600 mb-12">
          Loved by jewellery enthusiasts across India
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <ImageWithFallback
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover shadow-md"
                />
                <div>
                  <h3 className="font-['Poppins'] font-semibold text-gray-800">{testimonial.name}</h3>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-[#C9A966]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="font-['Poppins'] text-gray-600 leading-relaxed">
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
