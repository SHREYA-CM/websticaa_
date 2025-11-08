import React from 'react';
import { Button } from "@/components/ui/button"; 
import backgroundImage from "@/assets/image.png"; 
// 'next/link' ka import yahaan se hata diya gaya hai

export const FinalCta = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-black">
      
      {/* Background Image */}
      <img
        src={backgroundImage}
        alt="Horizon gradient background"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Container */}
      <div className="container mx-auto px-6 relative z-10">
        <div 
          className="max-w-4xl mx-auto text-center bg-gray-900/30 backdrop-blur-lg
                     border border-white/10 rounded-2xl p-12"
        >
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Ready to Transform <br />
            <span className="gradient-text">Your Vision?</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Let's discuss how we can create an exceptional digital experience
            that drives results and exceeds expectations.
          </p>

          {/* Button Group */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            
            <Button 
              variant="default" 
              size="lg" 
              className="text-lg px-8 py-3 h-auto text-white
                         bg-gradient-to-r from-purple-600 to-pink-600 
                         hover:from-purple-700 hover:to-pink-700"
              asChild // <-- Yeh 'a' tag ke liye bhi kaam karega
            >
              {/* === BADLAAV YAHAN HAI === */}
              {/* <Link> ko <a> se badal diya hai */}
              <a href="#contact-form"> 
                Start Your Project
              </a>
            </Button>
            
            <Button variant="outline" size="lg" className="text-lg px-8 py-3 h-auto bg-transparent text-white border-white/50 hover:bg-white/10">
              Schedule a Call
            </Button>
          </div>

          {/* Small Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm text-gray-400">
            <span>• Free Consultation</span>
            <span>• No Commitment Required</span>
            <span>• Quick Response Time</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FinalCta;