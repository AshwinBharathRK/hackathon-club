import React, { useState } from 'react';
import { BookOpen, Lightbulb, Video, FileText, Search, Clock, User, Heart } from 'lucide-react';

const Education: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpen },
    { id: 'recycling', name: 'Recycling', icon: FileText },
    { id: 'composting', name: 'Composting', icon: Lightbulb },
    { id: 'reduction', name: 'Waste Reduction', icon: Heart },
  ];

  const articles = [
    {
      id: 1,
      title: 'The Complete Guide to Home Composting',
      excerpt: 'Learn how to turn your kitchen scraps into nutrient-rich soil for your garden.',
      category: 'composting',
      readTime: '8 min read',
      author: 'Dr. Sarah Green',
      image: 'https://images.pexels.com/photos/4439444/pexels-photo-4439444.jpeg?auto=compress&cs=tinysrgb&w=400',
      type: 'article',
      difficulty: 'Beginner',
    },
    {
      id: 2,
      title: 'Plastic Recycling: What Really Gets Recycled?',
      excerpt: 'Understanding the truth about plastic recycling and how to make better choices.',
      category: 'recycling',
      readTime: '6 min read',
      author: 'Michael Chen',
      image: 'https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=400',
      type: 'article',
      difficulty: 'Intermediate',
    },
    {
      id: 3,
      title: 'Zero Waste Kitchen Essentials',
      excerpt: 'Simple swaps to reduce packaging waste and create a more sustainable kitchen.',
      category: 'reduction',
      readTime: '5 min read',
      author: 'Emma Thompson',
      image: 'https://images.pexels.com/photos/4099125/pexels-photo-4099125.jpeg?auto=compress&cs=tinysrgb&w=400',
      type: 'video',
      difficulty: 'Beginner',
    },
    {
      id: 4,
      title: 'Electronics Recycling Best Practices',
      excerpt: 'How to properly dispose of old electronics and recover valuable materials.',
      category: 'recycling',
      readTime: '7 min read',
      author: 'James Wilson',
      image: 'https://images.pexels.com/photos/5303516/pexels-photo-5303516.jpeg?auto=compress&cs=tinysrgb&w=400',
      type: 'article',
      difficulty: 'Advanced',
    },
    {
      id: 5,
      title: 'Building a Worm Composting System',
      excerpt: 'Step-by-step guide to creating your own vermicomposting setup at home.',
      category: 'composting',
      readTime: '12 min read',
      author: 'Lisa Rodriguez',
      image: 'https://images.pexels.com/photos/4505168/pexels-photo-4505168.jpeg?auto=compress&cs=tinysrgb&w=400',
      type: 'video',
      difficulty: 'Intermediate',
    },
    {
      id: 6,
      title: '10 Ways to Reduce Food Waste',
      excerpt: 'Practical tips to minimize food waste and save money on groceries.',
      category: 'reduction',
      readTime: '4 min read',
      author: 'Alex Kumar',
      image: 'https://images.pexels.com/photos/4792405/pexels-photo-4792405.jpeg?auto=compress&cs=tinysrgb&w=400',
      type: 'article',
      difficulty: 'Beginner',
    },
  ];

  const tips = [
    'Clean containers before recycling to prevent contamination',
    'Check local recycling guidelines as they vary by location',
    'Compost coffee grounds and filters together',
    'Use both sides of paper before recycling',
    'Remove caps from bottles before recycling',
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'text-green-600 bg-green-100';
      case 'intermediate': return 'text-yellow-600 bg-yellow-100';
      case 'advanced': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Educational Resources</h1>
        <p className="text-gray-600">Learn sustainable practices and become an eco expert</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Search */}
          <div className="glass-card p-4 rounded-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors text-left ${
                      selectedCategory === category.id
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Tips</h3>
            <div className="space-y-3">
              {tips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Lightbulb className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-600">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {filteredArticles.length} Resource{filteredArticles.length !== 1 ? 's' : ''} Found
            </h2>
            <div className="text-sm text-gray-500">
              Showing {selectedCategory === 'all' ? 'all topics' : categories.find(c => c.id === selectedCategory)?.name}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="glass-card rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(article.difficulty)}`}>
                      {article.difficulty}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      article.type === 'video' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {article.type === 'video' ? (
                        <Video className="h-3 w-3 inline mr-1" />
                      ) : (
                        <FileText className="h-3 w-3 inline mr-1" />
                      )}
                      {article.type}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-600">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>
      </div>

      {/* Featured Section */}
      <div className="mt-16 eco-gradient p-8 rounded-2xl text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Become a Sustainability Expert</h2>
          <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
            Join our comprehensive course series and learn from leading environmental experts
          </p>
          <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105">
            Explore Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default Education;