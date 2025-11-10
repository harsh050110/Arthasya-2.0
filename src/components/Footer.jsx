import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AiFillYoutube, AiFillInstagram, AiOutlineTwitter, AiOutlineWhatsApp } from 'react-icons/ai';
import { RiLinkedinFill } from 'react-icons/ri';

import{Phone, Mail, Globe, MapPin} from 'lucide-react';

// Define social media links
const socialLinks = [
  {
    path: 'https://www.youtube.com/',
    icon: <AiFillYoutube className="w-5 h-5" />,
    color: 'hover:bg-red-600'
  },
  {
    path: 'https://www.instagram.com/arthasyacommunications?igsh=MTJtcWtpN2o0M2lsbA==',
    icon: <AiFillInstagram className="w-5 h-5" />,
    color: 'hover:bg-pink-600'
  },
  {
    path: 'https://www.twitter.com/',
    icon: <AiOutlineTwitter className="w-5 h-5" />,
    color: 'hover:bg-blue-500'
  },
  {
    path: 'https://www.linkedin.com/',
    icon: <RiLinkedinFill className="w-5 h-5" />,
    color: 'hover:bg-blue-700'
  },
  {
    path: '+91 62605 15436',
    icon: <AiOutlineWhatsApp className="w-5 h-5"/>,
    color:'hover:bg-green-500'
  },
];

// Define contact information
const contactInfo = [
  {
    icon: <Phone className="w-4 h-4 text-white" />,
    label: 'Phone',
    value: '+91 62605 15436, 8815022604',
    gradient: 'from-teal-500 to-cyan-500'
  },
  {
    icon: <Mail className="w-4 h-4 text-white" />,
    label: 'Email',
    value: 'ArthasyaCommunications@gmail.com',
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    icon: <Globe className="w-4 h-4 text-white" />,
    label: 'Website',
    value: 'www.ArthasyaCommunications.com',
    gradient: 'from-blue-500 to-purple-500'
  },
  {
    icon: <MapPin className="w-4 h-4 text-white" />,
    label: 'Address',
    value: '1/3 Rajendra Nagar Ratlam\nMadhya Pradesh 457001',
    gradient: 'from-purple-500 to-pink-500'
  }
];


 // Define quick links for Resources
const resourceLinks = [
  { path: '/bg#about', display: 'About Us' },
  { path: '/bg#services', display: 'Our Services' },
  { path: '/bg#why-choose', display: 'Why Choose Us' },
  { path: '/bg#contact', display: 'Contact Us' },
  {path: '/bg#collaborators', display: 'Our Collaborators'},
  {path: '/bg#our-happy-clients', display:'Our Happy Clients'},

];
// freelancer link
<Link
  to="/freelancer"
  className="group flex items-center text-teal-100 hover:text-orange-400 transition-all duration-300 text-sm py-1"
>
  Freelancer
</Link>


export default function Footer() {
  const [email, setEmail] = useState('');
  const year = new Date().getFullYear();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setEmail('');
  };

  const handleSectionClick = (e, path) => {
    e.preventDefault();
    
    if (path.includes('#')) {
      const [route, sectionId] = path.split('#');
      
      if (window.location.pathname === route) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      } else {
        window.location.href = path;
      }
    } else {
      window.location.href = path;
    }
  };

  return (
    <footer className="bg-gradient-to-br from-blue-500 via-white-600 to-blue-700 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/8 via-transparent to-teal-400/8"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent"></div>
      
      <div className="relative z-10 py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
            
            {/* Column 1: Logo and Description */}
            <div className="lg:col-span-1 space-y-4">
              <div className="space-y-3">
                <div className="inline-block">
                  <img 
                    src="/arthasya-new.jpg" 
                    alt="Arthasya Logo"
                    className="w-40 h-auto"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">
                    Connect • Collaborate • Convert
                  </h3>
                  <p className="text-teal-100 text-sm leading-relaxed">
                    Subscribe to our newsletter to get the daily updates and stay connected with our latest insights.
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                <button 
                  onClick={handleSubmit}
                  className="group bg-gradient-to-r from-green-500 to-blue-500 hover:from-orange-600 hover:to-red-600 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25"
                >
                  <span className="flex items-center justify-center">
                    Join Newsletter
                  </span>
                </button>
              </div>
            </div>
            
            {/* Column 2: Contact Information */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white relative">
                Contact Information
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-green-500 to-blue-500"></div>
              </h3>
              
              <div className="space-y-3">
                {contactInfo.map((item, index) => (
                  <div key={index} className="group">
                    <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-teal-500/40 transition-all duration-300">
                      <div className={`w-10 h-10 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-teal-100 text-sm mb-1">{item.label}</p>
                        <p className="text-green-400 text-sm whitespace-pre-line break-words hover:text-orange-300 transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Column 3: Resources */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white relative">
                Resources
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-green-500 to-blue-500"></div>
              </h3>
              
              <ul className="space-y-2">
                {resourceLinks.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.path}
                      onClick={(e) => handleSectionClick(e, item.path)}
                      className="group flex items-center text-teal-100 hover:text-orange-400 transition-all duration-300 text-sm py-1"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-orange-500 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                      {item.display}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Column 4: Stay Connected */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white relative">
                Stay Connected
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-green-500 to-blue-500"></div>
              </h3>
              
              <div className="space-y-4">
                <p className="text-teal-100 text-sm leading-relaxed">
                  Get regular updates on our research, events, and international affairs analysis.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-2">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full p-3 bg-teal-700/50 border border-teal-400/40 rounded-lg text-white text-sm placeholder-teal-100 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-orange-600 hover:to-red-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25"
                  >
                    Subscribe Now
                  </button>
                </form>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-white font-medium text-sm">Follow Us</h4>
                <div className="flex space-x-3">
                  {socialLinks.map((link, index) => (
                    <Link
                      to={link.path}
                      key={index}
                      className={`group bg-teal-700/50 ${link.color} p-3 rounded-xl transition-all duration-300 transform hover:scale-110 hover:shadow-lg border border-teal-400/40 hover:border-transparent`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.icon}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Copyright Section */}
          <div className="pt-6 mt-8 border-t border-teal-400/25">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-teal-200 text-sm text-center md:text-left">
                © {year} Arthasya Communication . All rights reserved.
              </p>
              <p className="text-teal-200 text-sm text-center md:text-right">
                Developed with <span className="text-red-400">❤</span> by Harsh
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}