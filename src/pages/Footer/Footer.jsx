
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
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-xl pb-space-xl border-b border-outline-variant">

          {/* Brand Section */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <Link to="/" className="flex items-center gap-space-sm">
              <img
                src={Logo}
                alt="TRIONCE Logo"
                className="h-12 w-30 rounded-3xl object-contain"
              />
            </Link>

            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
              One Partner. Every Digital Solution.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-space-sm pt-space-xs">
              <a
                aria-label="Website"
                href="https://trionce.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg">
                  public
                </span>
              </a>

              <a
                aria-label="Share"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg">
                  share
                </span>
              </a>

              <a
                aria-label="Email"
                href="mailto:info@trionce.com"
                className="w-9 h-9 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg">
                  mail
                </span>
              </a>

              <a
                aria-label="Chat"
                href="/contact"
                className="w-9 h-9 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg">
                  chat
                </span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-label-sm text-label-sm uppercase text-on-surface mb-space-md">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-space-sm">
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
            <h3 className="font-label-sm text-label-sm uppercase text-on-surface mb-space-md">
              Services
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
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

        {/* Copyright & Legal Links */}
        <div className="pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md">

          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © 2026 TRIONCE. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-space-lg">
            <Link
              to="/privacy-policy"
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/cookie-policy"
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Cookie Policy
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
