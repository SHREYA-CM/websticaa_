"use client";

import { Button } from "@/components/ui/button";
import img1 from "@/assets/img1.png";
import img2 from "@/assets/img2.png";
import img3 from "@/assets/img3.png";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-[#090d1a] overflow-hidden">
      {/* ✅ Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1124] via-[#10172b] to-[#1a1033] opacity-70"></div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 py-32">
        
        {/* ✅ Left Side Content */}
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-6">
            Create your website <br /> with us
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-xl mb-10">
            Your website should be more than just a digital placeholder. 
            With our help, it can be a powerful tool for driving business growth. 
            Connect with our team today and let's make it happen!
          </p>

          <Button className="bg-white text-black font-semibold px-8 py-6 rounded-xl text-lg hover:bg-gray-200 transition">
            Start a project
          </Button>
        </div>

        {/* ✅ Right Side Images (exact webestica style) */}
        <div className="relative flex items-center justify-center">

          {/* Image 1 */}
          <img
            src={img1}
            className="absolute top-10 right-10 w-[260px] md:w-[300px] drop-shadow-2xl"
          />

          {/* Image 2 */}
          <img
            src={img2}
            className="absolute top-44 right-0 w-[320px] md:w-[360px] drop-shadow-2xl"
          />

          {/* Image 3 */}
          <img
            src={img3}
            className="relative w-[330px] md:w-[380px] drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
