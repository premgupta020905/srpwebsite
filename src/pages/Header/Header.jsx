
import { Link, NavLink } from "react-router-dom";
import Logo from "../../assets/image.png"


function Header() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "Our Work", path: "/our-work" },
    { name: "Insights", path: "/insights" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            alt="TRIONCE Logo"
            className="h-12 w-33 rounded-3xl object-contain"
            src={Logo}
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `relative py-2 text-base transition-colors duration-400
                after:content-[''] after:absolute after:left-0 after:-bottom-1
                after:h-0.5 after:bg-blue-600 after:transition-all after:duration-400
                ${
                  isActive
                    ? "text-blue-600 font-semibold after:w-full"
                    : "text-slate-500 hover:text-blue-600 after:w-0 hover:after:w-full"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-5 shrink-0">
          <button
            type="button"
            className="hidden sm:flex items-center gap-2 text-slate-500"
          >
            EN
            <span className="material-symbols-outlined">
              expand_more
            </span>
          </button>

          {/* Contact Button */}
          <Link
            to="/contact"
            className="px-5 py-3 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300"
          >
            Contact Us
          </Link>

          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="material-symbols-outlined text-white">
              person
            </span>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
