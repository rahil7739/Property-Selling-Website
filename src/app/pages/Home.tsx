import { Home as HomeIcon, Hammer, CheckCircle, Award } from 'lucide-react';
import { Link } from 'react-router';

export function Home() {
  const features = [
    {
      icon: HomeIcon,
      title: 'Affordable Houses',
      description: 'We build compact, affordable residential houses designed for modern living.',
    },
    {
      icon: Hammer,
      title: 'Expert Construction',
      description: 'Our experienced team handles every aspect from land selection to final finishing touches.',
    },
    {
      icon: CheckCircle,
      title: 'Ready to Move In',
      description: 'All our homes are fully completed and ready for immediate possession.',
    },
    {
      icon: Award,
      title: 'Best Prices',
      description: 'Direct from builder to buyer - no middlemen, competitive pricing guaranteed.',
    },
  ];

  const properties = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
      title: 'Modern Family Home',
      price: '$850,000',
      beds: 4,
      baths: 3,
      sqft: '2,500',
      location: 'San Francisco, CA',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      title: 'Luxury Penthouse',
      price: '$1,250,000',
      beds: 3,
      baths: 2,
      sqft: '1,800',
      location: 'New York, NY',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      title: 'Cozy Suburban House',
      price: '$425,000',
      beds: 3,
      baths: 2,
      sqft: '1,600',
      location: 'Austin, TX',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">Dream Homes Built For You</h1>
            <p className="text-xl mb-2 text-blue-100">
              Affordable residential houses. Ready to move in, competitively priced. Also accepting plots for purchase.
            </p>
            <p className="text-lg font-semibold text-blue-50 mb-8">
              Affordable Homes, Premium Quality
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/services"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                View Our Homes
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Build With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Latest Developments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{property.title}</h3>
                    <span className="text-2xl font-bold text-blue-600">{property.price}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{property.location}</p>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>{property.beds} beds</span>
                    <span>•</span>
                    <span>{property.baths} baths</span>
                    <span>•</span>
                    <span>{property.sqft} sqft</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
