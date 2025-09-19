import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  User, 
  ArrowRight,
  BookOpen,
  Heart,
  Brain,
  Lightbulb,
  TrendingUp,
  Play
} from 'lucide-react';

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Posts', icon: BookOpen },
    { id: 'anxiety', name: 'Anxiety', icon: Heart },
    { id: 'depression', name: 'Depression', icon: Brain },
    { id: 'wellness', name: 'Wellness Tips', icon: Lightbulb },
    { id: 'research', name: 'Research', icon: TrendingUp },
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'Understanding Anxiety: A Comprehensive Guide to Managing Daily Stress',
      excerpt: 'Learn evidence-based techniques to identify anxiety triggers and develop healthy coping mechanisms for better mental health.',
      content: 'Anxiety affects millions of people worldwide, but with the right tools and understanding, it can be managed effectively...',
      author: 'Dr. Sarah Chen',
      publishedAt: new Date('2024-01-15'),
      category: 'anxiety',
      tags: ['anxiety', 'coping', 'mental health'],
      readTime: 8,
      featured: true,
      image: 'https://images.pexels.com/photos/3807738/pexels-photo-3807738.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.healthline.com/health/anxiety'
    },
    {
      id: 2,
      title: 'The Science Behind Mindfulness: How Meditation Changes Your Brain',
      excerpt: 'Discover the neurological benefits of mindfulness practice and how just 10 minutes daily can transform your mental wellbeing.',
      content: 'Recent neuroscience research shows that regular mindfulness practice literally rewires the brain for better emotional regulation...',
      author: 'Dr. Michael Rodriguez',
      publishedAt: new Date('2024-01-12'),
      category: 'wellness',
      tags: ['mindfulness', 'meditation', 'neuroscience'],
      readTime: 12,
      featured: false,
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.mayoclinic.org/healthy-lifestyle/consumer-health/in-depth/mindfulness-exercises/art-20046356'
    },
    {
      id: 3,
      title: 'Breaking the Stigma: Why Mental Health Conversations Matter',
      excerpt: 'Exploring how open dialogue about mental health creates supportive communities and encourages help-seeking behavior.',
      content: 'Mental health stigma remains one of the biggest barriers to treatment. By fostering open conversations...',
      author: 'Dr. Priya Sharma',
      publishedAt: new Date('2024-01-10'),
      category: 'wellness',
      tags: ['stigma', 'community', 'support'],
      readTime: 6,
      featured: true,
      image: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.nami.org/Blogs/NAMI-Blog/October-2017/9-Ways-to-Fight-Mental-Health-Stigma'
    },
    {
      id: 4,
      title: 'Digital Detox: Protecting Your Mental Health in the Social Media Age',
      excerpt: 'Learn practical strategies to maintain healthy boundaries with technology while staying connected to what matters.',
      content: 'Social media can significantly impact mental health. Here are evidence-based strategies for healthy digital consumption...',
      author: 'Dr. Emily Watson',
      publishedAt: new Date('2024-01-08'),
      category: 'wellness',
      tags: ['digital wellness', 'social media', 'boundaries'],
      readTime: 10,
      featured: false,
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.psychologytoday.com/us/blog/digital-wellness/202001/digital-detox-your-mental-health'
    },
    {
      id: 5,
      title: 'Sleep and Mental Health: The Critical Connection You Need to Know',
      excerpt: 'Understanding how sleep quality directly impacts mood, anxiety, and cognitive function, plus tips for better sleep hygiene.',
      content: 'Quality sleep is fundamental to mental health. Research shows that sleep disorders and mental health conditions...',
      author: 'Dr. James Liu',
      publishedAt: new Date('2024-01-05'),
      category: 'wellness',
      tags: ['sleep', 'mental health', 'wellness'],
      readTime: 9,
      featured: false,
      image: 'https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.sleepfoundation.org/how-sleep-works/why-do-we-need-sleep'
    },
    {
      id: 6,
      title: 'Cognitive Behavioral Therapy: Your Guide to Changing Thought Patterns',
      excerpt: 'An introduction to CBT techniques that help identify and modify negative thinking patterns for improved mental health.',
      content: 'CBT is one of the most effective therapeutic approaches for anxiety and depression. Learn the core principles...',
      author: 'Dr. Lisa Thompson',
      publishedAt: new Date('2024-01-03'),
      category: 'research',
      tags: ['CBT', 'therapy', 'mental health'],
      readTime: 15,
      featured: true,
      image: 'https://images.pexels.com/photos/8923962/pexels-photo-8923962.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.apa.org/ptsd-guideline/patients-and-families/cognitive-behavioral'
    },
    {
      id: 7,
      title: 'Building Resilience: Strategies for Bouncing Back from Life\'s Challenges',
      excerpt: 'Discover evidence-based techniques to develop emotional resilience and maintain mental strength during difficult times.',
      content: 'Resilience isn\'t something you\'re born with—it\'s a skill that can be developed through practice and intention...',
      author: 'Dr. Robert Kim',
      publishedAt: new Date('2024-01-01'),
      category: 'wellness',
      tags: ['resilience', 'coping', 'strength'],
      readTime: 11,
      featured: false,
      image: 'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.apa.org/topics/resilience'
    },
    {
      id: 8,
      title: 'The Role of Exercise in Mental Health: Moving Your Way to Wellness',
      excerpt: 'Explore how physical activity acts as a natural antidepressant and anxiety reducer, with practical exercise recommendations.',
      content: 'Regular physical activity is one of the most effective ways to improve mental health. Studies consistently show...',
      author: 'Dr. Maria Gonzalez',
      publishedAt: new Date('2023-12-28'),
      category: 'wellness',
      tags: ['exercise', 'mental health', 'wellness'],
      readTime: 7,
      featured: false,
      image: 'https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://www.mayoclinic.org/diseases-conditions/depression/in-depth/depression-and-exercise/art-20046495'
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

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
                {' '}Resources & Insights
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Evidence-based articles, expert insights, and practical guides to support 
              your mental wellness journey. Stay informed with the latest research and tips.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <category.icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'all' && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Articles</h2>
              <p className="text-gray-600">Our most popular and impactful mental health resources</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.slice(0, 2).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.publishedAt.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime} min read</span>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {selectedCategory === 'all' ? 'Latest Articles' : `${categories.find(c => c.id === selectedCategory)?.name} Articles`}
            </h2>
            <p className="text-gray-600">
              {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {post.featured && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-amber-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-3 text-xs text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime} min</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">Try adjusting your search terms or category filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white">Stay Updated</h2>
            <p className="text-xl text-blue-100">
              Get the latest mental health insights and resources delivered to your inbox weekly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
            
            <p className="text-blue-200 text-sm">
              No spam, unsubscribe anytime. Your privacy is protected.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;