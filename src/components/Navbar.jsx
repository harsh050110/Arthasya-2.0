import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleFreelancerRegistrationClick = () => {
    navigate("/freelancer");
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Logo */}
            <div className="relative">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl">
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
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 rounded-full animate-pulse"></div>
            </div>

            <p className="text-xs text-blue-600 font-bold italic">
              Connect • Collaborate • Convert
            </p>
          </div>

          {/* Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-semibold hover:text-blue-600">
              Home
            </Link>

            <Link to="/about" className="text-sm font-semibold hover:text-blue-600">
              About Us
            </Link>

            <Link to="/services" className="text-sm font-semibold hover:text-blue-600">
              Our Services
            </Link>

            <Link to="/why-choose-us" className="text-sm font-semibold hover:text-blue-600">
              Why Choose Us
            </Link>

            <button
              onClick={handleFreelancerRegistrationClick}
              className="text-sm font-semibold hover:text-blue-600"
            >
              Freelancer
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
