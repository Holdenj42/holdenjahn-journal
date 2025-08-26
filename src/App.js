import React, { useState } from 'react';
import { Search, Menu, Sun, Moon, X, Calendar, Clock, User, BookOpen, Brain, ChevronRight, Hash } from 'lucide-react';

// Sample content data
const sections = {
  writing: [
    {
      id: 1,
      title: "The Art of Data Storytelling in Product Development",
      excerpt: "Numbers don't speak for themselves—they need a translator. Here's how I've learned to bridge the gap between raw data and actionable product insights.",
      content: `Data without context is just noise. After months of building dashboards that collected digital dust, I realized the problem wasn't the data—it was how I was presenting it.`,
      date: "August 20, 2025",
      readTime: "5 min read",
      tags: ["data-storytelling", "product", "analytics"]
    },
    {
      id: 2,
      title: "Process Before Code: My Systematic Approach to Data Requests",
      excerpt: "Every data request starts the same way: with a conversation, not a SQL query. Here's the framework I use to ensure I'm solving the right problem.",
      content: `The worst data work I've done started with jumping straight into the code. The best work started with understanding the 'why' behind the ask.`,
      date: "August 15, 2025",
      readTime: "3 min read",
      tags: ["process", "methodology", "data-analysis"]
    }
  ],
  deepThoughts: [
    {
      id: 1,
      title: "The Uncomfortable Truth About Data-Driven Culture",
      excerpt: "Everyone wants to be 'data-driven' until the data contradicts their intuition. Building a truly analytical culture requires more than tools—it requires intellectual humility.",
      content: `Data-driven culture is a buzzword that most organizations claim to embrace but few actually practice.`,
      date: "August 18, 2025",
      readTime: "7 min read",
      tags: ["culture", "leadership", "decision-making"]
    }
  ]
};

const aboutContent = {
  bio: `Data Analyst at Webconnex with a unique background bridging product management and analytics. I specialize in turning complex data into actionable insights that drive product decisions and business growth.

My journey from payments product management to data analytics gives me a rare perspective on both sides of the product development equation. I understand the questions product teams need answered and the format they need them in.

When I'm not diving deep into data, you'll find me exploring the outdoors, cheering on the Texas A&M Aggies, or planning my next hiking adventure.`,
  
  currentFocus: [
    "Leading complete data infrastructure rebuild at Webconnex",
    "Building payment analytics dashboards for fee capture and reconciliation", 
    "Developing cross-functional collaboration frameworks",
    "Creating systematic approaches to data request workflows"
  ],
  
  skills: [
    "Advanced SQL & Redshift",
    "Dashboard Development", 
    "Payment Systems Analytics",
    "Product Data Strategy",
    "Process Documentation",
    "Cross-functional Communication"
  ],
  
  interests: [
    "Hiking and outdoor adventures",
    "Texas A&M football (Gig 'em! 👍)",
    "Exploring new trails and national parks",
    "Weekend sports and staying active",
    "Sauna therapy and wellness practices"
  ]
};

// Mobile Navigation
const MobileNav = ({ isOpen, onClose, currentSection, onSectionChange, darkMode }) => {
  if (!isOpen) return null;
  
  const navItems = [
    { key: 'home', label: 'Home', icon: '🏠' },
    { key: 'writing', label: 'Writing', icon: '✍️' },
    { key: 'deep-thoughts', label: 'Deep Thoughts', icon: '🧠' },
    { key: 'about', label: 'About', icon: '👨‍💻' }
  ];
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-20 z-50 md:hidden">
      <div className={`fixed right-0 top-0 h-full w-80 shadow-lg ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className={`flex items-center justify-between p-6 border-b ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
          <span className="text-lg font-medium">Navigation</span>
          <button onClick={onClose} className={`p-1 rounded ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="p-4">
          <div className="space-y-1">
            {navItems.map(item => (
              <button
                key={item.key}
                onClick={() => {
                  onSectionChange(item.key);
                  onClose();
                }}
                className={`flex items-center space-x-3 w-full text-left py-2 px-3 rounded text-sm transition-colors ${
                  currentSection === item.key 
                    ? darkMode ? 'bg-gray-800' : 'bg-gray-100'
                    : darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};

// Home Section
const HomeSection = ({ onNavigate, darkMode }) => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-4xl font-bold mb-2">Holden Jahn</h1>
        <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Data Analyst working to bridge the gap between product and data
        </p>
        <p className={`text-base mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
          Building strategy and metrics to push product innovation and growth
        </p>
      </div>

      {/* Navigation Sections */}
      <div className="space-y-6">
        <div 
          onClick={() => onNavigate('writing')}
          className={`group flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${
            darkMode ? 'border-gray-800 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-xl">✍️</span>
            <div>
              <h3 className="font-medium">Writing</h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Essays and reflections on data analytics and product strategy
              </p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${
            darkMode ? 'text-gray-400' : 'text-gray-400'
          }`} />
        </div>

        <div 
          onClick={() => onNavigate('deep-thoughts')}
          className={`group flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${
            darkMode ? 'border-gray-800 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-xl">🧠</span>
            <div>
              <h3 className="font-medium">Deep Thoughts</h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Longer reflections on culture, leadership, and decision-making
              </p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${
            darkMode ? 'text-gray-400' : 'text-gray-400'
          }`} />
        </div>

        <div 
          onClick={() => onNavigate('about')}
          className={`group flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${
            darkMode ? 'border-gray-800 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-xl">👨‍💻</span>
            <div>
              <h3 className="font-medium">About</h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Background, skills, and interests
              </p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${
            darkMode ? 'text-gray-400' : 'text-gray-400'
          }`} />
        </div>
      </div>

      {/* Recent Posts */}
      <div className="mt-16">
        <h2 className="text-xl font-semibold mb-6">Recent</h2>
        <div className="space-y-4">
          {[...sections.writing, ...sections.deepThoughts].slice(0, 3).map(post => (
            <div key={post.id} className={`p-3 rounded border cursor-pointer transition-colors ${
              darkMode ? 'border-gray-800 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'
            }`}>
              <h3 className="font-medium mb-1">{post.title}</h3>
              <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {post.excerpt.slice(0, 120)}...
              </p>
              <div className={`flex items-center space-x-2 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Writing Section
const WritingSection = ({ darkMode }) => {
  const [selectedTag, setSelectedTag] = useState('all');
  const allTags = ['all', ...new Set(sections.writing.flatMap(post => post.tags))];
  
  const filteredPosts = selectedTag === 'all' 
    ? sections.writing 
    : sections.writing.filter(post => post.tags.includes(selectedTag));

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-2">Writing</h1>
        <p className={`text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Thoughts on data analytics, product strategy, and professional growth
        </p>
      </div>

      {/* Tag Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {allTags.map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1 text-sm rounded border transition-colors ${
              selectedTag === tag
                ? darkMode 
                  ? 'bg-gray-800 border-gray-700 text-white' 
                  : 'bg-gray-100 border-gray-300'
                : darkMode
                  ? 'border-gray-800 hover:bg-gray-800 text-gray-400 hover:text-white'
                  : 'border-gray-200 hover:bg-gray-50 text-gray-600'
            }`}
          >
            {tag === 'all' ? 'All' : tag}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-8">
        {filteredPosts.map(post => (
          <article key={post.id} className={`pb-8 border-b last:border-b-0 ${
            darkMode ? 'border-gray-800' : 'border-gray-200'
          }`}>
            <h2 className="text-xl font-semibold mb-3 cursor-pointer hover:underline">
              {post.title}
            </h2>
            <p className={`mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {post.excerpt}
            </p>
            
            <div className="flex items-center justify-between">
              <div className={`flex items-center space-x-3 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`text-xs px-2 py-1 rounded transition-colors ${
                      darkMode 
                        ? 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

// Deep Thoughts Section
const DeepThoughtsSection = ({ darkMode }) => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-2">Deep Thoughts</h1>
        <p className={`text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Longer reflections on organizational culture, leadership, and decision-making systems
        </p>
      </div>

      <div className="space-y-8">
        {sections.deepThoughts.map(post => (
          <article key={post.id} className={`pb-8 border-b last:border-b-0 ${
            darkMode ? 'border-gray-800' : 'border-gray-200'
          }`}>
            <h2 className="text-xl font-semibold mb-3 cursor-pointer hover:underline">
              {post.title}
            </h2>
            <p className={`mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {post.excerpt}
            </p>
            
            <div className="flex items-center justify-between">
              <div className={`flex items-center space-x-3 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className={`text-xs px-2 py-1 rounded ${
                      darkMode 
                        ? 'bg-gray-800 text-gray-400' 
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

// About Section
const AboutSection = ({ darkMode }) => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-2">About</h1>
        <p className={`text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Data Analyst, product strategist, and systems thinker
        </p>
      </div>

      {/* Bio */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Background</h2>
        <div className={`prose max-w-none leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          <p>{aboutContent.bio}</p>
        </div>
      </div>

      {/* Current Focus */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Currently Working On</h2>
        <ul className="space-y-3">
          {aboutContent.currentFocus.map((item, index) => (
            <li key={index} className={`flex items-start ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              <span className="mr-3 mt-2">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Skills & Interests */}
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-semibold mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {aboutContent.skills.map((skill, index) => (
              <span key={index} className={`px-3 py-1 text-sm rounded border ${
                darkMode 
                  ? 'bg-gray-800 border-gray-700 text-gray-300' 
                  : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Interests</h2>
          <div className="flex flex-wrap gap-2">
            {aboutContent.interests.map((interest, index) => (
              <span key={index} className={`px-3 py-1 text-sm rounded border ${
                darkMode 
                  ? 'bg-gray-800 border-gray-700 text-gray-300' 
                  : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}>
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Connect</h2>
        <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Always happy to discuss data strategy, product analytics, or Texas A&M football.
        </p>
        <div className="flex space-x-4">
          {['LinkedIn', 'Email', 'GitHub'].map(platform => (
            <a
              key={platform}
              href="#"
              className={`px-4 py-2 text-sm border rounded hover:bg-gray-50 transition-colors ${
                darkMode 
                  ? 'border-gray-700 text-gray-300 hover:bg-gray-800' 
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {platform}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main App
const NotionStyleJournal = () => {
  const [currentSection, setCurrentSection] = useState('home');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleSectionChange = (section) => {
    setCurrentSection(section);
    setMobileNavOpen(false);
  };

 const toggleDarkMode = () => {
  setDarkMode(!darkMode);
  // Apply dark class to document body
  if (!darkMode) {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark');
  }
};

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return <HomeSection onNavigate={handleSectionChange} darkMode={darkMode} />;
      case 'writing':
        return <WritingSection darkMode={darkMode} />;
      case 'deep-thoughts':
        return <DeepThoughtsSection darkMode={darkMode} />;
      case 'about':
        return <AboutSection darkMode={darkMode} />;
      default:
        return <HomeSection onNavigate={handleSectionChange} darkMode={darkMode} />;
    }
  };

  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'writing', label: 'Writing' },
    { key: 'deep-thoughts', label: 'Deep Thoughts' },
    { key: 'about', label: 'About' }
  ];

  return (
    <div className={`min-h-screen transition-colors ${
      darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
    }`}>
      {/* Header */}
      <header className={`border-b transition-colors ${
        darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'
      }`}>
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => handleSectionChange('home')}
              className="text-xl font-bold"
            >
              Holden Jahn
            </button>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map(item => (
                <button
                  key={item.key}
                  onClick={() => handleSectionChange(item.key)}
                  className={`text-sm transition-colors ${
                    currentSection === item.key 
                      ? darkMode ? 'text-white' : 'text-gray-900'
                      : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={toggleDarkMode} 
                className={`p-2 rounded transition-colors ${
                  darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setMobileNavOpen(true)}
                className={`p-2 rounded md:hidden transition-colors ${
                  darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNav 
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        currentSection={currentSection}
        onSectionChange={handleSectionChange}
        darkMode={darkMode}
      />

      {/* Main Content */}
      <main>
        {renderCurrentSection()}
      </main>
    </div>
  );
};

export default NotionStyleJournal;
