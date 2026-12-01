import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, Recycle, Trash2, Leaf, Users, Award } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { 
      title: 'Total Items Logged', 
      value: '1,234', 
      change: '+12%', 
      trend: 'up',
      icon: BarChart3,
      color: 'emerald'
    },
    { 
      title: 'Recycled Items', 
      value: '856', 
      change: '+18%', 
      trend: 'up',
      icon: Recycle,
      color: 'green'
    },
    { 
      title: 'Compost Items', 
      value: '234', 
      change: '+5%', 
      trend: 'up',
      icon: Leaf,
      color: 'teal'
    },
    { 
      title: 'Landfill Items', 
      value: '144', 
      change: '-25%', 
      trend: 'down',
      icon: Trash2,
      color: 'red'
    },
  ];

  const weeklyData = [
    { day: 'Mon', recycled: 12, compost: 8, landfill: 3 },
    { day: 'Tue', recycled: 15, compost: 6, landfill: 4 },
    { day: 'Wed', recycled: 8, compost: 10, landfill: 2 },
    { day: 'Thu', recycled: 18, compost: 5, landfill: 6 },
    { day: 'Fri', recycled: 22, compost: 12, landfill: 1 },
    { day: 'Sat', recycled: 16, compost: 15, landfill: 3 },
    { day: 'Sun', recycled: 10, compost: 8, landfill: 2 },
  ];

  const achievements = [
    { title: 'Eco Warrior', description: 'Logged 1000+ items', icon: Award, color: 'yellow' },
    { title: 'Recycling Champion', description: '80% recycling rate', icon: Recycle, color: 'green' },
    { title: 'Community Leader', description: 'Top contributor this month', icon: Users, color: 'blue' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Track your environmental impact and progress</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="glass-card p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-${stat.color}-100 rounded-xl`}>
                  <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
                <div className={`flex items-center text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 mr-1" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.title}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Weekly Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Weekly Waste Breakdown</h3>
          <div className="space-y-4">
            {weeklyData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{data.day}</div>
                <div className="flex-1 flex space-x-2">
                  <div 
                    className="bg-emerald-500 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium"
                    style={{ width: `${(data.recycled / 25) * 100}%`, minWidth: '20px' }}
                  >
                    {data.recycled}
                  </div>
                  <div 
                    className="bg-green-500 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium"
                    style={{ width: `${(data.compost / 25) * 100}%`, minWidth: '20px' }}
                  >
                    {data.compost}
                  </div>
                  <div 
                    className="bg-red-500 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium"
                    style={{ width: `${(data.landfill / 25) * 100}%`, minWidth: '20px' }}
                  >
                    {data.landfill}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Recycled</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Compost</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Landfill</span>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Achievements</h3>
          <div className="space-y-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl">
                  <div className={`p-2 bg-${achievement.color}-100 rounded-lg`}>
                    <Icon className={`h-5 w-5 text-${achievement.color}-600`} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{achievement.title}</div>
                    <div className="text-sm text-gray-600">{achievement.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Environmental Impact */}
      <div className="mt-8 glass-card p-8 rounded-2xl eco-gradient text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Your Environmental Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">2.5 kg</div>
              <div className="text-emerald-100">CO₂ Reduced</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">15 L</div>
              <div className="text-emerald-100">Water Saved</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">8.2 kWh</div>
              <div className="text-emerald-100">Energy Saved</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;