import React, { useState } from 'react';
import { ArrowLeft, User, CheckCircle, Briefcase, Star, Upload, Send, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom

// Initialize EmailJS (replace with your actual public key)
emailjs.init('66KTyD_ydn9RuQGiC');

const FreelancerRegistration = () => {
  const navigate = useNavigate(); // Initialize useNavigate hook
  const [submissionStatus, setSubmissionStatus] = useState('');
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

  const handleSubmit = async () => {
    // Basic validation
    const requiredFields = ['fullName', 'email', 'mobile', 'dateOfBirth', 'gender', 'address', 'cityState', 'pincode', 'profession', 'experience', 'skills'];
    const missingFields = requiredFields.filter(field => !freelancerData[field]);
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
      return;
    }

    // Prepare template parameters
    const templateParams = {
      fullName: freelancerData.fullName || 'Not provided',
      email: freelancerData.email || 'Not provided',
      mobile: freelancerData.mobile || 'Not provided',
      dateOfBirth: freelancerData.dateOfBirth || 'Not provided',
      gender: freelancerData.gender || 'Not specified',
      address: freelancerData.address || 'Not provided',
      cityState: freelancerData.cityState || 'Not provided',
      pincode: freelancerData.pincode || 'Not provided',
      profession: freelancerData.profession || 'Not specified',
      experience: freelancerData.experience || 'Not specified',
      skills: freelancerData.skills || 'Not provided',
      portfolio: freelancerData.portfolio || 'Not provided',
      linkedIn: freelancerData.linkedIn || 'Not provided',
      expectedSalary: freelancerData.expectedSalary ? `₹${freelancerData.expectedSalary}/hour` : 'Not specified',
      availability: freelancerData.availability || 'Not specified',
      workPreference: freelancerData.workPreference || 'Not specified',
      bio: freelancerData.bio || 'No bio provided',
      resumeInfo: freelancerData.resume ? 
        `Resume attached: ${freelancerData.resume.name} (${(freelancerData.resume.size / 1024 / 1024).toFixed(2)} MB)` : 
        'No resume uploaded',
      submissionDate: new Date().toLocaleString(),
      reply_to: freelancerData.email
    };

    try {
      setSubmissionStatus('sending');
      
      const result = await emailjs.send(
        'service_rjutfkm',        // Replace with your EmailJS service ID
        'template_8ml7x6l',  // Replace with your freelancer template ID
        templateParams
      );
      
      console.log('Freelancer registration email sent successfully:', result);
      setSubmissionStatus('success');
      
      // Reset form after 3 seconds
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
      
    } catch (error) {
      console.error('Failed to send freelancer registration email:', error);
      alert('Failed to submit registration. Please try again.');
      setSubmissionStatus('');
    }
  };

  // Freelancer Registration Section
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/30"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <button
              onClick={() => navigate('/')}  // Use navigate('/') to go back to the main page
              className="flex items-center text-purple-600 hover:text-purple-700 font-semibold transition-colors duration-300 hover:bg-purple-50 px-4 py-2 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Main
            </button>
          </div>

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-xl font-bold mb-8 shadow-2xl">
              🎯 Join Our Talent Network 🎯
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Freelancer Registration</h2>
            <div className="w-40 h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our exclusive network of talented freelancers and unlock premium opportunities.
            </p>
          </div>

          {/* Success Message */}
          {submissionStatus === 'success' && (
            <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-2xl">
              <div className="flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600 mr-4" />
                <span className="text-green-800 font-bold text-lg">Registration successful! We'll contact you soon.</span>
              </div>
            </div>
          )}

          {/* Sending Message */}
          {submissionStatus === 'sending' && (
            <div className="mb-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl">
              <div className="flex items-center justify-center">
                <Loader className="w-8 h-8 text-blue-600 mr-4 animate-spin" />
                <span className="text-blue-800 font-bold text-lg">Submitting your registration...</span>
              </div>
            </div>
          )}

          {/* Registration Form */}
          <div className="bg-white rounded-3xl p-10 shadow-2xl border border-gray-100">
            <div className="space-y-8">
              {/* Personal Information */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <User className="w-8 h-8 text-purple-500 mr-3" />
                  Personal Information
                </h3>
                
              <div className="space-y-6">
  {/* 1️⃣ Full Name */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Full Name *
    </label>
    <input
      type="text"
      name="fullName"
      value={freelancerData.fullName}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      placeholder="Enter your full name"
      required
      disabled={submissionStatus === 'sending'}
    />
  </div>

  {/* 2️⃣ Date of Birth */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Date of Birth *
    </label>
    <input
      type="date"
      name="dob"
      value={freelancerData.dob}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      required
      disabled={submissionStatus === 'sending'}
    />
  </div>

  {/* 3️⃣ Email */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Email Address *
    </label>
    <input
      type="email"
      name="email"
      value={freelancerData.email}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      placeholder="Enter your email"
      required
      disabled={submissionStatus === 'sending'}
    />
  </div>

  {/* 4️⃣ Mobile */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Mobile Number *
    </label>
    <input
      type="tel"
      name="mobile"
      value={freelancerData.mobile}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      placeholder="Enter your mobile number"
      required
      disabled={submissionStatus === 'sending'}
    />
  </div>

  {/* 5️⃣ Address */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Address *
    </label>
    <textarea
      name="address"
      value={freelancerData.address}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      rows="3"
      placeholder="Enter your address"
      required
      disabled={submissionStatus === 'sending'}
    ></textarea>
  </div>

  {/* 6️⃣ District */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      District *
    </label>
    <input
      type="text"
      name="district"
      value={freelancerData.district}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      placeholder="Enter your district"
      required
      disabled={submissionStatus === 'sending'}
    />
  </div>

  {/* 7️⃣ State */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      State *
    </label>
    <input
      type="text"
      name="state"
      value={freelancerData.state}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      placeholder="Enter your state"
      required
      disabled={submissionStatus === 'sending'}
    />
  </div>

  {/* 8️⃣ Gender */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Gender *
    </label>
    <select
      name="gender"
      value={freelancerData.gender}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      required
      disabled={submissionStatus === 'sending'}
    >
      <option value="">Select your gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
      <option value="Other">Other</option>
    </select>
  </div>

  {/* 9️⃣ Upload Photo */}
  <div className="mt-6">
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Upload Profile Photo
    </label>
    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-purple-500 transition-colors duration-300">
      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <input
        type="file"
        name="profilePhoto"
        onChange={handleFreelancerChange}
        accept="image/*"
        className="hidden"
        id="photo-upload"
        disabled={submissionStatus === 'sending'}
      />
      <label
        htmlFor="photo-upload"
        className={`cursor-pointer font-semibold ${
          submissionStatus === 'sending' 
            ? 'text-gray-400 cursor-not-allowed' 
            : 'text-purple-600 hover:text-purple-700'
        }`}
      >
        Click to upload your profile photo
      </label>
      <p className="text-gray-500 text-sm mt-2">JPG, PNG, or JPEG (max 5MB)</p>
      {freelancerData.profilePhoto && (
        <p className="text-green-600 text-sm mt-2">
          ✓ {freelancerData.profilePhoto.name} selected
        </p>
      )}
    </div>
  </div>

  {/* 🔟 Upload Resume */}
  <div className="mt-6">
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Upload Resume
    </label>
    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-purple-500 transition-colors duration-300">
      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <input
        type="file"
        name="resume"
        onChange={handleFreelancerChange}
        accept=".pdf,.doc,.docx"
        className="hidden"
        id="resume-upload"
        disabled={submissionStatus === 'sending'}
      />
      <label
        htmlFor="resume-upload"
        className={`cursor-pointer font-semibold ${
          submissionStatus === 'sending' 
            ? 'text-gray-400 cursor-not-allowed' 
            : 'text-purple-600 hover:text-purple-700'
        }`}
      >
        Click to upload your Resume
      </label>
      <p className="text-gray-500 text-sm mt-2">PDF or DOC (max 5MB)</p>
      {freelancerData.resume && (
        <p className="text-green-600 text-sm mt-2">
          ✓ {freelancerData.resume.name} selected
        </p>
      )}
    </div>
  </div>

  {/* 11️⃣ About You */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      About You *
    </label>
    <textarea
      name="about"
      value={freelancerData.about}
      onChange={handleFreelancerChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      rows="4"
      placeholder="Write a short introduction about yourself..."
      required
      disabled={submissionStatus === 'sending'}
    ></textarea>
  </div>
</div>

                

                {/* More form fields... */}
                
                {/* Submit Button */}
                <div className="text-center pt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submissionStatus === 'sending'}
                    className={`font-bold py-4 px-12 rounded-2xl shadow-2xl transform transition-all duration-300 flex items-center justify-center mx-auto text-lg ${
                      submissionStatus === 'sending'
                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white hover:scale-105'
                    }`}
                  >
                    {submissionStatus === 'sending' ? (
                      <>
                        <Loader className="w-6 h-6 mr-3 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-6 h-6 mr-3" />
                        Submit Registration
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreelancerRegistration;
