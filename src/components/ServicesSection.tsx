import { ArrowRight } from "lucide-react";

const ServicesSection = () => {
  return (
    <section className="py-28 bg-black relative">
      <div className="container mx-auto px-6">

        {/* ✅ Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-20">
          Our Services
        </h2>

        {/* ✅ GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* ✅ LEFT: Website Development */}
          <div className="p-10 rounded-3xl bg-[#070c1b] border border-white/10 shadow-xl overflow-hidden relative">

            {/* Title */}
            <h3 className="text-3xl font-bold text-[#5da1ff] mb-5">
              Website Development
            </h3>

            {/* Description */}
            <p className="text-lg text-gray-300 leading-relaxed max-w-xl mb-10">
              Convert designs to websites, migrate from outdated CMS to Webflow,
              or kickstart with Website design to Webflow website.
            </p>

            {/* Button */}
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition"
            >
              Start a project <ArrowRight className="ml-2 w-4 h-4" />
            </a>

            {/* ✅ BIG IMAGE */}
            <img
              src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/66ff972e9a10f57c14594888_element-10.svg"
              alt="Website Development"
              className="w-full mt-10 rounded-xl"
            />
          </div>

          {/* ✅ RIGHT: Website Design */}
          <div className="p-10 rounded-3xl bg-[#1b0220] border border-white/10 shadow-xl overflow-hidden relative">

            <h3 className="text-3xl font-bold text-[#c26cff] mb-5">
              Website Design
            </h3>

            <p className="text-lg text-gray-300 leading-relaxed max-w-xl mb-10">
              Stunning websites with premium visuals, top-notch UX/UI,
              engaging layouts, and a focus on optimal usability.
            </p>

            {/* Button */}
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-[#a855f7] text-white rounded-xl font-medium hover:bg-[#9333ea] transition"
            >
              Get a quote <ArrowRight className="ml-2 w-4 h-4" />
            </a>

            {/* ✅ BIG IMAGE */}
            <img
              src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/66ff9821a2a1dbe739ec7641_element-12.svg"
              alt="Website Design"
              className="w-full mt-10 rounded-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
