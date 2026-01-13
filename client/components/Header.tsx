import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const LOGO_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F9879ce1be0b3474ca1521de95fae3ea8%2Fbc99af89868a4aacacb59bb0cbd42b4d?format=webp&width=800";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <header className="bg-background/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src={LOGO_URL}
                  alt="Varsha Harmony Vastu logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden md:block">
                <h1 className="font-poppins font-bold text-xl text-foreground">
                  Varsha Harmony Vastu
                </h1>
                <p className="text-sm text-muted-foreground hover:text-foreground">
                  Vastu & Numerology Consultant
                </p>
              </div>
            </Link>
          </div>

          <nav className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-opensans text-sm font-medium transition-colors duration-200 hover:text-foreground ${
                  isActivePath(item.path)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/contact"
              className="bg-primary hover:opacity-90 text-primary-foreground font-opensans font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Book Consultation
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-foreground hover:text-foreground transition-colors duration-200"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-opensans text-sm font-medium transition-colors duration-200 px-2 py-1 ${
                    isActivePath(item.path)
                      ? "text-primary bg-primary/10 rounded"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="bg-primary text-primary-foreground font-opensans font-semibold px-4 py-2 rounded-lg transition-colors duration-200 mx-2 text-center"
              >
                Book Consultation
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
