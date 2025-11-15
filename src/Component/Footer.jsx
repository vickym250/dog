import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#171F12] text-gray-300 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Section: Logo and Description */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center mb-4">
            {/* Replace with your dog logo image */}
            <img src="path/to/your/dog-logo.png" alt="Dog Logo" className="w-12 h-12 rounded-full mr-3" />
            <span className="text-2xl font-bold text-white">DOGS</span>
          </div>
          <p className="text-sm leading-relaxed max-w-sm">
            Dog may be unimaginative and unsurprising, but it still offers a simple, lovely story, boasting enough authenticity and genuine emotion to captivate any viewer.
          </p>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Link's</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors duration-200">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200">Types Of Dogs</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200">Privacy</a></li>
          </ul>
        </div>

        {/* Right Section: Email Subscription */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-white mb-4">For Every Update's</h3>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter Email..."
              className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors duration-200">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Social Icons and Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm">
        <div className="flex space-x-4 mb-4 sm:mb-0">
          {/* Social Media Icons - Replace with actual SVG or icon library components */}
          <a href="#" className="text-gray-400 hover:text-white">
            {/* Example Facebook Icon (replace with actual icon library like react-icons) */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V22h-2.533C6.477 22 2 17.523 2 12z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white">
            {/* Example Twitter Icon */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M.293 23.707L23.707.293M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12zM18.895 8.163c-.568.252-1.176.422-1.815.498.655-.392 1.157-1.013 1.393-1.751-.613.364-1.29.63-2.008.775-.58-.616-1.407-1-2.336-1-1.767 0-3.2 1.432-3.2 3.2 0 .25.028.492.083.727-2.66-.134-5.02-1.408-6.6-3.344-.275.474-.43.99-.43 1.545 0 1.11.564 2.093 1.416 2.666-.52-.015-1.008-.16-1.437-.396v.04c0 1.548 1.1 2.836 2.558 3.13-.267.072-.546.11-.83.11-.203 0-.4-.02-.593-.057.405 1.268 1.583 2.19 2.977 2.216-1.09.855-2.466 1.366-3.96 1.366-.257 0-.51-.015-.76-.045 1.407.903 3.076 1.432 4.868 1.432 5.84 0 9.03-4.834 9.03-9.03 0-.138-.003-.275-.008-.41.62-.45 1.16-1.015 1.587-1.657z" />
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white">
            {/* Example Instagram Icon */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12 0C8.74 0 8.333.014 7.035.072 5.736.13 4.793.31 3.963.662 3.132 1.013 2.457 1.488 1.88 2.062s-1.049 1.252-1.401 2.083c-.352.83-.533 1.774-.591 3.073C.014 8.333 0 8.74 0 12s.014 3.668.072 4.965c.058 1.3.238 2.243.591 3.073.352.83.827 1.505 1.401 2.08s1.252 1.049 2.083 1.401c.83.352 1.774.533 3.073.591C8.333 23.986 8.74 24 12 24s3.668-.014 4.965-.072c1.3-.058 2.243-.238 3.073-.591.83-.352 1.505-.827 2.08-1.401s1.049-1.252 1.401-2.083c.352-.83.533-1.774.591-3.073.058-1.3.072-1.707.072-4.965s-.014-3.668-.072-4.965c-.058-1.3-.238-2.243-.591-3.073-.352-.83-.827-1.505-1.401-2.08S21.132 1.013 20.301.662C19.47.31 18.526.13 17.227.072 15.93.014 15.523 0 12 0zm0 2.16c3.2 0 3.58.012 4.85.07c1.17.057 1.8.245 2.22.427.56.236.9.497 1.22.817.32.32.58.66.816 1.22.182.42.37 1.05.428 2.22.058 1.27.07 1.65.07 4.85s-.012 3.58-.07 4.85c-.057 1.17-.245 1.8-.427 2.22-.236.56-.497.9-.817 1.22-.32.32-.66.58-1.22.816-.42.182-1.05.37-2.22.428-1.27.058-1.65.07-4.85.07s-3.58-.012-4.85-.07c-1.17-.057-1.8-.245-2.22-.427-.56-.236-.9-.497-1.22-.817-.32-.32-.58-.66-.816-1.22-.182-.42-.37-1.05-.428-2.22-.058-1.27-.07-1.65-.07-4.85s.012-3.58.07-4.85c.057-1.17.245-1.8.427-2.22.236-.56.497-.9.817-1.22.32-.32.66-.58 1.22-.816.42-.182 1.05-.37 2.22-.428C8.333 2.172 8.74 2.16 12 2.16zM12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.49-10.87a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
        <p>&copy; Dog &bull; All right reserve by Iresha Kaushalya</p>
      </div>
    </footer>
  );
};

export default Footer;