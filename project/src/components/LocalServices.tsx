import React, { useState } from 'react';
import { MapPin, Clock, Phone, Globe, Navigation, Filter, Star } from 'lucide-react';

const LocalServices: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedService, setSelectedService] = useState<any>(null);

  const filters = [
    { id: 'all', name: 'All Services' },
    { id: 'recycling', name: 'Recycling Centers' },
    { id: 'composting', name: 'Composting Facilities' },
    { id: 'collection', name: 'Waste Collection' },
    { id: 'hazardous', name: 'Hazardous Waste' },
  ];

  const services = [
    {
      id: 1,
      name: 'Green Valley Recycling Center',
      type: 'recycling',
      address: '123 Eco Street, Green Valley, CA 94567',
      phone: '(555) 123-4567',
      website: 'www.greenvalleyrecycling.com',
      hours: 'Mon-Sat: 8AM-6PM',
      distance: '2.1 miles',
      rating: 4.8,
      services: ['Paper', 'Plastic', 'Glass', 'Metal', 'Electronics'],
      description: 'Full-service recycling center accepting most household recyclables.',
    },
    {
      id: 2,
      name: 'EcoCompost Facility',
      type: 'composting',
      address: '456 Organic Way, Greenfield, CA 94568',
      phone: '(555) 234-5678',
      website: 'www.ecocompost.com',
      hours: 'Daily: 7AM-5PM',
      distance: '3.5 miles',
      rating: 4.6,
      services: ['Food Waste', 'Yard Trimmings', 'Compost Sales'],
      description: 'Community composting facility turning organic waste into rich soil.',
    },
    {
      id: 3,
      name: 'WastePro Collection Services',
      type: 'collection',
      address: '789 Service Road, Metro City, CA 94569',
      phone: '(555) 345-6789',
      website: 'www.wastepro.com',
      hours: '24/7 Service',
      distance: '1.8 miles',
      rating: 4.2,
      services: ['Curbside Pickup', 'Bulk Items', 'Special Collections'],
      description: 'Residential and commercial waste collection with recycling options.',
    },
    {
      id: 4,
      name: 'SafeDispose Hazardous Waste',
      type: 'hazardous',
      address: '321 Safety Lane, Industrial Park, CA 94570',
      phone: '(555) 456-7890',
      website: 'www.safedispose.com',
      hours: 'Tue-Sat: 9AM-4PM',
      distance: '4.2 miles',
      rating: 4.9,
      services: ['Batteries', 'Paint', 'Chemicals', 'Electronics', 'Medical Waste'],
      description: 'Specialized facility for safe disposal of hazardous materials.',
    },
    {
      id: 5,
      name: 'Metro Electronics Recycling',
      type: 'recycling',
      address: '654 Tech Avenue, Silicon Heights, CA 94571',
      phone: '(555) 567-8901',
      website: 'www.metroelectronics.com',
      hours: 'Mon-Fri: 10AM-7PM',
      distance: '5.1 miles',
      rating: 4.7,
      services: ['Computers', 'Phones', 'TVs', 'Appliances', 'Data Destruction'],
      description: 'Specialized e-waste recycling with certified data destruction.',
    },
  ];

  const filteredServices = services.filter(service => 
    selectedFilter === 'all' || service.type === selectedFilter
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'recycling': return 'text-emerald-600 bg-emerald-100';
      case 'composting': return 'text-green-600 bg-green-100';
      case 'collection': return 'text-blue-600 bg-blue-100';
      case 'hazardous': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'recycling': return '♻️';
      case 'composting': return '🌱';
      case 'collection': return '🚛';
      case 'hazardous': return '⚠️';
      default: return '📍';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Local Services</h1>
        <p className="text-gray-600">Find recycling centers, composting facilities, and waste services near you</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Map Placeholder */}
        <div className="lg:col-span-2">
          <div className="glass-card p-6 rounded-2xl mb-6">
            <div className="bg-gradient-to-br from-emerald-100 to-green-100 h-96 rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
              <div className="text-center z-10">
                <MapPin className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Interactive Map</h3>
                <p className="text-gray-600">Explore local services on our interactive map</p>
                <button className="mt-4 eco-gradient text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200">
                  View Full Map
                </button>
              </div>
              
              {/* Mock location pins */}
              <div className="absolute top-1/4 left-1/3 animate-bounce">
                <div className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-lg"></div>
              </div>
              <div className="absolute top-1/2 right-1/4 animate-pulse">
                <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
              </div>
              <div className="absolute bottom-1/3 left-1/4 animate-bounce delay-300">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 border border-gray-300'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>

          {/* Services List */}
          <div className="space-y-4">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="glass-card p-6 rounded-2xl hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedService(service)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">{getTypeIcon(service.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getTypeColor(service.type)}`}>
                          {service.type}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{service.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{service.distance}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{service.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                    <Navigation className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {service.services.map((item, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{service.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{service.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-colors">
                <Navigation className="h-5 w-5" />
                <span>Find Nearest Center</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                <Phone className="h-5 w-5" />
                <span>Schedule Pickup</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                <Globe className="h-5 w-5" />
                <span>Check Guidelines</span>
              </button>
            </div>
          </div>

          {/* Collection Schedule */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Collection Schedule</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Recycling</div>
                  <div className="text-sm text-gray-600">Every Wednesday</div>
                </div>
                <div className="text-green-600 font-bold">Tomorrow</div>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Compost</div>
                  <div className="text-sm text-gray-600">Every Friday</div>
                </div>
                <div className="text-gray-600">This Friday</div>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Bulk Items</div>
                  <div className="text-sm text-gray-600">1st Monday</div>
                </div>
                <div className="text-gray-600">Next Month</div>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Local Tips</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Call ahead to confirm hours and accepted materials
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Bring ID for hazardous waste disposal
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Some facilities offer pick-up services for large items
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalServices;