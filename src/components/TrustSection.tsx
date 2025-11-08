"use client";

import img1 from "@/assets/img1.png";
import img2 from "@/assets/img2.png";
import img3 from "@/assets/img3.png";

export default function TrustSection() {
  return (
    <section className="relative py-24 bg-[#05070D]">
      {/* ✅ Background Gradient Like Webestica */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1226] to-[#05070D] opacity-50" />

      <div className="container mx-auto px-6 relative z-10">

        {/* ✅ Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">
          Here&apos;s why you can trust us
        </h2>

        {/* ✅ Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ✅ CARD 1 */}
          <div className="p-6 rounded-3xl bg-[#0b0f1d] border border-white/10 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
            <div className="w-full h-[260px] overflow-hidden rounded-2xl mb-6">
              <img 
                src={img1} 
                alt="Trust 1"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Webflow certified partner
            </h3>

            <p className="text-gray-400 leading-relaxed">
              We are Webflow experts and part of the exclusive Webflow Template Services program. Your
              project is always in trusted hands.
            </p>
          </div>

          {/* ✅ CARD 2 */}
          <div className="p-6 rounded-3xl bg-[#0b0f1d] border border-white/10 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
            <div className="w-full h-[260px] overflow-hidden rounded-2xl mb-6">
              <img 
                src={img2} 
                alt="Trust 2"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Created templates on Webflow
            </h3>

            <p className="text-gray-400 leading-relaxed">
              With 200+ premium templates, we focus on delivering smooth functionality and outstanding
              user experience.
            </p>
          </div>

          {/* ✅ CARD 3 */}
          <div className="p-6 rounded-3xl bg-[#0b0f1d] border border-white/10 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
            <div className="w-full h-[260px] overflow-hidden rounded-2xl mb-6">
              <img 
                src={img3} 
                alt="Trust 3"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Bootstrap template partner
            </h3>

            <p className="text-gray-400 leading-relaxed">
              As one of the 26 global Bootstrap partners, we’ve sold 5000+ templates with advanced
              professional design systems.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
