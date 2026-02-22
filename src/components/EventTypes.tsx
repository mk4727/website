import { Heart, Briefcase, Users, MapPin } from 'lucide-react';

const EventTypes = () => {
  const events = [
    {
      icon: Heart,
      title: 'Wedding Events',
      description: 'Make your special day perfect with our comprehensive wedding planning services.',
      color: 'from-rose-500 to-pink-500',
    },
    {
      icon: Briefcase,
      title: 'Corporate Events',
      description: 'Professional event management for conferences, seminars, and business gatherings.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Social Events',
      description: 'Birthday parties, anniversaries, and celebrations that bring people together.',
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: MapPin,
      title: 'Venues',
      description: 'Premium venue selection and booking services for any occasion.',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Event Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We specialize in creating memorable experiences for every occasion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${event.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{event.title}</h3>
                <p className="text-gray-600">{event.description}</p>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${event.color} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventTypes;
