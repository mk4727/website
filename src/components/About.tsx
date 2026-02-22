import { Award, Clock, Users, Sparkles } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, value: '500+', label: 'Events Completed' },
    { icon: Clock, value: '10+', label: 'Years Experience' },
    { icon: Users, value: '1000+', label: 'Happy Clients' },
    { icon: Sparkles, value: '100%', label: 'Satisfaction Rate' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">Sanjay Dutt</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              With over a decade of experience in event planning and management, we've built a reputation for creating extraordinary experiences that exceed expectations.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our dedicated team of event specialists brings creativity, attention to detail, and flawless execution to every project. From intimate gatherings to grand celebrations, we handle every aspect with professionalism and care.
            </p>
            <p className="text-lg text-gray-600">
              We believe that every event tells a story, and we're here to help you tell yours in the most memorable way possible.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon className="text-rose-500 mb-4" size={40} />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
