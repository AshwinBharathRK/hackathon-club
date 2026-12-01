import React from 'react';
import { Leaf, BarChart3, Users, BookOpen, ArrowRight, Recycle, TreePine, Award } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  const features = [
    {
      icon: BarChart3,
      title: 'Track Your Impact',
      description: 'Monitor your waste patterns with detailed analytics and insights.',
    },
    {
      icon: Users,
      title: 'Community Challenges',
      description: 'Join neighbors in gamified waste reduction competitions.',
    },
    {
      icon: BookOpen,
      title: 'Learn Sustainability',
      description: 'Access educational resources and expert tips for eco-friendly living.',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Users Tracking Waste', icon: Users },
    { value: '2.5M', label: 'Items Recycled', icon: Recycle },
    { value: '500+', label: 'Communities Joined', icon: TreePine },
    { value: '95%', label: 'Waste Reduction Rate', icon: Award },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 eco-gradient rounded-2xl shadow-lg">
                <Leaf className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Transform Your
              <span className="block bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                Waste Footprint
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Join thousands of eco-conscious individuals and communities in tracking, managing, 
              and reducing waste. Make a real impact on our planet, one item at a time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="eco-gradient text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-emerald-500 text-emerald-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-50 transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20 animate-bounce">
          <Recycle className="h-16 w-16 text-emerald-500" />
        </div>
        <div className="absolute top-40 right-10 opacity-20 animate-pulse">
          <TreePine className="h-20 w-20 text-green-500" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose EcoTrack?
            </h2>
            <p className="text-xl text-gray-600">
              Powerful tools to help you make a meaningful environmental impact
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-card p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
                >
                  <div className="eco-gradient p-3 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Making a Real Impact
            </h2>
            <p className="text-xl text-gray-600">
              See how our community is changing the world
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center group"
                >
                  <div className="eco-gradient p-4 rounded-2xl w-fit mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 eco-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Eco Journey?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Join thousands of users making a difference in their communities
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default Hero;