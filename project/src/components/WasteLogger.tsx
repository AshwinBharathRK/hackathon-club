import React, { useState } from 'react';
import { Plus, Recycle, Leaf, Trash2, Camera, Check } from 'lucide-react';

const WasteLogger: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = [
    { 
      id: 'recyclable', 
      name: 'Recyclable', 
      icon: Recycle, 
      color: 'emerald',
      description: 'Plastic bottles, paper, glass, metal cans'
    },
    { 
      id: 'compostable', 
      name: 'Compostable', 
      icon: Leaf, 
      color: 'green',
      description: 'Food scraps, yard waste, organic materials'
    },
    { 
      id: 'landfill', 
      name: 'Landfill', 
      icon: Trash2, 
      color: 'red',
      description: 'Non-recyclable items, mixed materials'
    },
  ];

  const recentItems = [
    { name: 'Plastic Water Bottle', category: 'recyclable', quantity: 2, time: '2 hours ago' },
    { name: 'Apple Core', category: 'compostable', quantity: 1, time: '4 hours ago' },
    { name: 'Coffee Cup', category: 'landfill', quantity: 1, time: '6 hours ago' },
    { name: 'Newspaper', category: 'recyclable', quantity: 3, time: '1 day ago' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory || !itemName) return;
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setItemName('');
      setQuantity(1);
      setSelectedCategory('');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Log Waste Items</h1>
        <p className="text-gray-600">Track what you're throwing away to understand your impact</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Logging Form */}
        <div className="lg:col-span-2">
          <div className="glass-card p-8 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category Selection */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  Select Category
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setSelectedCategory(category.id)}
                        className={`p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                          selectedCategory === category.id
                            ? `border-${category.color}-500 bg-${category.color}-50`
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className={`h-8 w-8 mb-3 ${
                          selectedCategory === category.id 
                            ? `text-${category.color}-600` 
                            : 'text-gray-400'
                        }`} />
                        <div className="font-semibold text-gray-900 mb-2">
                          {category.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {category.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Item Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Item Name
                  </label>
                  <input
                    type="text"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="e.g., Plastic water bottle"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center"
                      min="1"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add Photo (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
                  <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!selectedCategory || !itemName}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                  !selectedCategory || !itemName
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'eco-gradient text-white hover:shadow-lg transform hover:scale-105'
                }`}
              >
                {showSuccess ? (
                  <>
                    <Check className="h-5 w-5" />
                    <span>Item Logged Successfully!</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5" />
                    <span>Log Item</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Recent Items */}
        <div>
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Items</h3>
            <div className="space-y-4">
              {recentItems.map((item, index) => {
                const category = categories.find(c => c.id === item.category);
                const Icon = category?.icon || Trash2;
                return (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`p-2 bg-${category?.color}-100 rounded-lg`}>
                      <Icon className={`h-4 w-4 text-${category?.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-500">
                        Qty: {item.quantity} • {item.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="glass-card p-6 rounded-2xl mt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Tips</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Clean containers before recycling to avoid contamination
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Compost food scraps to reduce methane emissions
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Check local guidelines for specific recycling rules
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteLogger;