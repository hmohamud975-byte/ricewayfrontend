function Footer() {
  return (
    <footer className="bg-black text-white pt-12 pb-6 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-2">
            Rise<span className="text-red-600">way</span>
          </h3>
          <p className="text-gray-400">
            Training College. Learn. Grow. Rise.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-2 text-blue-400">Quick Links</h4>
          <ul className="space-y-1 text-gray-300">
            <li><a href="#courses" className="hover:text-red-600">Courses</a></li>
            <li><a href="#about" className="hover:text-red-600">About</a></li>
            <li><a href="#contact" className="hover:text-red-600">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-2 text-blue-400">Contact</h4>
          <p className="text-gray-300">Phone: 0700 000 000</p>
          <p className="text-gray-300">Email: info@riseway.com</p>
          <p className="text-gray-300">Location: Your town here</p>
        </div>
      </div>

      <p className="text-center text-gray-500 mt-10 border-t border-gray-800 pt-4">
        © 2026 Riseway Training College. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;