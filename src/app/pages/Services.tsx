import { Home, Hammer, Lightbulb, DollarSign, MapPin, HandshakeIcon } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Hammer,
      title: 'Quality Construction',
      description: 'We build premium residential houses with modern architecture and superior construction quality.',
      features: [
        'Durable materials',
        'Modern design',
        'Expert craftsmanship',
        'Full structural warranty',
      ],
    },
    {
      icon: Home,
      title: 'Affordable Homes',
      description: 'We build compact, affordable residential houses with modern amenities and quality finishes.',
      features: [
        'Modern design',
        'Fully finished',
        'Ready to move',
        'Competitive pricing',
      ],
    },
    {
      icon: Lightbulb,
      title: 'Modern Amenities',
      description: 'Every home is equipped with contemporary features and smart home technology options.',
      features: [
        'Modern kitchens',
        'Spacious bedrooms',
        'Parking space',
        'Security features',
      ],
    },
    {
      icon: MapPin,
      title: 'Plot Purchase & Development',
      description: 'We are always looking to purchase plots for residential development. Contact us if you want to sell your plot.',
      features: [
        'Direct plot buyers',
        'Fair pricing',
        'Quick process',
        'Hassle-free',
      ],
    },
    {
      icon: DollarSign,
      title: 'Competitive Pricing',
      description: 'Direct from builder pricing without middlemen, ensuring the best value for your investment.',
      features: [
        'Direct pricing',
        'No hidden charges',
        'Flexible payment plans',
        'Best market rates',
      ],
    },
    {
      icon: HandshakeIcon,
      title: 'Easy Buying Process',
      description: 'Simple and transparent purchase process with complete documentation and legal support.',
      features: [
        'Clear documentation',
        'Legal assistance',
        'Transparent process',
        'Hassle-free registration',
      ],
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Initial Consultation',
      description: 'We understand your requirements, budget, and preferred location for your home.',
    },
    {
      step: '02',
      title: 'View Properties',
      description: 'Explore our ready-to-move homes and select the one that meets your needs.',
    },
    {
      step: '03',
      title: 'Booking & Agreement',
      description: 'Complete the booking process with transparent terms and full documentation.',
    },
    {
      step: '04',
      title: 'Payment & Legal',
      description: 'Make payments as per agreed schedule and complete all legal registrations.',
    },
    {
      step: '05',
      title: 'Possession',
      description: 'Take possession of your new home with complete handover and support.',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-blue-100 mb-2">
              Affordable homes. We build and sell residential houses. Also buying plots for development.
            </p>
            <p className="text-lg font-semibold text-blue-50">
              Affordable Homes, Premium Quality
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How to Buy Your Home</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our simple and transparent process makes buying your dream home easy and hassle-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-6 rounded-xl shadow-sm h-full">
                  <div className="text-5xl font-bold text-blue-100 mb-3">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-blue-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Own Your Dream Home?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Browse our collection of premium residential homes and find the perfect property for you and your family.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
}
