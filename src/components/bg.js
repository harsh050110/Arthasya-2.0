import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';


import { Link,useNavigate }  from 'react-router-dom';

import Footer from '../components/Footer';
import { Menu, X, Phone, Mail, MapPin, Globe, CheckCircle, Users, Target, Zap,ArrowLeft,User,Briefcase,Upload, Shield, Eye, Calendar, MessageSquare, Lightbulb, TrendingUp, Settings, UserCheck, Megaphone, Award, Star, ArrowRight, Play ,Headphones,Palette, Sparkles,Clock,Send } from 'lucide-react';
import FreelancerRegistration from '../components/FreelancerRegistration';
const ArthasyaWebsite = () => {
  const navigate = useNavigate(); // Initialize useNavigate

  // Function to handle Freelancer Registration Button click
  const handleFreelancerRegistrationClick = () => {
    navigate('/freelancer'); // Navigate to the '/freelancer' route (React Router will load the FreelancerRegistration component)
  };
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [currentSection, setCurrentSection] = useState('home'); // Changed from 'freelancer' to 'home'
  
  const [freelancerData, setFreelancerData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    cityState: '',
    pincode: '',
    profession: '',
    experience: '',
    skills: '',
    portfolio: '',
    expectedSalary: '',
    availability: '',
    workPreference: '',
    bio: '',
    linkedIn: '',
    resume: null
  });

  const handleFreelancerChange = (e) => {
    const { name, value, type, files } = e.target;
    setFreelancerData(prev => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  // Function to handle navigation - checks if it's a regular section or external link
  const handleNavigation = (item) => {
    if (item.path) {
      // If it has a path, it's a link to another page/component
      if (item.path === '/freelancer') {
        // Set the current section to show FreelancerRegistration
        setCurrentSection('freelancer');
        setActiveSection('freelancer');
      } else {
        // For other external links, you can handle them here
        window.location.href = item.path;
      }
    } else {
      // Otherwise, it's a section scroll
      setCurrentSection('home');
      scrollToSection(item.id);
    }
    setIsMenuOpen(false);
  };

  // Function to go back to main website
  const goBackToMain = () => {
    setCurrentSection('home');
    setActiveSection('home');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Combined navigation items - regular sections and external links
  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Our Services'},
    { id: 'why-choose', label: 'Why Choose Us' },
    { id: 'contact', label: 'Contact' }
  ];

  // Your existing code for useEffect, handleSubmit, etc. remains the same...

  useEffect(() => {
    // Load EmailJS script
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
    script.async = true;
    script.onload = () => {
      window.emailjs.init("66KTyD_ydn9RuQGiC");//public key
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  // Missing data arrays
  const stats = [
    { number: "50+", label: "Projects Completed", icon: <Award className="w-6 h-6" /> },
    { number: "15+", label: "Happy Clients", icon: <Star className="w-6 h-6" /> },
    { number: "5+", label: "Years Experience", icon: <Users className="w-6 h-6" /> },
    { number: "24/7", label: "Support Available", icon: <Shield className="w-6 h-6" /> }
  ];

  const whyChooseUs = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Holistic 360° Services",
      description: "Complete integrated solutions under one roof",
      color: "bg-gradient-to-br from-blue-100 to-blue-600",
      bgColor: "from-teal-50 to-teal-100"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Experienced Team Across Industries",
      description: "Skilled professionals with diverse industry expertise",
      color: "bg-gradient-to-br from-blue-100 to-blue-600",
      bgColor: "from-green-50 to-cyan-100"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Urban & Rural Market Reach",
      description: "Comprehensive coverage from cities to grassroots",
      color: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      bgColor: "from-emerald-50 to-emerald-100"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Customizable & Scalable Solutions",
      description: "Flexible services tailored to your specific needs",
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Transparent Execution with Real-Time Monitoring",
      description: "Clear processes with continuous progress tracking",
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100"
    }
  ];

  const services = [
    {
      title: "Information, Education, Communication Activities",
      icon: <Lightbulb className="w-8 h-8" />,
      description: "Comprehensive IEC campaigns and educational outreach programs",
      items: [
        "Awareness Campaigns & Outreach Programs",
        "Educational Workshops & Seminars",
        "Information Dissemination through Pamphlets, Flyers",
        "Digital Campaigns & E-learning Modules",
        "Community Engagement Initiatives",
        "Surveys & Feedback Collection",
        "Advocacy & Policy Communication"
      ],
      color: "from-teal-400 to-teal-600"
    },
    {
      title: "Public Relations (PR) Services",
      icon: <Megaphone className="w-8 h-8" />,
      description: "Strategic PR solutions for brand reputation and media management",
      items: [
        "Media Outreach & Press Release Writing",
        "Media Liaison & Relationship Building",
        "Crisis Communication Management",
        "Event Management for Press Conferences",
        "Reputation Monitoring & Management",
        "Social Media PR Strategies",
        "CSR & Community Engagement Activities"
      ],
      color: "from-cyan-400 to-cyan-600"
    },
    {
      title: "Events & On-ground Activation",
      icon: <Calendar className="w-8 h-8" />,
      description: "End-to-end event management and promotional activities",
      items: [
        "Event Planning & Coordination",
        "Venue Selection & Setup",
        "Promoters & Staff Deployment",
        "Promotional Giveaways & Engagement Activities",
        "Exhibitions & Trade Shows",
        "Promotional Campaigns & Roadshows",
        "On-ground Monitoring & Feedback"
      ],
      color: "from-emerald-400 to-emerald-600"
    },
    {
      title: "Business Development",
      icon: <TrendingUp className="w-8 h-8" />,
      description: "Strategic growth solutions and market expansion services",
      items: [
        "Market Research & Analysis",
        "Lead Generation & Prospecting",
        "Client Relationship Management",
        "Proposal & Presentation Preparation",
        "Strategic Partnerships & Alliances",
        "New Market Entry Strategies",
        "Sales & Revenue Growth Planning"
      ],
      color: "from-blue-400 to-blue-600"
    },
    {
      title: "Design & Tech Integration",
      icon: <Settings className="w-8 h-8" />,
      description: "Creative design and cutting-edge technology solutions",
      items: [
        "Graphic & Digital Design",
        "Software & App Development",
        "Website & Digital Platform Integration",
        "Automation & Workflow Solutions",
        "Technology Consulting & Support",
        "Multimedia Content Production",
        "User Experience (UX) & User Interface (UI) Design"
      ],
      color: "from-purple-400 to-purple-600"
    },
    {
      title: "Manpower Services",
      icon: <UserCheck className="w-8 h-8" />,
      description: "Comprehensive workforce solutions and HR support",
      items: [
        "Recruitment & Staffing",
        "Temporary & Permanent Staffing Solutions",
        "Skill Gap Analysis",
        "Training & Development of Staff",
        "Payroll & HR Support",
        "Workforce Management & Deployment",
        "Contract & Vendor Management"
      ],
      color: "from-indigo-400 to-indigo-600"
    },
    {
      title: "Communication & Branding",
      icon: <MessageSquare className="w-8 h-8" />,
      description: "Complete brand identity and communication strategies",
      items: [
        "Brand Strategy Development",
        "Logo & Visual Identity Design",
        "Messaging & Tone of Voice Development",
        "Digital & Social Media Communication",
        "Content Creation & Management",
        "Brand Positioning & Rebranding",
        "Marketing Collateral Creation (brochures, flyers, banners)"
      ],
      color: "from-pink-400 to-pink-600"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (submissionStatus) {
      setSubmissionStatus(null);
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    // Basic validation for freelancer form
    if (currentSection === 'freelancer') {
      const requiredFields = ['fullName', 'email', 'mobile', 'dateOfBirth', 'gender', 'address', 'cityState', 'pincode', 'profession', 'experience', 'skills'];
      const missingFields = requiredFields.filter(field => !freelancerData[field]);
      
      if (missingFields.length > 0) {
        alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
        return;
      }
    const templateParams = {
    // Personal Information
    fullName: freelancerData.fullName || 'Not provided',
    email: freelancerData.email || 'Not provided',
    mobile: freelancerData.mobile || 'Not provided',
    dateOfBirth: freelancerData.dateOfBirth || 'Not provided',
    gender: freelancerData.gender || 'Not specified',
    address: freelancerData.address || 'Not provided',
    cityState: freelancerData.cityState || 'Not provided',
    pincode: freelancerData.pincode || 'Not provided',
    
    // Professional Information
    profession: freelancerData.profession || 'Not specified',
    experience: freelancerData.experience || 'Not specified',
    skills: freelancerData.skills || 'Not provided',
    portfolio: freelancerData.portfolio || 'Not provided',
    linkedIn: freelancerData.linkedIn || 'Not provided',
    expectedSalary: freelancerData.expectedSalary ? `₹${freelancerData.expectedSalary}/hour` : 'Not specified',
    availability: freelancerData.availability || 'Not specified',
    workPreference: freelancerData.workPreference || 'Not specified',
    bio: freelancerData.bio || 'No bio provided',
    
    // Resume Information
    resumeInfo: freelancerData.resume ? 
      `Resume attached: ${freelancerData.resume.name} (${(freelancerData.resume.size / 1024 / 1024).toFixed(2)} MB)` : 
      'No resume uploaded',
    
    // Meta Information
    submissionDate: new Date().toLocaleString(),
    reply_to: freelancerData.email
  };
      
      setSubmissionStatus('success');
      
     setTimeout(() => {
      setSubmissionStatus('');
      setFreelancerData({
        fullName: '',
        email: '',
        mobile: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        cityState: '',
        pincode: '',
        profession: '',
        experience: '',
        skills: '',
        portfolio: '',
        expectedSalary: '',
        availability: '',
        workPreference: '',
        bio: '',
        linkedIn: '',
        resume: null
      });
    }, 3000);
      return;
    }
    
    // Contact form validation
    setSubmissionStatus(null);
    
    if (!formData.name.trim()) {
      alert('Please enter your name.');
      return;
    }
    
    if (!formData.email.trim()) {
      alert('Please enter your email address.');
      return;
    }
    
    if (!validateEmail(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    if (!formData.message.trim()) {
      alert('Please enter your message.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      if (!window.emailjs) {
        throw new Error('EmailJS not loaded');
      }

       const templateParams = {
    name: formData.name || 'Not provided',
    email: formData.email || 'Not provided', 
    phone: formData.phone || 'Not provided',
    company: formData.company || 'Not provided',
    message: formData.message || 'No message provided',
    submission_date: new Date().toLocaleString(),
    to_name: 'Admin', // Your name or company name
    reply_to: formData.email
  };

      await window.emailjs.send(
        'service_rjutfkm',
        'template_edktsyq',
       
        templateParams
      );
      
     setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: ''
    });
      
      setSubmissionStatus('success');
      
    } catch (error) {
      console.error('Email sending error:', error);
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (currentSection === 'home') {
      const handleScroll = () => {
        const sections = ['home', 'about', 'services', 'why-choose', 'contact'];
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
          const element = document.getElementById(section);
          if (element) {
            const { offsetTop, offsetHeight } = element;
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
              setActiveSection(section);
            }
          }
        });
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [currentSection]);

  // Render FreelancerRegistration component if currentSection is 'freelancer'
  if (currentSection === 'freelancer') {
    return (
      <div className="min-h-screen bg-white">
        {/* Header for Freelancer Page */}
         <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-lg">
  <nav className="container mx-auto px-4 py-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300 overflow-hidden">
            <img 
              src="/arthasya-new.jpg" 
              alt="Arthasya Communications Logo" 
              className="w-12 h-12 object-contain"
              onError={(e) => {
                e.target.src = "/logo.png"; // fallback if main logo fails
              }}
            />
            <span className="text-white font-bold text-2xl" style={{ display: 'none' }}>
              <img 
                src="/arthasya-new.jpg" 
                alt="Arthasya Logo"
                className="w-32 h-auto"
              />
            </span>
          </div>
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-br from-blue-200 to-blue-500 rounded-full animate-pulse"></div>
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-blue-500 bg-clip-text text-transparent">
            <img 
              src="/arthasya-new.jpg" 
              alt="Arthasya Logo"
              className="w-32 h-auto"
            />
          </h1>
          <img src="/arthasya-new.jpg" alt="Arthasya Logo" />
          <p className="text-xs text-blue-600 font-bold italic">
            Connect • Collaborate • Convert
          </p>
        </div>
      </div>

              {/* Back to Main Button */}
              <button
                onClick={goBackToMain}
                className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-2 rounded-xl hover:from-teal-600 hover:to-cyan-700 transition-all duration-300 shadow-lg"
              >
                <ArrowLeft size={20} />
                <span>Back to Main</span>
              </button>
            </div>
          </nav>
        </header> 
      <div className="pt-24">
          <FreelancerRegistration />
        </div>
      </div> 

    );
  }

  // Main Website Content
  return (
    <div className="min-h-screen bg-white">
      {/* Your existing header code */}
      <header className="fixed top-0 left-0 right-0 bg-blue/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-lg">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300 overflow-hidden" style={{backgroundColor:'white'}}>
                  <img 
                    src="/arthasya-new.jpg" 
                    alt="Arthasya Communications Logo" 
                    className="w-12 h-12 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span className="text-white font-bold text-2xl">
<img
    src="/arthasya-new.jpg"
    alt="Arthasya Logo"
    className="w-32 h-auto object-contain"
    onError={(e) => {
      e.target.src = "/logo.png"; // fallback image if this one fails
    }}
  />
</span>

                </div>
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-br from-blue-100 to-blue-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <p className="text-xs text-blue-600 font-bold italic">Connect • Collaborate • Convert</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
            <Link
  to="/"
  className={`text-sm font-semibold px-4 py-2 rounded-xl ${
    activeSection === "home"
      ? "text-teal-600 bg-gradient-to-r from-white-50 to-blue-50 shadow-md"
      : "text-gray-700 hover:text-teal-600"
  }`}
>
  Home
</Link>

<Link
  to="/about"
  className="text-sm font-semibold px-4 py-2 rounded-xl text-gray-700 hover:text-teal-600"
>
  About Us
</Link>

<Link
  to="/services"
  className="text-sm font-semibold px-4 py-2 rounded-xl text-gray-700 hover:text-teal-600"
>
  Our Services
</Link>

<Link
  to="/why-choose-us"
  className="text-sm font-semibold px-4 py-2 rounded-xl text-gray-700 hover:text-teal-600"
>
  Why Choose Us
</Link>



            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-white-50 transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} className="text-teal-600" /> : <Menu size={24} className="text-teal-600" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 py-4 shadow-xl">
              {navigationItems.map(item => (
                <button
                  key={item.id || item.path}
                  onClick={() => handleNavigation(item)}
                  className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-white-50 hover:text-teal-600 transition-all duration-300 font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </nav>
      </header>
{/* Hero Section */}
<section
  id="home"
  className="pt-24 pb-20 bg-gradient-to-b from-white via-blue-100 to-blue-200 relative overflow-hidden"
>
  {/* Soft background gradient (no blur, no white overlay issue) */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 via-transparent to-blue-200/30 pointer-events-none"></div>

  {/* Removed blur-xl elements — replaced with light decorative circles */}
  <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200/20 rounded-full animate-pulse"></div>
  <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-300/20 rounded-full animate-pulse delay-1000"></div>

  <div className="container mx-auto px-4 relative z-10">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
      <div className="text-center lg:text-left">
        <div className="mb-8">
          <div className="inline-block bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg">
            🚀 Your Trusted Communication Partner
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="block text-3xl md:text-4xl lg:text-5xl font-bold bg-blue-500 bg-clip-text text-transparent mb-3">
              Arthasya Communications
            </span>
            <span className="block text-xl md:text-2xl lg:text-3xl text-blue-600 font-semibold">
              Private Limited
            </span>
          </h1>
          <div className="w-40 h-2 bg-gradient-to-r from-blue-500 via-blue-200 to-white mx-auto lg:mx-0 mb-8 rounded-full"></div>
        </div>

        <p className="text-2xl md:text-3xl text-gray-800 mb-8 leading-relaxed font-bold">
          <span className="bg-gradient-to-r text-blue-600 bg-clip-text">
            Connect • Collaborate • Convert
          </span>
        </p>
        <p className="text-lg text-gray-700 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
          We are a 360° integrated communications and solutions agency dedicated to helping businesses grow and stand out in today’s competitive market. From building strong brands and managing impactful events to offering reliable manpower and telecalling support, we provide complete end-to-end services under one roof.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
          <button
            onClick={() => scrollToSection('services')}
            className="group bg-gradient-to-r from-blue-400 to-blue-600 text-white px-10 py-5 rounded-2xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex items-center justify-center space-x-2"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="group border border-blue-500 text-blue-600 px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-300 transform hover:-translate-y-2 flex items-center justify-center space-x-2"
          >
            <span>Get In Touch</span>
            <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>

          <button
            className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-5 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:-translate-y-2"
            onClick={handleFreelancerRegistrationClick}
          >
            Freelancer Registration
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="relative bg-blue-500 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-500">
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-400/20 rounded-full animate-bounce"></div>
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-200/20 rounded-full animate-bounce delay-1000"></div>

          <div className="bg-white rounded-2xl p-8 mb-6 shadow-xl">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-blue-500 rounded-3xl flex items-center justify-center shadow-xl overflow-hidden">
            <img src="/arthasya-new.jpg" alt="Arthasya Logo" className="w-32 h-auto object-cover"
             onError={(e) => {
      e.target.src = "/logo.png"; // fallback image if this one fails
    }}
  />

              </div>
            </div>
            <h3 className="text-2xl font-bold text-center text-blue-600 mb-6">
              Your Success Partner
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="flex items-center justify-center mb-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white mr-2">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* About Section */}
      <section id="about" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-teal-50/30"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl text-blue-600 font-bold  mb-6">About Us</h2>
              <div className="w-40 h-2 bg-blue-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Empowering brands through innovative communication strategies
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="bg-blue-500 rounded-3xl p-2 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <div className="bg-white rounded-3xl p-8">
                    <div className="aspect-video bg-transparent-500 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-white-500/10"></div>
                      <div className="text-center relative z-10">
                        <div className="w-24 h-24 bg-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                          <Users className="w-12 h-12 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Team Excellence</h3>
                        <p className="text-sm text-gray-600">Strategic insights & creative solutions</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-xs text-gray-600 font-medium">Strategy</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                          <Lightbulb className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-xs text-gray-600 font-medium">Innovation</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                          <Zap className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-xs text-gray-600 font-medium">Execution</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="mb-8">
                  <div className="inline-block bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    Company Introduction
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Transforming Communication Landscapes</h3>
                  <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                    Arthasya Communications Pvt. Ltd. is a 360° integrated communications and solutions agency offering end-to-end expertise across branding, events, manpower, business development, technology integration, public relations, and IEC campaigns.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                    Guided by innovation and a people-first approach, we empower brands, institutions, and organizations to grow through strategic insights, creative design, digital solutions, and grassroots engagement.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-white-10 rounded-3xl p-8 border-l-4 border-blue-500 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center mr-3">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900">Our Mission</h4>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    With a passionate team of creative thinkers, strategists, tech experts, and project managers, we help you connect with your audience, collaborate with purpose, and convert ideas into impactful results. From urban markets to grassroots outreach, our solutions are scalable, strategic, and sustainable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    <section id="services" className="py-20 bg-gradient-to-r from-blue-50 to-white-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(20,184,166,0.1),transparent)]"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-blue-400/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-blue-400/20 to-white-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-400/10 to-white-400/10 rounded-full blur-2xl animate-pulse delay-500"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300 hover:shadow-xl">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 bg-blue-500 bg-clip-text text-transparent">
              Our Services
            </h2>
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300 hover:shadow-xl">
              <Headphones className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-300 to-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Main Service Categories */}
        <div className="space-y-16">

          {/* Information, Education, Communication Activities */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl">
            <div className="bg-gradient-to-r from-blue-300 to-blue-500 p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 animate-pulse delay-500"></div>
              <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Sparkles className="w-8 h-8 text-white animate-spin" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-center relative z-10 animate-fade-in">
                Information, Education, Communication Activities
              </h3>
            </div>
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  "Awareness Campaigns & Outreach Programs",
                  "Educational Workshops & Seminars", 
                  "Information Dissemination through Pamphlets, Flyers",
                  "Digital Campaigns & E-learning Modules",
                  "Community Engagement Initiatives",
                  "Surveys & Feedback Collection",
                  "Advocacy & Policy Communication"
                ].map((item, index) => (
                  <div key={index} className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-200 to-blue`-500 rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors font-medium group-hover:font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Public Relations Services */}
            <div 
              className="bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl cursor-pointer"
              onMouseEnter={() => setHoveredCard('pr')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-8 relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <h3 className="text-2xl font-bold text-gray-900 mr-4">Public Relations (PR) Services</h3>
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full flex items-center justify-center shadow-lg transform hover:rotate-12 transition-all duration-300">
                      <Megaphone className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Image placeholder in right corner */}
                <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                  <div className={`w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-400 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${hoveredCard === 'pr' ? 'scale-110 rotate-6' : ''}`}>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-200 to-blue-500 rounded-xl flex items-center justify-center">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pr-32">
                  {[
                    "Media Outreach & Press Release Writing",
                    "Media Liaison & Relationship Building",
                    "Crisis Communication Management",
                    "Event Management for Press Conferences",
                    "Reputation Monitoring & Management",
                    "Social Media PR Strategies",
                    "CSR & Community Engagement Activities"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300">
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors group-hover:font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Events & On-ground Activation */}
            <div 
              className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-3xl shadow-xl overflow-hidden text-white transform hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl cursor-pointer"
              onMouseEnter={() => setHoveredCard('events')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-8 relative">
                <div className="flex items-center mb-6">
                  <Calendar className="w-8 h-8 mr-4" />
                  <h3 className="text-2xl font-bold">Events & On-ground Activation</h3>
                </div>
                
                {/* Image placeholder in right corner */}
                <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                  <div className={`w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-lg transition-all duration-500 ${hoveredCard === 'events' ? 'scale-110 rotate-6' : ''}`}>
                    <div className="w-16 h-16 bg-white/30 rounded-xl flex items-center justify-center backdrop-blur-sm">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pr-32">
                  {[
                    "Event Planning & Coordination",
                    "Venue Selection & Setup",
                    "Promoters & Staff Deployment",
                    "Promotional Giveaways & Engagement Activities",
                    "Exhibitions & Trade Shows",
                    "Promotional Campaigns & Roadshows",
                    "On-ground Monitoring & Feedback"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300">
                      <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                      <span className="group-hover:text-gray-100 transition-colors group-hover:font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Two Sections */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Design & Tech Integration */}
            <div 
              className="bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl cursor-pointer"
              onMouseEnter={() => setHoveredCard('design')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-8 relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <h3 className="text-2xl font-bold text-gray-900 mr-4">Design & Tech Integration</h3>
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full flex items-center justify-center shadow-lg transform hover:rotate-12 transition-all duration-300">
                      <Palette className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Image placeholder in right corner */}
                <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                  <div className={`w-24 h-24 bg-gradient-to-br from-blue-200 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${hoveredCard === 'design' ? 'scale-110 rotate-6' : ''}`}>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-200 to-blue-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pr-32">
                  {[
                    "Graphic & Digital Design",
                    "Software & App Development",
                    "Website & Digital Platform Integration",
                    "Automation & Workflow Solutions",
                    "Technology Consulting & Support",
                    "Multimedia Content Production",
                    "User Experience (UX) & User Interface (UI) Design"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300">
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors group-hover:font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Business Development */}
            <div 
              className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-3xl shadow-xl overflow-hidden text-white transform hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl cursor-pointer"
              onMouseEnter={() => setHoveredCard('business')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-8 relative">
                <div className="flex items-center mb-6">
                  <TrendingUp className="w-8 h-8 mr-4" />
                  <h3 className="text-2xl font-bold">Business Development</h3>
                </div>
                
                {/* Image placeholder in right corner */}
                <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                  <div className={`w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-lg transition-all duration-500 ${hoveredCard === 'business' ? 'scale-110 rotate-6' : ''}`}>
                    <div className="w-16 h-16 bg-white/30 rounded-xl flex items-center justify-center backdrop-blur-sm">
                      <Eye className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pr-32">
                  {[
                    "Market Research & Analysis",
                    "Lead Generation & Prospecting",
                    "Client Relationship Management",
                    "Proposal & Presentation Preparation",
                    "Strategic Partnerships & Alliances",
                    "New Market Entry Strategies",
                    "Sales & Revenue Growth Planning"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300">
                      <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                      <span className="group-hover:text-gray-100 transition-colors group-hover:font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-2xl p-8 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-lg mb-6 opacity-90">Let's discuss how our comprehensive services can help you achieve your goals</p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                View More! <ArrowRight className="inline w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
      {/* Why Choose Us Section */}
        <section id="why-choose" className="py-20 bg-gradient-to-br from-gray-50 to-teal-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(20,184,166,0.1),transparent)] bg-[radial-gradient(circle_at_80%_80%,rgba(6,182,212,0.1),transparent)]"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-blue-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-blue-400/20 to-blue-300/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-200 to-blue-500 rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-all duration-300">
                  <span className="text-white font-bold text-2xl">?</span>
                </div>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Why Choose <span className="bg-gradient-to-r from-blue-200 to-blue-600 bg-clip-text text-transparent">Arthasya</span>?
              </h2>
              <div className="w-40 h-2 bg-gradient-to-r from-blue-200 via-sky-500 to-blue-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Your trusted partner in every stage of engagement
              </p>
            </div>

            {/* Why Choose Us Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {whyChooseUs.map((item, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-3xl p-8 shadow-xl transform hover:scale-105 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden group`}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                      {item.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-sm font-semibold">Learn More</span>
                      <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Our Promise Section */}
            <div className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-3xl p-8 md:p-12 text-white shadow-2xl transform hover:scale-[1.02] transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 animate-pulse delay-1000"></div>
              
              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">Our Promise</h3>
                  <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
                </div>
                
                <p className="text-lg md:text-xl leading-relaxed text-center max-w-4xl mx-auto">
                  Whether you're a brand looking to create deeper market connection, an institution working on grassroots development, 
                  or an enterprise scaling through technology - <span className="font-bold">Arthasya Communications</span> is your trusted partner in every stage of engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
{/* Shuffle Card Section */}
<section
  id="shuffle-cards"
  className="py-20 bg-gradient-to-r from-blue-50 to-teal-50 overflow-hidden relative"
>
  <h2 className="text-center text-3xl font-bold text-gray-800 mb-10 relative z-10">
    Our <span className="bg-gradient-to-r from-blue-200 to-blue-600 bg-clip-text text-transparent">Happy Clients</span>
  </h2>

  <div className="relative overflow-hidden w-full">
    {/* Inner track */}
    <div className="flex space-x-6 animate-scroll-x will-change-transform">
      {[
        { img: '/assets/cards/card1.jpg', title: 'Sadda Adda Cafe' },
        { img: '/assets/cards/card2.jpg', title: 'Vridhi Organics' },
        { img: '/assets/cards/card3.jpg', title: 'तत्वveda' },
        { img: '/assets/cards/card4.jpg', title: 'Zippey Pvt Ltd' },
        { img: '/assets/cards/card5.jpeg', title: 'Zapit Pvt Ltd' },
        { img: '/assets/cards/card6.jpeg', title: 'Skyayurveda' },
        { img: '/assets/cards/card7.jpeg', title: 'Creative IoT Solutions' },
        { img: '/assets/cards/card8.jpeg', title: 'Yuva Kartya Bharat' },
      ].map((card, i) => (
        <div
          key={i}
          className="w-[250px] h-[300px] bg-white shadow-xl rounded-2xl overflow-hidden flex-shrink-0 transform hover:scale-105 transition-transform duration-500 relative"
        >
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <h3 className="text-white text-lg font-semibold">{card.title}</h3>
          </div>
        </div>
      ))}

      {/* Duplicate cards for seamless looping */}
      {[
        { img: '/assets/cards/card1.jpg', title: 'Sadda Adda Cafe' },
        { img: '/assets/cards/card2.jpg', title: 'Vridhi Organics' },
        { img: '/assets/cards/card3.jpg', title: 'तत्वveda' },
        { img: '/assets/cards/card4.jpg', title: 'Zippey Pvt Ltd' },
        { img: '/assets/cards/card5.jpeg', title: 'Zapit Pvt Ltd' },
        { img: '/assets/cards/card6.jpeg', title: 'Skyayurveda' },
        { img: '/assets/cards/card7.jpeg', title: 'Creative IoT Solutions' },
        { img: '/assets/cards/card8.jpeg', title: 'Yuva Kartya Bharat' },
      ].map((card, i) => (
        <div
          key={`dup-${i}`}
          className="w-[250px] h-[300px] bg-white shadow-xl rounded-2xl overflow-hidden flex-shrink-0"
        >
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  </div>

  <style>{`
    @keyframes scroll-x {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-scroll-x {
      animation: scroll-x 25s linear infinite;
      display: flex;
      width: max-content;
    }
  `}</style>
</section>

{/* Collaborators Section */}
<section
  id="collaborators"
  className="py-20 bg-gradient-to-b from-white via-blue-50 to-blue-100 relative overflow-hidden"
>
  {/* Decorative background blobs */}
  <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200/20 rounded-full animate-pulse"></div>
  <div className="absolute bottom-10 right-10 w-40 h-40 bg-teal-200/20 rounded-full animate-pulse delay-1000"></div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Section Title */}
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">
        Our <span className="bg-gradient-to-r from-blue-200 to-blue-600 bg-clip-text text-transparent">Collaborators</span>
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        We proudly collaborate with organizations and partners who share our
        vision for innovation, growth, and meaningful impact. Together, we build
        projects that create lasting value and drive real-world results.
      </p>
    </div>

    {/* Cards Section */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        {
          img: "/assets/collab/collab4.jpg",
          title: "Correct Steps Consultancy",
          desc: "Delivering smart technology integrations for modern businesses.",
        },
        {
          img: "/assets/collab/collab5.jpg",
          title: "Binge Watch Digital",
          desc: "Empowering wellness through natural and holistic solutions.",
        },
        {
          img: "/assets/collab/collab2.jpg",
          title: "Binge Learning",
          desc: "Driving innovation in communication and digital outreach.",
        },
        {
          img: "/assets/collab/collab3.jpg",
          title: "BETA Classess",
          desc: "Promoting sustainability and organic product excellence.",
        },
{   img: "/assets/collab/collab6.jpg",
          title: "Woxsen University",
          desc: "Promoting sustainability and organic product excellence.",
        },
      ].map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
        >
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {card.title}
            </h3>
            <p className="text-gray-600 text-sm">{card.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Contact Us Section */}
      <section id="contact" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-teal-50/30"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-block bg-gradient-to-r from-blue-200 to-blue-500 text-white px-6 py-3 rounded-full text-lg font-semibold mb-6 shadow-lg">
                🌟 Connect • Collaborate • Convert🌟
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Get in Touch</h2>
              <div className="w-40 h-2 bg-gradient-to-r from-blue-200 via-sky-100 to-blue-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Ready to transform your business? Let's discuss how we can help you achieve your goals.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-blue-200 to-blue-500 rounded-3xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center group cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-blue-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Phone</p>
                        <p className="text-black-600 font-medium">+91 62605 15436, 8815022604</p>
                      </div>
                    </div>

                    <div className="flex items-center group cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-blue-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Email</p>
                        <p className="text-black-600 font-medium">ArthasyaCommunications@gmail.com</p>
                      </div>
                    </div>

                    <div className="flex items-center group cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-blue-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                        <Globe className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Website</p>
                        <p className="text-black-600 font-medium">www.ArthasyaCommunications.com</p>
                      </div>
                    </div>

                    <div className="flex items-start group cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-blue-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Address</p>
                        <p className="text-black-600 font-medium">1/3 Rajendra Nagar Ratlam<br />Madhya Pradesh 457001</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">24/7</div>
                    <div className="text-sm text-gray-600">Support Available</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">50+</div>
                    <div className="text-sm text-gray-600">Projects Completed</div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className=" rounded-3xl p-8 shadow-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
                
                {/* Success Message */}
                {submissionStatus === 'success' && (
                  <div className="mb-6 p-4 bg-blue-50 to bg-blue-50 border border-green-200 rounded-xl">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-green-800 font-medium">Message sent successfully! We'll get back to you soon.</span>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {submissionStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-blue-200 rounded-xl">
                    <div className="flex items-center">
                      <span className="text-red-800 font-medium">There was an error sending your message. Please try again.</span>
                    </div>
                  </div>
                )}
                
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your phone"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your company"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                      placeholder="Tell us about your project or requirements..."
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-200 to-blue-500 text-white py-4 rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-cyan-600 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Thank You Message */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-3xl p-8 text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Thank You</h3>
                <p className="text-lg opacity-90">
                  We appreciate your interest in Arthasya Communications. We look forward to connecting with you!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}; 

export default ArthasyaWebsite;