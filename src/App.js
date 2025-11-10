import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";        // ✅ new
import ArthasyaWebsite from "./components/bg";
import AboutPage from "./components/AboutPage";
import ServicesPage from "./components/ServicePage";
import WhyChooseUsPage from "./components/WhyChooseUsPage";
import FreelancerRegistration from "./components/FreelancerRegistration";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />  
      
      <Routes>
        <Route path="/" element={<ArthasyaWebsite />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="/freelancer" element={<FreelancerRegistration />} />
      </Routes>

      <Footer />    
    </BrowserRouter>
  );
}

export default App;
