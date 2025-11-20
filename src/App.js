import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Briefcase, User, Phone, ChevronDown, Play, Pause, Sparkles, Menu, X } from 'lucide-react';

// Enhanced Typing Animation Component with Pure White Text
const ModernTypingAnimation = ({ onComplete }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  
  const fullText = ['Full Stack Developer', 'Associate Software Engineer', 'Web Developer'];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % fullText.length;
      const currentText = fullText[i];
      
      setText(isDeleting 
        ? currentText.substring(0, text.length - 1)
        : currentText.substring(0, text.length + 1)
      );
      
      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && text === currentText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        
        // After all 3 titles are shown, trigger completion
        if (loopNum + 1 >= fullText.length) {
          setTimeout(() => {
            onComplete?.();
          }, 1000);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, fullText, onComplete]);

  return (
    <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold text-white min-h-[60px] md:min-h-[72px] lg:min-h-[84px] flex items-center justify-center text-center px-4">
      {text}
      <span className="ml-1 w-1 h-8 md:h-12 bg-white animate-pulse">|</span>
    </h2>
  );
};

// Enhanced 3D Name with Purple Theme - Mobile Responsive
const Modern3DName = () => {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative mb-6 md:mb-8">
      <div className="relative">
        {/* Enhanced Floating Animation */}
        <div className="animate-float-slow hover:animate-float-fast transition-all duration-1000">
          {/* Glow Background */}
          <div className="absolute inset-0 blur-2xl md:blur-3xl opacity-30 scale-110 md:scale-125">
            <h1 className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-black text-purple-400 text-center px-2">
              KRISHNA MOUNIKA
            </h1>
          </div>
          
          {/* 3D Text Layers */}
          <div className="relative">
            {/* Deep Shadow */}
            <div className="absolute inset-0 transform translate-x-2 translate-y-2 md:translate-x-3 md:translate-y-3">
              <h1 className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-black text-purple-900/20 text-center px-2">
                KRISHNA MOUNIKA
              </h1>
            </div>
            
            {/* Mid Shadow */}
            <div className="absolute inset-0 transform translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2">
              <h1 className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-black text-purple-700/30 text-center px-2">
                KRISHNA MOUNIKA
              </h1>
            </div>
            
            {/* Main Text */}
            <h1 className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-400 to-purple-500 text-center relative z-10 hover:bg-gradient-to-r hover:from-pink-400 hover:via-purple-500 hover:to-pink-400 transition-all duration-500 px-2">
              KRISHNA MOUNIKA
            </h1>
          </div>
          
          {/* Floating Particles - Hidden on mobile */}
          <div className="hidden md:block absolute -top-4 -right-4 w-8 h-8 bg-pink-400 rounded-full blur-sm opacity-70 animate-bounce"></div>
          <div className="hidden md:block absolute -bottom-2 -left-4 w-6 h-6 bg-purple-400 rounded-full blur-sm opacity-70 animate-bounce" style={{animationDelay: '0.5s'}}></div>
          <div className="hidden md:block absolute top-1/2 -right-6 w-4 h-4 bg-purple-300 rounded-full blur-sm opacity-70 animate-bounce" style={{animationDelay: '1s'}}></div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Floating 3D Card with Purple Glass Effect - Mobile Responsive
const Modern3DCard = ({ title, skills, index }) => {
  const cardRef = useRef(null);
  
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      // Disable 3D effect on touch devices
      if ('ontouchstart' in window) return;
      
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateY = ((x - centerX) / centerX) * 15;
      const rotateX = ((centerY - y) / centerY) * 15;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(147, 51, 234, 0.3), rgba(255, 255, 255, 0.1))`;
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      card.style.background = 'rgba(255, 255, 255, 0.1)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative group cursor-pointer transition-all duration-500 ease-out backdrop-blur-lg w-full"
      style={{
        transformStyle: 'preserve-3d',
        animation: `float 3s ease-in-out ${index * 0.2}s infinite alternate`,
      }}
    >
      <div className="relative p-4 md:p-6 lg:p-8 rounded-2xl md:rounded-3xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl shadow-lg md:shadow-2xl transition-all duration-500 group-hover:shadow-purple-500/25 group-hover:border-purple-300/30"
           style={{
             transform: 'translateZ(30px)',
           }}>
        <div className="text-center">
          <div className="text-xl md:text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4 md:mb-6">{title}</div>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mx-auto mb-4 md:mb-6"></div>
          <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="px-2 md:px-4 py-1 md:py-2 rounded-lg md:rounded-xl text-white/90 border border-white/20 transition-all duration-300 cursor-default bg-white/5 hover:bg-gradient-to-r hover:from-purple-500/30 hover:to-pink-500/30 hover:border-purple-400/50 hover:text-white backdrop-blur-sm text-xs md:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        {/* Animated Border */}
        <div className="absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10">
          <div className="absolute inset-[2px] rounded-2xl md:rounded-3xl bg-gray-900"></div>
        </div>
        
        {/* Floating Stars */}
        <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
          <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-pink-400 animate-spin" />
        </div>
      </div>
    </div>
  );
};

// Floating Background Elements
const FloatingBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated Gradient Orbs */}
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-purple-500/20 rounded-full blur-2xl md:blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-pink-500/20 rounded-full blur-2xl md:blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-purple-400/10 rounded-full blur-2xl md:blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px] md:bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
    </div>
  );
};

// Mobile Navigation Menu
const MobileNavMenu = ({ isOpen, onClose, activeSection, setActiveSection, scrollToSection, sections }) => {
  return (
    <div className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
      isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
    }`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className={`absolute top-0 right-0 h-full w-3/4 max-w-sm bg-gray-900/95 backdrop-blur-xl border-l border-white/20 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Navigation Items */}
          <div className="mt-12 space-y-4">
            {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item, index) => (
              <button
                key={item}
                onClick={() => {
                  setActiveSection(index);
                  scrollToSection(sections[index]);
                  onClose();
                }}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 relative font-medium ${
                  activeSection === index 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-semibold bg-white/5 border border-white/20' 
                    : 'text-gray-300 hover:text-purple-300 hover:bg-white/5'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ModernPortfolio() {
  const [activeSection, setActiveSection] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [typingCompleted, setTypingCompleted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sectionRefs = useRef({});
  const autoScrollInterval = useRef(null);
  const sections = ['home', 'about', 'projects', 'skills', 'contact'];

  // Enhanced projects array - Normal display (no carousel)
  const projects = [
    {
      title: "Novya",
      tech: ["React", "Django", "PostgreSQL", "Redis"],
      description: "A revolutionary full-stack platform built with cutting-edge technologies. Features real-time collaboration, advanced analytics, and seamless user experiences.",
      image: "🔄",
      gradient: "from-purple-500/20 to-pink-500/20",
      delay: 0
    },
    {
      title: "FlowTrack",
      tech: ["React", "FastAPI", "PostgreSQL", "Docker"],
      description: "Intelligent workflow management system with AI-powered insights and automated task routing for enterprise teams.",
      image: "📊",
      gradient: "from-purple-600/20 to-purple-400/20",
      delay: 200
    },
    {
      title: "Vunathi Capital",
      tech: ["React", "Node.js", "Firebase", "Stripe"],
      description: "Next-generation financial platform offering real-time portfolio management and intelligent investment strategies.",
      image: "💼",
      gradient: "from-pink-500/20 to-purple-500/20",
      delay: 400
    }
  ];

  // Enhanced skills with 3D card style
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS","Bootstrap"]
    },
    {
      title: "Backend", 
      skills: ["Python", "Node.js", "Django", "FastAPI", "Java", "Spring Boot"]
    },
    {
      title: "Database",
      skills: ["PostgreSQL", "Firebase", "MySQL"]
    },
    {
      title: "Tools & Others",
      skills: ["Github", "REST APIs", "Swagger", "Postman","VScode","Eclipse"]
    }
  ];

  // Handle typing completion
  const handleTypingComplete = () => {
    setTypingCompleted(true);
  };

  // Auto-scrolling functionality - CONTINUOUS LOOP
  useEffect(() => {
    if (isAutoScrolling && !isPaused && typingCompleted) {
      autoScrollInterval.current = setInterval(() => {
        setActiveSection(prev => {
          const next = (prev + 1) % sections.length;
          scrollToSection(sections[next], true);
          return next;
        });
      }, 5000); // 5 seconds per section
    }

    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current);
      }
    };
  }, );

  // Pause auto-scroll on user interaction
  useEffect(() => {
    const handleUserInteraction = () => {
      setIsPaused(true);
      setTimeout(() => setIsPaused(false), 15000);
    };

    window.addEventListener('wheel', handleUserInteraction);
    window.addEventListener('touchstart', handleUserInteraction);
    window.addEventListener('keydown', handleUserInteraction);

    return () => {
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      sections.forEach((section, index) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(index);
          }
        }
      });

      Object.keys(sectionRefs.current).forEach(key => {
        const element = sectionRefs.current[key];
        if (element) {
          const rect = element.getBoundingClientRect();
          const isInView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
          setIsVisible(prev => ({ ...prev, [key]: isInView }));
        }
      });
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Throttle scroll events for better performance
    let scrollTimeout;
    const throttledScroll = () => {
      if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
          handleScroll();
          scrollTimeout = null;
        }, 10);
      }
    };

    window.addEventListener('scroll', throttledScroll);
    window.addEventListener('mousemove', handleMouseMove);
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  const scrollToSection = (id, smooth = true) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    }
  };

  const toggleAutoScroll = () => {
    setIsAutoScrolling(!isAutoScrolling);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen overflow-x-hidden relative bg-gradient-to-br from-gray-900 via-navy-900 to-gray-900 text-white">
      <FloatingBackground />
      
      {/* Enhanced Cursor follower - Hidden on touch devices */}
      <div 
        className="pointer-events-none fixed w-8 h-8 rounded-full z-50 transition-transform duration-100 mix-blend-difference hidden md:block"
        style={{
          left: mousePosition.x - 16,
          top: mousePosition.y - 16,
          background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)',
        }}
      />

      {/* Auto-scroll control button */}
      <button
        onClick={toggleAutoScroll}
        className={`fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 p-2 md:p-3 rounded-lg md:rounded-xl transition-all duration-300 backdrop-blur-lg border border-white/20 ${
          isAutoScrolling 
            ? 'bg-purple-500/20 text-white shadow-lg shadow-purple-500/25' 
            : 'bg-white/10 border-white/30 text-white hover:border-purple-300'
        } hover:scale-110 transform hover:shadow-purple-500/25`}
        title={isAutoScrolling ? 'Pause Auto-scroll' : 'Resume Auto-scroll'}
      >
        {isAutoScrolling ? (
          <Pause className="w-4 h-4 md:w-5 md:h-5" />
        ) : (
          <Play className="w-4 h-4 md:w-5 md:h-5" />
        )}
      </button>

      {/* Enhanced Section indicators - Hidden on mobile */}
      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 md:gap-4 hidden md:flex">
        {sections.map((section, index) => (
          <button
            key={section}
            onClick={() => {
              setActiveSection(index);
              scrollToSection(section);
              setIsPaused(true);
              setTimeout(() => setIsPaused(false), 15000);
            }}
            className={`relative w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 backdrop-blur-lg border border-white/30 ${
              activeSection === index 
                ? 'scale-125 md:scale-150 bg-purple-500 shadow-lg shadow-purple-500/50' 
                : 'bg-white/20 hover:bg-white/40 hover:scale-110 md:hover:scale-125'
            }`}
            title={section.charAt(0).toUpperCase() + section.slice(1)}
          >
            {activeSection === index && (
              <div className="absolute inset-0 rounded-full bg-purple-500 animate-ping"></div>
            )}
          </button>
        ))}
      </div>

      {/* Mobile Navigation Button */}
      <button
        onClick={toggleMobileMenu}
        className="fixed top-4 right-4 z-50 p-2 rounded-lg bg-white/10 border border-white/20 text-white backdrop-blur-lg md:hidden hover:bg-white/20 transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Navigation Menu */}
      <MobileNavMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        scrollToSection={scrollToSection}
        sections={sections}
      />

      {/* Enhanced Navigation with Thick Navy Blue Background */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-500 bg-navy-900 ${
        scrolled ? 'py-3 md:py-4 shadow-2xl shadow-black/40' : 'py-4 md:py-6'
      }`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            PORTFOLIO
          </h1>
          <div className="hidden md:flex gap-4 lg:gap-6">
            {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item, index) => (
              <button
                key={item}
                onClick={() => {
                  setActiveSection(index);
                  scrollToSection(sections[index]);
                  setIsPaused(true);
                  setTimeout(() => setIsPaused(false), 15000);
                }}
                className={`px-3 py-1 lg:px-3 lg:py-1 transition-all duration-300 relative font-medium rounded-lg text-sm ${
                  activeSection === index 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-semibold' 
                    : 'text-gray-300 hover:text-purple-300 hover:bg-white/5'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden snap-start pt-16 md:pt-0">
        <div className="relative z-10 text-center px-4 md:px-6 max-w-6xl w-full">
          {/* Enhanced 3D Name */}
          <div className="mb-6 md:mb-8 flex justify-center">
            <Modern3DName />
          </div>
          
          <div className="overflow-hidden mb-6 md:mb-8">
            <ModernTypingAnimation onComplete={handleTypingComplete} />
          </div>
          
          <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-6 md:mb-8 animate-fade-in-up max-w-2xl mx-auto leading-relaxed px-4" style={{ animationDelay: '0.4s' }}>
            Crafting immersive digital experiences through innovative design and cutting-edge technology. 
            Transforming ideas into elegant, scalable solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center animate-fade-in-up px-4" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={() => {
                setActiveSection(2);
                scrollToSection('projects');
                setIsPaused(true);
                setTimeout(() => setIsPaused(false), 15000);
              }}
              className="group px-4 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg md:rounded-xl font-medium transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 text-sm md:text-base w-full max-w-[170px] md:max-w-[200px]"
            >
              <span className="relative z-10 flex items-center gap-1.5 md:gap-2 justify-center transition-colors">
                Explore My Work 
                <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
              </span>
            </button>
            <button
              onClick={() => {
                setActiveSection(4);
                scrollToSection('contact');
                setIsPaused(true);
                setTimeout(() => setIsPaused(false), 15000);
              }}
              className="group px-4 py-2.5 md:px-6 md:py-3 border border-purple-400/50 text-purple-300 rounded-lg md:rounded-xl font-medium transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:bg-purple-500/10 hover:border-purple-300 hover:text-white backdrop-blur-lg text-sm md:text-base w-full max-w-[170px] md:max-w-[200px]"
            >
              <span className="relative z-10 flex items-center gap-1.5 md:gap-2 justify-center transition-colors">
                Let's Connect
                <Mail className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:scale-105 transition-transform flex-shrink-0" />
              </span>
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-purple-400/60" />
        </div>
      </section>

      {/* Enhanced About Section */}
      <section 
        id="about" 
        className="min-h-screen py-12 md:py-20 px-4 md:px-6 snap-start flex items-center"
        ref={el => sectionRefs.current['about'] = el}
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className={`flex items-center gap-3 md:gap-4 mb-8 md:mb-16 transition-all duration-1000 ${isVisible['about'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="p-3 md:p-4 rounded-xl md:rounded-2xl backdrop-blur-lg border border-white/20 bg-white/5">
              <User className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              About Me
            </h2>
          </div>
          
          <div className={`rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 border border-white/20 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl transition-all duration-1000 ${
            isVisible['about'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
              <div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-3 md:mb-4">Creative Developer & Innovator</h3>
                <p className="text-gray-300 leading-relaxed mb-3 md:mb-4 text-sm md:text-base">
                  Passionate Full Stack Developer with expertise in modern web technologies. 
                  I specialize in creating scalable, user-friendly solutions that combine 
                  beautiful design with robust functionality.
                </p>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  My journey in software development has equipped me with hands-on experience 
                  in both frontend and backend development, from crafting responsive React 
                  interfaces to building powerful APIs with modern frameworks.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { value: '6+', label: 'Months Experience', icon: '🚀' },
                  { value: '3', label: 'Projects Completed', icon: '⭐' },
                  { value: '10+', label: 'Technologies', icon: '🛠️' },
                  { value: '100%', label: 'Dedication', icon: '❤️' }
                ].map((stat, i) => (
                  <div 
                    key={i} 
                    className="text-center group p-3 md:p-4 rounded-lg md:rounded-xl transition-all duration-300 border border-white/20 bg-white/5 hover:scale-105 hover:border-purple-400/30 hover:bg-purple-500/10"
                  >
                    <div className="text-lg md:text-xl mb-1">{stat.icon}</div>
                    <div className="text-lg md:text-xl font-bold mb-1 transition-transform duration-300 text-white">
                      {stat.value}
                    </div>
                    <div className="text-gray-300 group-hover:text-white transition-colors text-xs md:text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Projects Section - Normal Display (No Carousel) */}
      <section 
        id="projects" 
        className="min-h-screen py-12 md:py-20 px-4 md:px-6 snap-start"
        ref={el => sectionRefs.current['projects'] = el}
      >
        <div className="max-w-6xl mx-auto">
          <div className={`flex items-center gap-3 md:gap-4 mb-8 md:mb-16 transition-all duration-1000 ${isVisible['projects'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="p-3 md:p-4 rounded-xl md:rounded-2xl backdrop-blur-lg border border-white/20 bg-white/5">
              <Code2 className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Featured Projects
            </h2>
          </div>
          
          {/* Normal Project Grid - No Carousel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group relative rounded-xl md:rounded-2xl p-4 md:p-6 transition-all duration-1000 border border-white/20 cursor-pointer bg-gradient-to-br ${project.gradient} backdrop-blur-xl hover:border-purple-400/30 ${
                  isVisible['projects'] 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-20'
                }`}
                style={{ 
                  transitionDelay: `${project.delay}ms`,
                }}
              >
                <div className="relative z-10">
                  <div className="text-2xl md:text-3xl mb-2 md:mb-3">{project.image}</div>
                  <div className="flex justify-between items-start mb-2 md:mb-3">
                    <h3 className="text-base md:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300">{project.title}</h3>
                    <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
                  </div>
                  <div className="flex flex-wrap gap-1 md:gap-1.5 mb-2 md:mb-3">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 md:px-2 md:py-1 rounded-full text-xs text-white/80 border border-white/20 bg-white/10 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-300 group-hover:text-white transition-colors text-xs leading-relaxed">{project.description}</p>
                </div>
                
                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section with 3D Cards */}
      <section 
        id="skills" 
        className="min-h-screen py-12 md:py-20 px-4 md:px-6 relative snap-start"
        ref={el => sectionRefs.current['skills'] = el}
      >
        <div className="max-w-6xl mx-auto relative z-10">
          <div className={`flex items-center gap-3 md:gap-4 mb-8 md:mb-16 transition-all duration-1000 ${isVisible['skills'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="p-3 md:p-4 rounded-xl md:rounded-2xl backdrop-blur-lg border border-white/20 bg-white/5">
              <Briefcase className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Skills & Expertise
            </h2>
          </div>

          {/* Enhanced Skills with 3D Card Style */}
          <div className={`transition-all duration-1000 ${
            isVisible['skills'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
              {skillCategories.map((category, index) => (
                <Modern3DCard 
                  key={category.title} 
                  title={category.title} 
                  skills={category.skills} 
                  index={index} 
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section 
        id="contact" 
        className="min-h-screen py-12 md:py-20 px-4 md:px-6 relative snap-start flex items-center"
        ref={el => sectionRefs.current['contact'] = el}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
          <div className={`flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8 transition-all duration-1000 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="p-3 md:p-4 rounded-xl md:rounded-2xl backdrop-blur-lg border border-white/20 bg-white/5">
              <Phone className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Let's Connect
            </h2>
          </div>
          
          <p className={`text-base md:text-lg text-gray-300 mb-6 md:mb-8 transition-all duration-1000 max-w-2xl mx-auto px-4 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            I'm always excited to discuss new projects, innovative ideas, and potential collaborations. 
            Let's create something amazing together!
          </p>
          
          {/* <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4 mb-8 md:mb-12 px-4">
            {[
              { 
                icon: Mail, 
                text: 'Email Me', 
                href: 'mailto:mounikavengala48@gmail.com', 
                delay: '400ms', 
                color: 'from-purple-500 to-pink-500' 
              },
              { 
                icon: Github, 
                text: 'GitHub', 
                href: 'https://github.com/krishnamounikavengala', 
                delay: '600ms', 
                color: 'from-gray-600 to-gray-800' 
              },
              { 
                icon: Linkedin, 
                text: 'LinkedIn', 
                href: 'https://www.linkedin.com/in/krishna-mounika-vengala-0b82632b3', 
                delay: '800ms', 
                color: 'from-purple-600 to-purple-800' 
              }
            ].map((link, i) => (
              <a
                key={i}
                href={link.href}
                target={i > 0 ? "_blank" : undefined}
                rel={i > 0 ? "noopener noreferrer" : undefined}
                className={`group flex items-center justify-center gap-1.5 md:gap-2 px-4 py-2.5 md:px-5 md:py-2.5 rounded-lg md:rounded-xl transition-all duration-1000 transform hover:scale-105 border border-white/20 bg-gradient-to-r ${link.color} text-white shadow-lg hover:shadow-xl ${
                  isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                } w-full max-w-[130px] md:max-w-[180px] mx-auto`}
                style={{ 
                  transitionDelay: link.delay,
                }}
              >
                <link.icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-white transition-transform group-hover:scale-105 flex-shrink-0" />
                <span className="font-medium text-xs md:text-sm whitespace-nowrap">{link.text}</span>
              </a>
            ))}
          </div> */}


          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-2 mb-8 md:mb-12 px-4">
  {[
    { 
      icon: Mail, 
      text: 'Email Me', 
      href: 'mailto:mounikavengala48@gmail.com', 
      delay: '400ms', 
      color: 'from-purple-500 to-pink-500' 
    },
    { 
      icon: Github, 
      text: 'GitHub', 
      href: 'https://github.com/krishnamounikavengala', 
      delay: '600ms', 
      color: 'from-gray-600 to-gray-800' 
    },
    { 
      icon: Linkedin, 
      text: 'LinkedIn', 
      href: 'https://www.linkedin.com/in/krishna-mounika-vengala-0b82632b3', 
      delay: '800ms', 
      color: 'from-purple-600 to-purple-800' 
    }
  ].map((link, i) => (
    <a
      key={i}
      href={link.href}
      target={i > 0 ? "_blank" : undefined}
      rel={i > 0 ? "noopener noreferrer" : undefined}
      className={`group flex items-center justify-center gap-1.5 md:gap-2 px-3 py-2 md:px-4 md:py-2 rounded-lg transition-all duration-1000 transform hover:scale-105 border border-white/20 bg-gradient-to-r ${link.color} text-white shadow-lg hover:shadow-xl ${
        isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } w-[140px] md:w-[150px]`}
      style={{ 
        transitionDelay: link.delay,
      }}
    >
      <link.icon className="w-4 h-4 text-white transition-transform group-hover:scale-105 flex-shrink-0" />
      <span className="font-medium text-sm whitespace-nowrap">{link.text}</span>
    </a>
  ))}
</div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-4 md:py-6 px-4 md:px-6 text-center text-gray-400 relative z-10 border-t border-white/10 backdrop-blur-lg bg-navy-900/80">
        <p className="hover:text-purple-300 transition-colors text-xs md:text-sm">
          © 2024 Krishna Mounika. Crafted with ❤️ using React & Tailwind CSS
        </p>
      </footer>

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(1deg);
          }
          100% {
            transform: translateY(0px) rotate(0deg);
          }
        }
        @keyframes float-slow {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        @keyframes float-fast {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 3s ease-in-out infinite;
        }
        html {
          scroll-behavior: smooth;
        }
        
        /* Mobile-specific adjustments */
        @media (max-width: 768px) {
          .snap-start {
            scroll-snap-align: start;
          }
        }
      `}</style>
    </div>
  );
}