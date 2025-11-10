// src/components/ServicesPage.jsx
import React, { useEffect, useState } from "react";
import Footer from "./Footer";
import {
  Users,
  Headphones,
  Sparkles,
  Megaphone,
  Play,
  Calendar,
  Target,
  Palette,
  Zap,
  TrendingUp,
  Eye,
  ArrowRight,
} from "lucide-react";

export default function ServicesPage() {
  const [hoveredCard, setHoveredCard] = useState(null);
  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <>
      <section
        id="services"
        className="py-20 bg-gradient-to-r from-blue-50 to-white-500 relative overflow-hidden"
      >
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
                    "Advocacy & Policy Communication",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300"
                    >
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors font-medium group-hover:font-semibold">
                        {item}
                      </span>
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
                onMouseEnter={() => setHoveredCard("pr")}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="p-8 relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <h3 className="text-2xl font-bold text-gray-900 mr-4">
                        Public Relations (PR) Services
                      </h3>
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full flex items-center justify-center shadow-lg transform hover:rotate-12 transition-all duration-300">
                        <Megaphone className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Image placeholder in right corner */}
                  <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                    <div
                      className={`w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-400 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${
                        hoveredCard === "pr" ? "scale-110 rotate-6" : ""
                      }`}
                    >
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
                      "CSR & Community Engagement Activities",
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300"
                      >
                        <div className="w-3 h-3 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                        <span className="text-gray-700 group-hover:text-gray-900 transition-colors group-hover:font-semibold">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Events & On-ground Activation */}
              <div
                className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-3xl shadow-xl overflow-hidden text-white transform hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl cursor-pointer"
                onMouseEnter={() => setHoveredCard("events")}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="p-8 relative">
                  <div className="flex items-center mb-6">
                    <Calendar className="w-8 h-8 mr-4" />
                    <h3 className="text-2xl font-bold">Events & On-ground Activation</h3>
                  </div>

                  {/* Image placeholder in right corner */}
                  <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                    <div
                      className={`w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-lg transition-all duration-500 ${
                        hoveredCard === "events" ? "scale-110 rotate-6" : ""
                      }`}
                    >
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
                      "On-ground Monitoring & Feedback",
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300"
                      >
                        <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                        <span className="group-hover:text-gray-100 transition-colors group-hover:font-semibold">
                          {item}
                        </span>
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
                onMouseEnter={() => setHoveredCard("design")}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="p-8 relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <h3 className="text-2xl font-bold text-gray-900 mr-4">
                        Design & Tech Integration
                      </h3>
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full flex items-center justify-center shadow-lg transform hover:rotate-12 transition-all duration-300">
                        <Palette className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Image placeholder in right corner */}
                  <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                    <div
                      className={`w-24 h-24 bg-gradient-to-br from-blue-200 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${
                        hoveredCard === "design" ? "scale-110 rotate-6" : ""
                      }`}
                    >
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
                      "User Experience (UX) & UI Design",
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300"
                      >
                        <div className="w-3 h-3 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                        <span className="text-gray-700 group-hover:text-gray-900 transition-colors group-hover:font-semibold">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Business Development */}
              <div
                className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-3xl shadow-xl overflow-hidden text-white transform hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl cursor-pointer"
                onMouseEnter={() => setHoveredCard("business")}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="p-8 relative">
                  <div className="flex items-center mb-6">
                    <TrendingUp className="w-8 h-8 mr-4" />
                    <h3 className="text-2xl font-bold">Business Development</h3>
                  </div>

                  {/* Image placeholder in right corner */}
                  <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                    <div
                      className={`w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-lg transition-all duration-500 ${
                        hoveredCard === "business" ? "scale-110 rotate-6" : ""
                      }`}
                    >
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
                      "Sales & Revenue Growth Planning",
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start group cursor-pointer transform hover:translate-x-2 transition-all duration-300"
                      >
                        <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 group-hover:scale-150 transition-transform shadow-lg"></div>
                        <span className="group-hover:text-gray-100 transition-colors group-hover:font-semibold">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-blue-200 to-blue-500 rounded-2xl p-8 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to Transform Your Business?
                </h3>
                <p className="text-lg mb-6 opacity-90">
                  Let's discuss how our comprehensive services can help you achieve your
                  goals
                </p>
                <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  View More! <ArrowRight className="inline w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
