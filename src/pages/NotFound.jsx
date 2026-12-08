import { useEffect } from "react";
import { Link } from "react-router-dom";

const quickLinks = [
  {
    title: "Services",
    description: "Explore our digital solutions and services.",
    action: "Explore services",
    to: "/services",
    symbol: "cloud_done",
  },
  {
    title: "Our Work",
    description: "Explore selected projects and work.",
    action: "View our work",
    to: "/our-work",
    symbol: "monitoring",
  },
  {
    title: "Insights",
    description: "Explore articles, ideas and useful resources.",
    action: "Read insights",
    to: "/insights",
    symbol: "architecture",
  },
  {
    title: "Contact",
    description: "Get in touch with the TRIONCE team.",
    action: "Contact us",
    to: "/contact",
    symbol: "handshake",
  },
];

function NotFound() {
  useEffect(() => {
    document.title = "404 – Page Not Found | TRIONCE";

    const setMeta = (name, content) => {
      let element = document.head.querySelector(`meta[name="${name}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    setMeta(
      "description",
      "The page you are looking for could not be found. Visit TRIONCE homepage or explore our services."
    );
    setMeta("robots", "noindex, follow");

    // A 404 page should not inherit the homepage canonical URL.
    document.head
      .querySelectorAll('link[rel="canonical"]')
      .forEach((element) => element.remove());
  }, []);

  return (
    <main className="flex min-h-[70vh] flex-col">
      <section className="relative isolate overflow-hidden bg-white py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_center,rgba(15,60,201,0.07),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"
        />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-800">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-500" />
            <span>SYSTEM STATUS // 404 — PAGE NOT FOUND</span>
          </div>

          <div
            aria-hidden="true"
            className="mb-4 select-none bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 bg-clip-text text-[88px] font-extrabold leading-none tracking-tight text-transparent sm:text-[120px] md:text-[148px]"
          >
            404
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            This Page Doesn&apos;t Exist.
          </h1>

          <p className="mb-10 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            The page you&apos;re looking for may have moved, the link may be
            outdated, or the URL might contain a typo. Let&apos;s get you back
            on track.
          </p>

          <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Link
              to="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-800 to-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md sm:w-auto"
            >
              <span>Return to Homepage</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors duration-200 hover:border-blue-700 hover:bg-slate-50 sm:w-auto"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-300 hover:shadow-lg"
              >
                <div>
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-800 transition-colors duration-200 group-hover:bg-blue-700 group-hover:text-white">
                    <span aria-hidden="true">{item.symbol === "cloud_done" ? "☁" : item.symbol === "monitoring" ? "↗" : item.symbol === "architecture" ? "◇" : "↔"}</span>
                  </div>

                  <h2 className="mb-2 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h2>

                  <p className="text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-blue-800">
                  <span>{item.action}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default NotFound;
