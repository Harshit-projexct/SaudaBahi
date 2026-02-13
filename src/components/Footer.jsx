import { Link } from "react-router-dom";
import logo from "/src/assets/logo.png";
export default function Footer() {
  return (
    <footer className="bg-gray-100 ">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        {/* About Section */}
        <div className="flex flex-col items-start">
          <div className="flex items-center space-x-3">
            <img src={logo} alt="Saudabahi Logo" className="w-10 h-10" />
            <h2 className="text-xl font-bold text-blue-600">Saudabahi</h2>
          </div>
          <p className="mt-4 text-gray-600">
            A modern fintech platform for secure and transparent commodity
            trading management.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-gray-800">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-gray-600">
            <li>
              <Link to="/" className="hover:text-blue-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/membership" className="hover:text-blue-600 transition">
                Membership
              </Link>
            </li>
            <li>
              <Link to="/circulars" className="hover:text-blue-600 transition">
                Circulars
              </Link>
            </li>

            <li>
              <Link to="/team" className="hover:text-blue-600 transition">
                Team
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-600 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-gray-800">Contact</h3>
          <p className="mt-4 text-gray-600">
            support@saudabahi.com <br />
            +91 9876543210
          </p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-200 text-center py-4 text-gray-500 text-sm">
        © 2026 Saudabahi. All rights reserved.
      </div>
    </footer>
  );
}
