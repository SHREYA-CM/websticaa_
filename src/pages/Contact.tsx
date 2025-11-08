const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-32 px-6">
      <div className="container mx-auto grid md:grid-cols-2 gap-16">

        {/* ✅ LEFT SIDE CONTENT */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Contact us
          </h1>

          <p className="text-gray-300 text-lg mb-8">
            We'd love to hear more about your project!  
            Fill out the form and our team will get back to you within 24 hours.
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-4 mb-8">
            <span className="px-4 py-2 bg-purple-600 rounded-full text-sm">
              Webflow Partner
            </span>
            <span className="px-4 py-2 bg-blue-600 rounded-full text-sm">
              Bootstrap Partner
            </span>
            <span className="px-4 py-2 bg-white text-black rounded-full text-sm">
              Awwwards Honoree
            </span>
          </div>

          {/* Testimonial */}
          <p className="text-gray-300 text-lg italic border-l-4 border-purple-500 pl-4 mb-6">
            “We are blessed to have met this team.  
            They brought our idea to life exactly how we envisioned.”
          </p>

          <div className="flex items-center gap-4">
            <img
              src="https://i.pravatar.cc/100?img=5"
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-semibold">Romain T</p>
              <p className="text-gray-400 text-sm">Co-founder - e54.io</p>
            </div>
          </div>
        </div>

        {/* ✅ RIGHT FORM SECTION */}
        <div className="bg-[#0E0E10] p-8 rounded-2xl border border-gray-800 shadow-xl">
          
          {/* Tabs */}
          <div className="flex mb-8">
            <button className="flex-1 bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-700">
              Contact us
            </button>
            <button className="flex-1 bg-transparent text-gray-400 px-4 py-3 hover:text-white transition">
              Project inquiry
            </button>
          </div>

          {/* Form */}
          <div className="space-y-6">
            <div>
              <label className="text-sm text-gray-400">Full Name *</label>
              <input
                className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Email Address *</label>
              <input
                className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Subject *</label>
              <input
                className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Message *</label>
              <textarea
                className="w-full bg-black border border-gray-700 rounded-lg p-3 h-32 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <button className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition">
              Send Message →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
