import React, { useState } from 'react';
import { Trophy, Users, Target, Calendar, Star, Award, TrendingUp } from 'lucide-react';

const Community: React.FC = () => {
  const [selectedChallenge, setSelectedChallenge] = useState('current');

  const challenges = {
    current: [
      {
        id: 1,
        title: 'Zero Waste Week',
        description: 'Reduce landfill waste to zero for one week',
        participants: 156,
        progress: 65,
        timeLeft: '3 days',
        reward: '500 points',
        difficulty: 'Hard',
      },
      {
        id: 2,
        title: 'Recycling Champion',
        description: 'Recycle 50 items this month',
        participants: 234,
        progress: 80,
        timeLeft: '12 days',
        reward: '300 points',
        difficulty: 'Medium',
      },
      {
        id: 3,
        title: 'Compost Master',
        description: 'Compost 20 organic items',
        participants: 89,
        progress: 45,
        timeLeft: '8 days',
        reward: '200 points',
        difficulty: 'Easy',
      },
    ],
    upcoming: [
      {
        id: 4,
        title: 'Plastic Free Challenge',
        description: 'Avoid single-use plastics for 30 days',
        participants: 0,
        startDate: 'Next Monday',
        reward: '1000 points',
        difficulty: 'Expert',
      },
      {
        id: 5,
        title: 'Community Cleanup',
        description: 'Organize a neighborhood cleanup event',
        participants: 0,
        startDate: 'Next Weekend',
        reward: '750 points',
        difficulty: 'Medium',
      },
    ],
  };

  const leaderboard = [
    { rank: 1, name: 'EcoWarrior2024', points: 2840, avatar: '🏆' },
    { rank: 2, name: 'GreenThumb', points: 2650, avatar: '🌱' },
    { rank: 3, name: 'RecycleQueen', points: 2420, avatar: '♻️' },
    { rank: 4, name: 'ZeroWasteHero', points: 2180, avatar: '🌍' },
    { rank: 5, name: 'CompostKing', points: 1950, avatar: '🍂' },
    { rank: 6, name: 'You', points: 1840, avatar: '👤', isUser: true },
  ];

  const neighborhoods = [
    { name: 'Green Valley', members: 45, wasteReduction: 78, ranking: 1 },
    { name: 'Eco Heights', members: 62, wasteReduction: 72, ranking: 2 },
    { name: 'Sustainable Shores', members: 38, wasteReduction: 69, ranking: 3 },
    { name: 'Your Neighborhood', members: 28, wasteReduction: 65, ranking: 4, isUser: true },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-orange-600 bg-orange-100';
      case 'expert': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Challenges</h1>
        <p className="text-gray-600">Join your neighbors in making a positive environmental impact</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Challenges Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Challenge Tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setSelectedChallenge('current')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedChallenge === 'current'
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Current Challenges
            </button>
            <button
              onClick={() => setSelectedChallenge('upcoming')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedChallenge === 'upcoming'
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Upcoming
            </button>
          </div>

          {/* Challenge Cards */}
          <div className="space-y-6">
            {challenges[selectedChallenge as keyof typeof challenges].map((challenge) => (
              <div key={challenge.id} className="glass-card p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{challenge.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                        {challenge.difficulty}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{challenge.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-emerald-600">{challenge.reward}</div>
                    <div className="text-sm text-gray-500">reward</div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{challenge.participants} participants</span>
                    </div>
                    {selectedChallenge === 'current' ? (
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{(challenge as any).timeLeft} left</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Starts {(challenge as any).startDate}</span>
                      </div>
                    )}
                  </div>
                </div>

                {selectedChallenge === 'current' && (challenge as any).progress && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">{(challenge as any).progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="eco-gradient h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(challenge as any).progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <button className="w-full eco-gradient text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                  {selectedChallenge === 'current' ? 'Join Challenge' : 'Get Notified'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Leaderboard */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center space-x-2 mb-6">
              <Trophy className="h-6 w-6 text-yellow-500" />
              <h3 className="text-xl font-bold text-gray-900">Leaderboard</h3>
            </div>
            <div className="space-y-3">
              {leaderboard.map((user, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    user.isUser ? 'bg-emerald-50 border border-emerald-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="text-2xl">{user.avatar}</div>
                  <div className="flex-1">
                    <div className={`font-medium ${user.isUser ? 'text-emerald-700' : 'text-gray-900'}`}>
                      {user.name}
                    </div>
                    <div className="text-sm text-gray-500">{user.points} points</div>
                  </div>
                  <div className={`text-sm font-bold ${
                    user.rank <= 3 ? 'text-yellow-600' : 'text-gray-500'
                  }`}>
                    #{user.rank}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Neighborhood Rankings */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center space-x-2 mb-6">
              <Award className="h-6 w-6 text-emerald-500" />
              <h3 className="text-xl font-bold text-gray-900">Neighborhoods</h3>
            </div>
            <div className="space-y-4">
              {neighborhoods.map((neighborhood, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg transition-colors ${
                    neighborhood.isUser ? 'bg-emerald-50 border border-emerald-200' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`font-semibold ${neighborhood.isUser ? 'text-emerald-700' : 'text-gray-900'}`}>
                      {neighborhood.name}
                    </div>
                    <div className="text-sm font-medium text-gray-500">
                      #{neighborhood.ranking}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{neighborhood.members} members</span>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-600 font-medium">
                        {neighborhood.wasteReduction}% reduction
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Your Stats */}
          <div className="glass-card p-6 rounded-2xl eco-gradient text-white">
            <h3 className="text-lg font-bold mb-4">Your Community Impact</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-emerald-100">Total Points</span>
                <span className="font-bold">1,840</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-100">Challenges Completed</span>
                <span className="font-bold">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-100">Current Streak</span>
                <span className="font-bold">7 days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;