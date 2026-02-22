import { Star, Quote } from 'lucide-react';
import Ankit from "../assets/Ankit.jpeg";
import Mayank from "../assets/mayank.jpg";
import Sanjay from "../assets/Sanjay.jpeg";
import Sonika from "../assets/Sonika.jpeg";

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Ankit Rathore',
      role: 'IT SUPPORT',
      image: Ankit,
      text: 'Sanjay bhai function to mai bhi kr va luga ya btao koi ladki milagi kya apka pass shadi ka lea?',
      rating: 5,
    },
    {
      name: 'Mayank',
      role: '',
      image: Mayank,
      text: 'what to do with these guys',
      rating: 5,
    },
    {
      name: 'Sanjay Dutt',
      role: 'Event Coordinator',
      image: Sanjay,
      text: 'Is Ankit ne khoon pee liya ....mujhe company bnd krni pdegi',
      rating: 5,
    },
    {
      name: 'Sonika',
      role: 'Event Coordinator',
      image: Sonika,
      text: 'used to feel I am only female in group......... Now felt like ye event se hi jugaad Krna pdega ',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative"
            >
              <Quote className="absolute top-6 right-6 text-rose-200" size={48} />
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
