import Logo from "../../assets/image.png";
import { Link } from "react-router-dom";

function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "Our Work", path: "/our-work" },
    { name: "Insights", path: "/insights" },
    { name: "Contact Us", path: "/contact" },
  ];

  const services = [
    "Web Development",
    "Mobile Apps",
    "Custom Software",
    "AI Automation",
    "Digital Marketing",
    "Branding & Design",
    "IT & Cloud",
    "Consulting",
  ];

  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-outline-variant">
          {/* Brand */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <Link to="/" className="inline-flex items-center" aria-label="TRIONCE home">
              <img
                src={Logo}
                alt="TRIONCE"
                className="h-12 w-30 rounded-3xl object-contain"
              />
            </Link>

            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
              One Partner. Every Digital Solution.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                aria-label="Visit TRIONCE website"
                href="https://trionce.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">public</span>
              </a>
              <a
                aria-label="Email TRIONCE"
                href="mailto:trionce.in@gmail.com"
                className="w-10 h-10 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">mail</span>
              </a>
              <Link
                aria-label="Contact TRIONCE"
                to="/contact"
                className="w-10 h-10 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chat</span>
              </Link>
            </div>

            <a
              href="mailto:trionce.in@gmail.com"
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors break-all"
            >
              trionce.in@gmail.com
            </a>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="font-label-sm text-label-sm uppercase text-on-surface mb-5">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-5">
            <h3 className="font-label-sm text-label-sm uppercase text-on-surface mb-5">
              Services
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © {new Date().getFullYear()} TRIONCE. All rights reserved.
          </p>
          <Link
            to="/contact"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
