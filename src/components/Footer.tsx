export const Footer = () => {
  return (
    <footer className="bg-[#020314] text-white pt-20 pb-10">
      <div className="container mx-auto px-6">

        {/* GRID ROW */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">

          {/* BRAND SECTION */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <span className="text-xl font-bold">webestica</span>
            </div>

            <p className="text-gray-400 leading-relaxed mb-4">
              Web development agency specializes in Webflow Development
              and UI/UX Design.
            </p>

            {/* Partner badge */}
            <button className="px-4 py-2 bg-blue-600 text-sm rounded-md hover:bg-blue-700 transition">
              🌐 Certified Webflow Partner
            </button>

            {/* Social links */}
            <div className="flex items-center gap-5 mt-6 text-gray-400">
              <a href="#" className="hover:text-white">in</a>
              <a href="#" className="hover:text-white">ig</a>
              <a href="#" className="hover:text-white">🌐</a>
              <a href="#" className="hover:text-white">x</a>
              <a href="#" className="hover:text-white">w</a>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a className="hover:text-white">Webflow Development</a></li>
              <li><a className="hover:text-white">UI/UX Design</a></li>
              <li><a className="hover:text-white">Webflow Template Customization</a></li>
            </ul>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a className="hover:text-white">Webflow Templates</a></li>
              <li><a className="hover:text-white">Framer Templates</a></li>
              <li><a className="hover:text-white">Bootstrap Templates</a></li>
              <li><a className="hover:text-white">Premium Figma Templates</a></li>
              <li><a className="hover:text-white">Reviews</a></li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a className="hover:text-white">Webflow Cloneables</a></li>
              <li><a className="hover:text-white">Figma Cloneables</a></li>
              <li><a className="hover:text-white">Blog</a></li>
              <li><a className="hover:text-white">Flowstica Library</a></li>
            </ul>
          </div>

          {/* HELP */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Help</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a className="hover:text-white">Contact Us</a></li>
              <li><a className="hover:text-white">Webflow Templates Support</a></li>
              <li><a className="hover:text-white">Bootstrap Templates Support</a></li>
              <li><a className="hover:text-white">Request Template</a></li>
            </ul>
          </div>
        </div>

        {/* PRODUCTS SECTION */}
        <div className="mt-14 border-t border-gray-700 pt-10">
          <h3 className="font-semibold text-lg mb-6">Products</h3>

          <div className="space-y-4 text-gray-300">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-gray-800 rounded-lg"></div>
              Iconstica <span className="text-xs bg-purple-700 px-2 py-1 rounded">700+ Free icons</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-gray-800 rounded-lg"></div>
              Flowblocks Library
            </div>

            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-gray-800 rounded-lg"></div>
              CTA.gallery
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-gray-500 mt-16 text-sm">
          © 2024 Webestica. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
