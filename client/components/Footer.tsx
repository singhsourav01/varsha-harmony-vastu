import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-gray-50 text-gray-800 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-black font-bold">V</span>
              </div>
              <div>
                <h3 className="font-poppins font-bold text-lg">
                  Varsha Harmony Vastu
                </h3>
                <p className="text-sm text-muted">
                  Vastu & Numerology Consultant
                </p>
              </div>
            </div>
            <p className="text-sm text-muted mb-4 leading-relaxed">
              Creating spaces and lives filled with positivity, prosperity, and
              peace. Online & offline consultations from Pune, Maharashtra.
            </p>

            <div className="space-y-2 text-sm text-muted">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Pune, Maharashtra, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>varsha.kam10@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>+91 9527011704</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4">
              Connect With Us
            </h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-muted hover:text-gray-900">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted hover:text-gray-900">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted hover:text-gray-900">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-muted hover:text-gray-900">
                <Instagram size={20} />
              </a>
            </div>

            <div className="space-y-2 text-sm text-muted">
              <p className="font-poppins font-medium">Packages</p>
              <p>Basic Consultation – Starting ₹999</p>
              <p>Detailed Report + Remedies – From ₹2,500</p>
              <p>Full Home/Office Analysis – From ₹5,000</p>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-sm text-muted flex flex-col md:flex-row justify-between items-center">
          <p>
            © {new Date().getFullYear()} Varsha Harmony Vastu. All Rights
            Reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
