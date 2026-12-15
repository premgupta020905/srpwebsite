import { useEffect } from "react";
import { Link } from "react-router-dom";

function About() {
  useEffect(() => {
    const pageTitle =
      "About TRIONCE | Digital Solutions & Web Development Company";

    const pageDescription =
      "Learn about TRIONCE, a digital solutions company offering website development, custom software, AI automation and digital growth services for businesses.";

    document.title = pageTitle;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Basic SEO
    setMeta("name", "description", pageDescription);
    setMeta("name", "robots", "index, follow");

    // Open Graph
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", pageDescription);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", "https://trionce.in/about");
    setMeta("property", "og:site_name", "TRIONCE");

    // Twitter
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", pageDescription);

    // Canonical URL
    let canonical = document.head.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", "https://trionce.in/about");
  }, []);

  const pillars = [
    {
      number: "01",
      icon: "code",
      title: "Thoughtful Engineering",
      description:
        "We focus on practical, maintainable technology that supports your goals and can evolve as your business grows.",
    },
    {
      number: "02",
      icon: "design_services",
      title: "Human-Centred Design",
      description:
        "We shape clear, accessible digital experiences around the people who use your website, product or service.",
    },
    {
      number: "03",
      icon: "insights",
      title: "Purposeful Growth",
      description:
        "We connect technology and digital strategy to meaningful business needs, not features for the sake of features.",
    },
  ];

  const principles = [
    {
      number: "01",
      icon: "visibility",
      title: "Clear Communication",
      description:
        "Straightforward conversations, shared expectations and project updates at every important stage.",
    },
    {
      number: "02",
      icon: "handshake",
      title: "Collaborative Approach",
      description:
        "We work with you to understand your requirements, priorities and the people your solution needs to serve.",
    },
    {
      number: "03",
      icon: "tune",
      title: "Solutions That Fit",
      description:
        "Recommendations are shaped around your actual needs, timeline and available budget.",
    },
    {
      number: "04",
      icon: "support_agent",
      title: "Support Beyond Launch",
      description:
        "A launch is a milestone, not the end. We can help plan improvements and ongoing support as needs change.",
    },
  ];

  const capabilities = [
    {
      icon: "language",
      title: "Web Development",
      description:
        "Business websites, landing pages and web applications designed for usability and performance.",
    },
    {
      icon: "developer_board",
      title: "Custom Software",
      description:
        "Purpose-built tools and business systems that support your team's workflows.",
    },
    {
      icon: "smart_toy",
      title: "AI & Automation",
      description:
        "Practical automation ideas to reduce repetitive work and improve everyday processes.",
    },
    {
      icon: "campaign",
      title: "Digital Growth",
      description:
        "Digital marketing, search visibility and creative support to strengthen your online presence.",
    },
  ];

  return (
    <main className="w-full pt-20 bg-surface">
      <div className="flex flex-col w-full bg-surface-container-lowest text-on-surface">
        {/* Hero */}
        <section className="relative w-full overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[68rem] h-[32rem] bg-linear-to-b from-surface-variant/40 via-surface-container/20 to-transparent blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-16">
            <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-surface-container text-primary font-label-sm text-label-sm tracking-widest uppercase mb-6 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                About TRIONCE
              </div>

              <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface tracking-tight mb-6">
                A Smarter Way to Build Your <br></br>
                <span className="text-blue-500 font-semibold">
                  Digital Presence.
                </span>
              </h1>

              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed mb-8">
                TRIONCE brings web development, custom software, AI automation
                and digital growth services together. We help businesses turn
                ideas and everyday challenges into useful digital solutions.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-all"
                  to="/services"
                >
                  Explore Our Services
                  <span className="material-symbols-outlined text-body-lg">
                    arrow_forward
                  </span>
                </Link>

                <a
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-variant transition-all"
                  href="#story"
                >
                  Our Approach
                </a>
              </div>

              <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left">
                <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/40">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    web
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mt-3">
                    Digital Experiences
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Websites and web applications built around your audience.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/40">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    settings_suggest
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mt-3">
                    Smarter Workflows
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Software and automation for everyday business needs.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/40">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    public
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mt-3">
                    Flexible Collaboration
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Working remotely with businesses in India and beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section
          className="w-full bg-surface-container-lowest py-16 lg:py-24"
          id="story"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase tracking-wider">
                  <span className="material-symbols-outlined text-body-lg">
                    lightbulb
                  </span>
                  Why TRIONCE
                </div>

                <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  Your Business Goals Deserve the Right Digital Partner.
                </h2>

                <div className="space-y-4 font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  <p>
                    Building a strong digital presence can involve many moving
                    parts: a website, business tools, customer communication,
                    automation and ongoing improvements.
                  </p>
                  <p>
                    Managing these needs separately can make it harder to keep
                    everything consistent. TRIONCE aims to bring the right
                    digital services together through one collaborative
                    approach.
                  </p>
                  <p>
                    We start by understanding the problem, discuss practical
                    options and work towards a solution that fits your
                    requirements.
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-surface-container flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-primary text-on-primary shrink-0">
                    <span className="material-symbols-outlined text-2xl">
                      check_circle
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">
                      One Connected Approach
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      From the first discussion to delivery and future
                      improvements, we keep your goals at the centre of the
                      process.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative p-7 lg:p-10 rounded-xl bg-surface-container-low shadow-md overflow-hidden">
                  <div className="absolute -right-8 -bottom-8 w-56 h-56 rounded-full bg-secondary-fixed/30 blur-2xl pointer-events-none" />
                  <div className="relative">
                    <div className="flex items-center justify-between pb-6 mb-6 border-b border-surface-container-high">
                      <div>
                        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                          What guides us
                        </span>
                        <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
                          The TRIONCE Approach
                        </h3>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-2xl">
                          account_tree
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      {pillars.map((pillar) => (
                        <div
                          key={pillar.number}
                          className="p-5 rounded-lg bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex items-start gap-4"
                        >
                          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0 font-headline-sm font-bold">
                            {pillar.number}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="material-symbols-outlined text-primary">
                                {pillar.icon}
                              </span>
                              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                                {pillar.title}
                              </h3>
                            </div>
                            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                              {pillar.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="w-full bg-surface-container-low py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">
                  Our Principles
                </span>
                <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-2">
                  The Way We Work
                </h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                A practical, transparent and collaborative approach to
                delivering digital work that matters to your business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {principles.map((item) => (
                <article
                  key={item.number}
                  className="p-7 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-6">
                    <span className="material-symbols-outlined text-2xl">
                      {item.icon}
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-outline font-semibold">
                    {item.number}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mt-2 mb-3">
                    {item.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="w-full bg-surface-container-lowest py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-12">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">
                What We Do
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-2">
                Digital Services to Help Your Business Move Forward
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-4">
                Explore the core capabilities TRIONCE brings together for
                businesses at different stages of their digital journey.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((item) => (
                <article
                  key={item.title}
                  className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary mb-5">
                    <span className="material-symbols-outlined text-2xl">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-primary font-label-lg text-label-lg hover:gap-3 transition-all"
              >
                View all services
                <span className="material-symbols-outlined text-body-lg">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Collaboration */}
        <section className="w-full bg-surface-container py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">
                  Where We Work
                </span>
                <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-2">
                  Working With Businesses in India and Beyond.
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-4">
                  TRIONCE is focused on serving businesses through flexible
                  remote collaboration. We work towards clear communication,
                  shared project expectations and digital delivery across
                  locations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    location_on
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mt-3">
                    India
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                    Working with startups, small businesses and growing
                    organisations.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    public
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mt-3">
                    International
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                    Open to remote projects and collaboration with clients
                    across markets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full bg-primary text-on-primary py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-primary to-primary-container opacity-95" />
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-on-primary/10 text-on-primary font-label-sm text-label-sm uppercase tracking-widest mb-6">
              Let’s build something useful
            </div>

            <h2 className="font-display-lg text-headline-lg lg:text-display-lg font-bold tracking-tight text-on-primary max-w-3xl leading-tight">
              Have an Idea or a Business Challenge?
            </h2>

            <p className="font-body-lg text-body-lg text-primary-fixed max-w-2xl mt-6 leading-relaxed">
              Tell us what you are working on. We’ll discuss your goals and
              explore a practical digital solution together.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                className="px-7 py-4 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-lg hover:bg-surface hover:scale-[1.02] transition-all inline-flex items-center gap-2 font-semibold"
                to="/contact"
              >
                Start a Conversation
                <span className="material-symbols-outlined text-body-lg">
                  arrow_forward
                </span>
              </Link>

              <Link
                className="px-7 py-4 rounded-lg bg-primary-container/80 text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all"
                to="/our-work"
              >
                Explore Our Work
              </Link>
            </div>

            <p className="mt-8 text-sm text-primary-fixed/90">
              Clear communication · Practical solutions · Collaborative delivery
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;
