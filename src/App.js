import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Briefcase, GraduationCap, Award, ChevronDown, Menu, X } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "jobque.ai",
      period: "Aug 2024 – May 2025",
      tags: ["React.js", "Flask", "AWS", "Firebase", "Selenium"],
      description: "Full-stack job search automation platform with 500+ users and 100+ paid subscribers",
      highlights: [
        "React frontend on Firebase, Flask backend on AWS",
        "Google OAuth & Stripe payment integration",
        "Selenium-based web scraping with automated alerts",
        "22% improvement in user retention"
      ],
      link: "https://jobque.ai"
    },
    {
      title: "MyReceipes",
      period: "Sep – Dec 2023",
      tags: ["SwiftUI", "Firebase", "RapidAPI", "MapKit"],
      description: "iOS recipe discovery app with 100+ daily active users",
      highlights: [
        "Search and manage 1,000+ recipes",
        "Cross-device sync with Firebase",
        "Location-based grocery store finder"
      ]
    },
    {
      title: "SMS Spam Classifier",
      period: "Jan – Feb 2025",
      tags: ["Python", "Streamlit", "NLP", "Scikit-learn"],
      description: "ML-powered spam detection with real-time classification",
      highlights: [
        "TF-IDF vectorization & text preprocessing",
        "Multiple model comparison (Naive Bayes, Logistic Regression)",
        "Interactive Streamlit web interface"
      ]
    },
    {
      title: "Effort Logger V2",
      period: "Sep – Nov 2023",
      tags: ["JavaFX", "MVC", "FXML"],
      description: "Desktop effort tracking application with modular architecture",
      highlights: [
        "MVC design pattern implementation",
        "Real-time log display and editing",
        "Console and GUI interfaces"
      ]
    }
  ];

  const experiences = [
    {
      title: "Full Stack Developer Intern",
      company: "Qualaces Inc.",
      period: "Aug 2024 – May 2025",
      location: "Remote",
      achievements: [
        "Built and deployed jobque.ai using React.js, Flask, Firebase, and AWS",
        "Integrated Google OAuth and Stripe for 500+ user sign-ups and 100+ paid subscribers",
        "Developed Selenium-based scraping with automated email alerts",
        "Improved user retention by 22% with responsive UI and paginated results",
        "Created RESTful APIs with 99.9% uptime"
      ]
    },
    {
      title: "Undergraduate Teaching Assistant",
      company: "Arizona State University",
      period: "Jan 2024 – May 2024",
      location: "Arizona, AZ",
      achievements: [
        "Supported CSE 360 and CSE 365, grading for 750+ students",
        "Conducted office hours and recitation sessions",
        "Developed study materials that boosted quiz scores by 10%",
        "Collaborated with faculty to improve course content"
      ]
    }
  ];

  const skills = {
    "Languages": ["Java", "Python", "C", "C++", "R", "Swift"],
    "Frontend": ["React.js", "SwiftUI", "HTML/CSS", "JavaFX"],
    "Backend": ["Flask", "RESTful APIs", "Node.js"],
    "Libraries": ["Pandas", "NumPy", "Scikit-learn", "Streamlit"],
    "Databases": ["Firebase", "MySQL", "PostgreSQL", "NoSQL"],
    "Cloud & Tools": ["AWS", "Firebase", "Git", "Docker", "Selenium"],
    "Other": ["Agile", "MVC", "Power BI", "Stripe API", "Google OAuth"]
  };

  const certifications = [
    "Microsoft 365 Fundamentals",
    "AWS Certified Developer",
    "Power BI Data Analyst",
    "Oracle Certified Professional"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              SRL
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors ${
                    activeSection === item 
                      ? 'text-cyan-400' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 capitalize hover:bg-slate-800 rounded"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 p-1">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <span className="text-5xl font-bold">SR</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-fade-in">
            Sri Ram Reddy Lankireddy
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-6 animate-fade-in">
            Full Stack Developer & Machine Learning Enthusiast
          </p>
          
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto animate-fade-in">
            Computer Science graduate building scalable full-stack applications and deploying real-world ML solutions
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
            <a href="mailto:sriram.lankireddy@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors">
              <Mail size={20} />
              Get in Touch
            </a>
            <a href="https://github.com/sriram9573" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
              <Github size={20} />
              GitHub
            </a>
          </div>

          <button 
            onClick={() => scrollToSection('about')}
            className="animate-bounce text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="text-cyan-400" size={32} />
                <h3 className="text-2xl font-semibold">Education</h3>
              </div>
              <p className="text-xl font-semibold text-cyan-400 mb-2">Arizona State University</p>
              <p className="text-gray-300 mb-2">Bachelor of Science, Computer Science</p>
              <p className="text-gray-400">Aug 2021 – May 2025</p>
              <p className="text-cyan-400 font-semibold mt-2">GPA: 3.85/4.0</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-cyan-400" size={32} />
                <h3 className="text-2xl font-semibold">Contact Info</h3>
              </div>
              <div className="space-y-3">
                <p className="flex items-center gap-2 text-gray-300">
                  <MapPin size={18} className="text-cyan-400" />
                  New Jersey, NJ
                </p>
                <p className="flex items-center gap-2 text-gray-300">
                  <Phone size={18} className="text-cyan-400" />
                  +1 (480) 791-8374
                </p>
                <p className="flex items-center gap-2 text-gray-300">
                  <Mail size={18} className="text-cyan-400" />
                  sriram.lankireddy@gmail.com
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <Award className="text-cyan-400" size={32} />
              <h3 className="text-2xl font-semibold">Certifications</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-gray-300">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Experience
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all hover:transform hover:scale-[1.02]">
                <div className="flex flex-wrap justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-cyan-400 mb-1">{exp.title}</h3>
                    <p className="text-xl text-gray-300">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400">{exp.period}</p>
                    <p className="text-gray-500">{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-3 text-gray-300">
                      <span className="text-cyan-400 mt-1">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Projects
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all hover:transform hover:scale-[1.02]">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-cyan-400">{project.title}</h3>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
                <p className="text-gray-400 text-sm mb-4">{project.period}</p>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <ul className="space-y-2 mb-4">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-400">
                      <span className="text-cyan-400">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-800 text-cyan-400 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div key={idx} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-colors">
                <h3 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                  <Code size={20} />
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-800 text-gray-300 rounded text-sm hover:bg-slate-700 transition-colors">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="mailto:sriram.lankireddy@gmail.com" className="flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-all hover:transform hover:scale-105">
              <Mail size={20} />
              Email Me
            </a>
            <a href="https://www.linkedin.com/in/sriram-lankireddy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all hover:transform hover:scale-105">
              <Linkedin size={20} />
              LinkedIn
            </a>
            <a href="https://github.com/sriram9573" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all hover:transform hover:scale-105">
              <Github size={20} />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Sri Ram Reddy Lankireddy. Built with React & Tailwind CSS.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}