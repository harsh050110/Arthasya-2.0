import React from "react";
import { Users, Target, Lightbulb, Zap } from "lucide-react";

const AboutSection = ({ variant = "section" }) => {
  return (
    <section
      id="about"
      className={`py-20 bg-white relative overflow-hidden ${
        variant === "page" ? "min-h-screen flex items-center" : ""
      }`}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-teal-50/30"></div>
      <div className="container mx-auto px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl text-blue-600 font-bold mb-6">
              About Us
            </h2>
            <div className="w-40 h-2 bg-blue-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empowering brands through innovative communication strategies
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Card */}
            <div className="relative">
              <div className="bg-blue-500 rounded-3xl p-2 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <div className="bg-white rounded-3xl p-8">
                  <div className="aspect-video bg-transparent-500 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-white-500/10"></div>
                    <div className="text-center relative z-10">
                      <div className="w-24 h-24 bg-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                        <Users className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        Team Excellence
                      </h3>
                      <p className="text-sm text-gray-600">
                        Strategic insights & creative solutions
                      </p>
                    </div>
                  </div>

                  {/* Icons */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-xs text-gray-600 font-medium">
                        Strategy
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                        <Lightbulb className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-xs text-gray-600 font-medium">
                        Innovation
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-xs text-gray-600 font-medium">
                        Execution
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div>
              <div className="mb-8">
                <div className="inline-block bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Company Introduction
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Transforming Communication Landscapes
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                  Arthasya Communications Pvt. Ltd. is a 360° integrated
                  communications and solutions agency offering end-to-end
                  expertise across branding, events, manpower, business
                  development, technology integration, public relations, and IEC
                  campaigns.
                </p>

                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  Guided by innovation and a people-first approach, we empower
                  brands, institutions, and organizations to grow through
                  strategic insights, creative design, digital solutions, and
                  grassroots engagement.
                </p>
              </div>

              {/* Mission Box */}
              <div className="bg-gradient-to-br from-blue-50 to-white-10 rounded-3xl p-8 border-l-4 border-blue-500 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center mr-3">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    Our Mission
                  </h4>
                </div>

                <p className="text-gray-700 leading-relaxed text-lg">
                  With a passionate team of creative thinkers, strategists, tech
                  experts, and project managers, we help you connect with your
                  audience, collaborate with purpose, and convert ideas into
                  impactful results. From urban markets to grassroots outreach,
                  our solutions are scalable, strategic, and sustainable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
