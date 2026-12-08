import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "../../assets/image.png";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "Our Work", path: "/our-work" },
    { name: "Insights", path: "/insights" },
  ];

  // Close the mobile menu whenever the visitor changes route.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `relative block py-2 text-base transition-colors duration-300
    after:content-[''] after:absolute after:left-0 after:-bottom-0.5
    after:h-0.5 after:bg-blue-600 after:transition-all after:duration-300
    ${
      isActive
        ? "text-blue-600 font-semibold after:w-full"
        : "text-slate-600 hover:text-blue-600 after:w-0 hover:after:w-full"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200">
      <div className="relative h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0"
          aria-label="TRIONCE home"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src={Logo}
            alt="TRIONCE"
            className="h-12 w-33 rounded-3xl object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop contact button */}
        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center justify-center px-5 py-3 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 shrink-0"
        >
          Contact Us
        </Link>

        {/* Mobile / tablet hamburger */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="material-symbols-outlined text-3xl" aria-hidden="true">
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Mobile / tablet dropdown */}
        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-200 shadow-xl px-5 sm:px-6 py-4"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-base transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
