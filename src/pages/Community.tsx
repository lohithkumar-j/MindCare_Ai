import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  MessageCircle, 
  Heart, 
  Calendar, 
  Clock, 
  Plus,
  Search,
  Filter,
  ThumbsUp,
  Reply,
  Shield,
  Star,
  Globe,
  Video,
  BookOpen,
  Award
} from 'lucide-react';

const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState('discussions');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics', color: 'bg-gray-100 text-gray-700' },
    { id: 'anxiety', name: 'Anxiety Support', color: 'bg-blue-100 text-blue-700' },
    { id: 'depression', name: 'Depression', color: 'bg-purple-100 text-purple-700' },
    { id: 'wellness', name: 'Wellness Tips', color: 'bg-green-100 text-green-700' },
    { id: 'relationships', name: 'Relationships', color: 'bg-pink-100 text-pink-700' },
    { id: 'work-stress', name: 'Work Stress', color: 'bg-amber-100 text-amber-700' },
  ];

  const discussions = [
    {
      id: 1,
      title: 'How do you manage anxiety during job interviews?',
      content: 'I have a big interview coming up and I always get so nervous that I can\'t think straight. Any tips from people who\'ve been through this?',
      author: 'Anonymous User',
      category: 'anxiety',
      replies: 23,
      likes: 45,
      timeAgo: '2 hours ago',
      isAnonymous: true,
      tags: ['anxiety', 'career', 'interviews']
    },
    {
      id: 2,
      title: 'Celebrating small wins - what made you smile today?',
      content: 'I managed to go for a 20-minute walk today after weeks of feeling unmotivated. What small victory are you celebrating?',
      author: 'Sarah M.',
      category: 'wellness',
      replies: 67,
      likes: 128,
      timeAgo: '4 hours ago',
      isAnonymous: false,
      tags: ['positivity', 'motivation', 'self-care']
    },
    {
      id: 3,
      title: 'Dealing with seasonal depression - support group',
      content: 'The shorter days are really affecting my mood. Looking for others who understand and maybe some coping strategies.',
      author: 'Anonymous User',
      category: 'depression',
      replies: 34,
      likes: 89,
      timeAgo: '6 hours ago',
      isAnonymous: true,
      tags: ['seasonal', 'depression', 'support']
    },
    {
      id: 4,
      title: 'Mindfulness apps that actually work?',
      content: 'I\'ve tried several meditation apps but can\'t seem to stick with any. What has worked for you long-term?',
      author: 'Mike R.',
      category: 'wellness',
      replies: 41,
      likes: 72,
      timeAgo: '8 hours ago',
      isAnonymous: false,
      tags: ['mindfulness', 'apps', 'meditation']
    },
    {
      id: 5,
      title: 'Setting boundaries with family during holidays',
      content: 'Family gatherings trigger my anxiety. How do you maintain your mental health while still being present for loved ones?',
      author: 'Anonymous User',
      category: 'relationships',
      replies: 56,
      likes: 103,
      timeAgo: '12 hours ago',
      isAnonymous: true,
      tags: ['boundaries', 'family', 'holidays']
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Weekly Anxiety Support Group',
      description: 'A safe space to share experiences and coping strategies',
      date: 'Every Wednesday',
      time: '7:00 PM EST',
      type: 'video',
      participants: 24,
      maxParticipants: 30
    },
    {
      id: 2,
      title: 'Mindfulness Meditation Session',
      description: 'Guided meditation for stress relief and mental clarity',
      date: 'Friday, Jan 19',
      time: '6:00 PM EST',
      type: 'video',
      participants: 18,
      maxParticipants: 25
    },
    {
      id: 3,
      title: 'Mental Health First Aid Workshop',
      description: 'Learn how to support friends and family in crisis',
      date: 'Saturday, Jan 20',
      time: '2:00 PM EST',
      type: 'workshop',
      participants: 45,
      maxParticipants: 50
    }
  ];

  const communityStats = [
    { label: 'Active Members', value: '12,500+', icon: Users },
    { label: 'Daily Discussions', value: '150+', icon: MessageCircle },
    { label: 'Support Given', value: '25,000+', icon: Heart },
    { label: 'Weekly Events', value: '8+', icon: Calendar }
  ];

  const filteredDiscussions = discussions.filter(discussion => {
    const matchesSearch = discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         discussion.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         discussion.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || discussion.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Mental Health
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                {' '}Community
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Connect with others on similar journeys. Share experiences, find support, 
              and build meaningful connections in a safe, moderated environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-lg transition-all duration-300">
                Join Discussion
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-all duration-300">
                Browse Events
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {communityStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
              {/* Tab Navigation */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setActiveTab('discussions')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'discussions'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <MessageCircle className="inline-block w-4 h-4 mr-2" />
                    Discussions
                  </button>
                  <button
                    onClick={() => setActiveTab('events')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'events'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Calendar className="inline-block w-4 h-4 mr-2" />
                    Events
                  </button>
                </div>
              </div>

              {/* Search and Filter */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search discussions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center">
                    <Plus className="w-5 h-5 mr-2" />
                    New Post
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-blue-600 text-white'
                          : category.color
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Content Area */}
              <AnimatePresence mode="wait">
                {activeTab === 'discussions' && (
                  <motion.div
                    key="discussions"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    {filteredDiscussions.map((discussion, index) => (
                      <motion.div
                        key={discussion.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                              {discussion.isAnonymous ? (
                                <Shield className="w-5 h-5 text-white" />
                              ) : (
                                <span className="text-white font-semibold">
                                  {discussion.author.charAt(0)}
                                </span>
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{discussion.author}</p>
                              <p className="text-sm text-gray-500">{discussion.timeAgo}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            categories.find(c => c.id === discussion.category)?.color || 'bg-gray-100 text-gray-700'
                          }`}>
                            {categories.find(c => c.id === discussion.category)?.name}
                          </span>
                        </div>

                        <h3 className="text-xl font-semibold text-gray-900 mb-3">{discussion.title}</h3>
                        <p className="text-gray-600 mb-4">{discussion.content}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {discussion.tags.map((tag) => (
                            <span
                              key={tag}
                              className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6">
                            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
                              <ThumbsUp className="w-4 h-4" />
                              <span className="text-sm">{discussion.likes}</span>
                            </button>
                            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
                              <Reply className="w-4 h-4" />
                              <span className="text-sm">{discussion.replies} replies</span>
                            </button>
                          </div>
                          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                            Join Discussion
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'events' && (
                  <motion.div
                    key="events"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    {upcomingEvents.map((event, index) => (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-3 rounded-lg">
                              {event.type === 'video' ? (
                                <Video className="w-6 h-6 text-white" />
                              ) : (
                                <BookOpen className="w-6 h-6 text-white" />
                              )}
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900">{event.title}</h3>
                              <p className="text-gray-600">{event.description}</p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{event.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{event.time}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">
                              {event.participants}/{event.maxParticipants}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Globe className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">Online</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="w-full bg-gray-200 rounded-full h-2 mr-4">
                            <div 
                              className="bg-gradient-to-r from-blue-600 to-teal-600 h-2 rounded-full"
                              style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                            ></div>
                          </div>
                          <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap">
                            Join Event
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Community Guidelines */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-blue-600" />
                  Community Guidelines
                </h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Be respectful and supportive to all members</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Share experiences, not medical advice</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Respect privacy and anonymity choices</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Report inappropriate content immediately</span>
                  </li>
                </ul>
              </div>

              {/* Top Contributors */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Star className="w-5 h-5 mr-2 text-amber-500" />
                  Top Contributors
                </h3>
                <div className="space-y-4">
                  {[
                    { name: 'Sarah M.', contributions: 156, badge: 'Helper' },
                    { name: 'Mike R.', contributions: 134, badge: 'Supporter' },
                    { name: 'Anonymous User', contributions: 98, badge: 'Listener' },
                  ].map((contributor, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-semibold">
                            {contributor.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{contributor.name}</p>
                          <p className="text-xs text-gray-500">{contributor.contributions} contributions</p>
                        </div>
                      </div>
                      <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-xs font-medium">
                        {contributor.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Crisis Resources */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-red-900 mb-4">Crisis Resources</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-red-900">Crisis Text Line</p>
                    <p className="text-red-700">Text HOME to 741741</p>
                  </div>
                  <div>
                    <p className="font-medium text-red-900">National Suicide Prevention Lifeline</p>
                    <p className="text-red-700">Call 988</p>
                  </div>
                  <div>
                    <p className="font-medium text-red-900">Emergency</p>
                    <p className="text-red-700">Call 911</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;