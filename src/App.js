import React, { useState, useEffect } from 'react';
import { Search, Menu, Sun, Moon, X, Calendar, Clock, User, BookOpen, Brain, ChevronRight, Hash } from 'lucide-react';

// Sample content data with full post content
const sections = {
  writing: [
    {
      id: 1,
      title: "The Art of Data Storytelling in Product Development",
      excerpt: "Numbers don't speak for themselves—they need a translator. Here's how I've learned to bridge the gap between raw data and actionable product insights.",
      content: `Data without context is just noise. After months of building dashboards that collected digital dust, I realized the problem wasn't the data—it was how I was presenting it.

The best data analysts aren't just number crunchers; we're storytellers. We take the messy, complex reality of user behavior and distill it into narratives that drive decisions. This means understanding not just what the data says, but what it means for the product, the users, and the business.

I've learned to start every analysis with a question, not a query. What problem are we trying to solve? What decision are we trying to make? These questions shape everything that follows—from data collection to visualization to recommendation.

The magic happens in the translation layer. Taking payment flow analytics and turning them into insights about user friction. Converting dashboard metrics into product roadmap priorities. Transforming customer behavior patterns into growth strategies.

This is where my product management background becomes invaluable. I understand the pressures product teams face, the questions they're asking, and the format they need answers in. Data analysis isn't just about finding insights—it's about packaging them in ways that create action.

Building trust with stakeholders means being transparent about limitations and confident about what the data actually tells us. It's the difference between being a data provider and being a strategic partner.`,
      date: "August 20, 2025",
      readTime: "5 min read",
      tags: ["data-storytelling", "product", "analytics"]
    },
    {
      id: 2,
      title: "Process Before Code: My Systematic Approach to Data Requests",
      excerpt: "Every data request starts the same way: with a conversation, not a SQL query. Here's the framework I use to ensure I'm solving the right problem.",
      content: `The worst data work I've done started with jumping straight into the code. The best work started with understanding the 'why' behind the ask.

My process is simple but deliberate: Sketch → Document → Build → Analyze. It sounds slower, but it's actually faster because it prevents the endless revision cycles that come from solving the wrong problem.

First, I sketch out the problem in Excalidraw. Visual thinking helps me understand the data flows, identify edge cases, and spot potential issues before I write a single line of SQL. This is where my cross-functional experience shines—I can think through the product implications while mapping the technical requirements.

Then I document everything in Confluence. The problem statement, the approach, the assumptions, the limitations. This isn't bureaucracy—it's insurance. Future me (and my teammates) will thank me for the context.

Only then do I start building. But because I've done the upfront work, the building phase is focused and efficient. I know exactly what I'm building and why.

The analysis phase is where insights emerge. But they're grounded in the problem we originally set out to solve, not just interesting patterns I happened to find in the data.

This systematic approach has transformed how I work with stakeholders. They see the thought process, understand the trade-offs, and trust the results because they were part of defining the problem.`,
      date: "August 15, 2025",
      readTime: "3 min read",
      tags: ["process", "methodology", "data-analysis"]
    },
    {
      id: 3,
      title: "Leverage Is Thoughtful Work with Outsized Impact",
      excerpt: "There's a kind of work that quietly multiplies. It's not louder or more visible, but it shapes outcomes across time and across teams.",
      content: `There's a kind of work that quietly multiplies. It's not louder or more visible, but it shapes outcomes across time and across teams. That kind of work is leverage: the art of getting the most value from the least input.

Leverage isn't about shortcuts. It's about thoughtfulness. It's the discipline of asking not just what needs to be done, but what will matter the most, last the longest, and have the widest impact. That shift—from effort to impact—is what separates busyness from effectiveness.

I don't always get this right. I still catch myself solving the immediate thing instead of stepping back to ask whether I'm working on the most leveraged problem. But I'm learning to pay more attention. I'm learning to ask better questions before I dive in.

The highest-leverage work requires saying no to good opportunities in favor of great ones. It means building systems instead of solving problems one at a time. It means teaching instead of just doing. It means creating frameworks that help others make better decisions independently.

This kind of work takes more upfront effort. It requires deeper thinking, better communication, and more patience. But it pays dividends over time through stronger foundations, clearer processes, healthier teams, and better outcomes. It takes discipline to find and protect it. It takes even more to say no to the good work in order to say yes to the highest-leverage work.

I'm writing this mostly to remind myself. Because I need the reminder often. The goal isn't to do more. The goal is to do what matters most—and let that work carry its own weight.`,
      date: "August 10, 2025",
      readTime: "4 min read",
      tags: ["leadership", "strategy", "effectiveness"]
    }
  ],
  deepThoughts: [
    {
      id: 1,
      title: "The Uncomfortable Truth About Data-Driven Culture",
      excerpt: "Everyone wants to be 'data-driven' until the data contradicts their intuition. Building a truly analytical culture requires more than tools—it requires intellectual humility.",
      content: `Data-driven culture is a buzzword that most organizations claim to embrace but few actually practice. The real test isn't whether you use data in your decisions—it's whether you change your mind when the data disagrees with you.

I've watched product teams commission analysis hoping to validate decisions they've already made. I've seen executives cherry-pick metrics that support their preferred strategy. I've been in meetings where compelling data was dismissed because it was 'just correlation.'

True data-driven culture requires intellectual humility. It means being willing to be wrong, to change course, to admit when your hypothesis doesn't hold up. It means asking better questions, not just finding better answers.

The most valuable thing I can do as a data analyst isn't just provide accurate numbers—it's create an environment where those numbers can influence decisions, even uncomfortable ones.

This is why documentation matters. Why process matters. Why clear communication matters. Not because they're bureaucratic necessities, but because they create the conditions for honest, evidence-based decision making.

Building this culture starts with modeling the behavior you want to see. Being transparent about uncertainty. Acknowledging when the data is incomplete. Celebrating when someone changes their mind based on new evidence.

It's slow work, but it's the only way to build organizations that actually learn and adapt based on what's really happening, not what we wish were happening.`,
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
                className={`mobile-nav-button ${currentSection === item.key ? 'active' : ''}`}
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

// Individual Post View Component
const PostView = ({ post, onBack, darkMode }) => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <button 
        onClick={onBack}
        className={`flex items-center space-x-2 mb-8 text-sm transition-colors ${
          darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'
        }`}
      >
        <span>←</span>
        <span>Back to all writing</span>
      </button>
      
      <article>
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <div className={`flex items-center space-x-3 text-sm mb-8 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        
        <div className={`prose max-w-none leading-relaxed whitespace-pre-line text-base ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {post.content}
        </div>
        
        <div className={`mt-8 pt-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span
                key={tag}
                className={`px-3 py-1 text-sm rounded border ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-700 text-gray-300' 
                    : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

// Home Section
const HomeSection = ({ onNavigate, darkMode, onPostClick }) => {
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
          className={`card-button group flex items-center justify-between`}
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
          className={`card-button group flex items-center justify-between`}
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
          className={`card-button group flex items-center justify-between`}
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
            <div 
              key={post.id} 
              className={`p-3 rounded border cursor-pointer transition-colors ${
                darkMode ? 'border-gray-800 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'
              }`}
              onClick={() => onPostClick(post)}
            >
              <h3 className="font-medium mb-1 hover:underline">{post.title}</h3>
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

// Writing Section Component  
const WritingSection = ({ darkMode, onPostClick }) => {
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
            className="tag-button"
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
            <h2 
              className="text-xl font-semibold mb-3 cursor-pointer hover:underline"
              onClick={() => onPostClick(post)}
              style={{ userSelect: 'none' }}
            >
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
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTag(tag);
                    }}
                    className="text-xs px-2 py-1 rounded transition-colors tag-button"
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

// Deep Thoughts Section Component
const DeepThoughtsSection = ({ darkMode, onPostClick }) => {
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
            <h2 
              className="text-xl font-semibold mb-3 cursor-pointer hover:underline"
              onClick={() => onPostClick(post)}
              style={{ userSelect: 'none' }}
            >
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

// About Section Component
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
              <span key={index} className="contact-button">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Interests</h2>
          <div className="flex flex-wrap gap-2">
            {aboutContent.interests.map((interest, index) => (
              <span key={index} className="contact-button">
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
        <div className="flex space-x-6">
          <a
            href="https://www.linkedin.com/in/holden-jahn/"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm hover:underline transition-colors ${
              darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            LinkedIn
          </a>
          <a
            href="mailto:holden.jahn@webconnex.io"
            className={`text-sm hover:underline transition-colors ${
              darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Email
          </a>
          <a
            href="https://github.com/Holdenj42/Portfolio-Guide"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm hover:underline transition-colors ${
              darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            GitHub
          </a>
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
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentView, setCurrentView] = useState('section'); // 'section' or 'post'

  // Add dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSectionChange = (section) => {
    setCurrentSection(section);
    setSelectedPost(null);
    setCurrentView('section');
    setMobileNavOpen(false);
  };

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setCurrentView('post');
  };

  const handleBackToList = () => {
    setSelectedPost(null);
    setCurrentView('section');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const renderCurrentView = () => {
    // Show individual post view
    if (currentView === 'post' && selectedPost) {
      return <PostView post={selectedPost} onBack={handleBackToList} darkMode={darkMode} />;
    }

    // Show section view
    switch (currentSection) {
      case 'home':
        return <HomeSection onNavigate={handleSectionChange} darkMode={darkMode} onPostClick={handlePostClick} />;
      case 'writing':
        return <WritingSection darkMode={darkMode} onPostClick={handlePostClick} />;
      case 'deep-thoughts':
        return <DeepThoughtsSection darkMode={darkMode} onPostClick={handlePostClick} />;
      case 'about':
        return <AboutSection darkMode={darkMode} />;
      default:
        return <HomeSection onNavigate={handleSectionChange} darkMode={darkMode} onPostClick={handlePostClick} />;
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
              className="logo-button text-xl font-bold"
            >
              Holden Jahn
            </button>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map(item => (
                <button
                  key={item.key}
                  onClick={() => handleSectionChange(item.key)}
                  className={`nav-button ${currentSection === item.key ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={toggleDarkMode} 
                className="icon-button"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setMobileNavOpen(true)}
                className="icon-button md:hidden"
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
        {renderCurrentView()}
      </main>
    </div>
  );
};

export default NotionStyleJournal;