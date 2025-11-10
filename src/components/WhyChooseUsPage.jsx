import React, { useEffect, useState } from "react";
import Footer from "./Footer";
import { ArrowRight, Target, Users, Globe, Zap, Eye } from "lucide-react";

export default function WhyChooseUsPage() {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Scroll to top when page loads
  useEffect(() => window.scrollTo(0, 0), []);

  // Same cards as your home page
  const whyChooseUs = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Holistic 360° Services",
      description: "Complete integrated solutions under one roof",
      color: "bg-gradient-to-br from-blue-100 to-blue-600",
      bgColor: "from-teal-50 to-teal-100",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Experienced Team Across Industries",
      description: "Skilled professionals with diverse industry expertise",
      color: "bg-gradient-to-br from-blue-100 to-blue-600",
      bgColor: "from-green-50 to-cyan-100",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Urban & Rural Market Reach",
      description: "Comprehensive coverage from cities to grassroots",
      color: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      bgColor: "from-emerald-50 to-emerald-100",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Customizable & Scalable Solutions",
      description: "Flexible services tailored to your specific needs",
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Transparent Execution with Real-Time Monitoring",
      description: "Clear processes with continuous progress tracking",
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
  ];

  return (
    <>
      <section
        id="why-choose"
        className="py-20 bg-gradient-to-br from-gray-50 to-teal-50 relative overflow-hidden"
      >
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
                Why Choose{" "}
                <span className="bg-gradient-to-r from-blue-200 to-blue-600 bg-clip-text text-transparent">
                  Arthasya
                </span>
                ?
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
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  ></div>

                  <div className="relative z-10">
                    <div
                      className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
                    >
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
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    Our Promise
                  </h3>
                  <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
                </div>

                <p className="text-lg md:text-xl leading-relaxed text-center max-w-4xl mx-auto">
                  Whether you're a brand looking to create deeper market
                  connection, an institution working on grassroots development,
                  or an enterprise scaling through technology —{" "}
                  <span className="font-bold">Arthasya Communications</span> is
                  your trusted partner in every stage of engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}
