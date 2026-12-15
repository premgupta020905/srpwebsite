import { useEffect } from "react";
import { Link } from "react-router-dom";
function Services() {
  useEffect(() => {
    const pageTitle =
      "Web Development, AI Automation & Digital Services | TRIONCE";

    const pageDescription =
      "Explore TRIONCE services including website development, web applications, mobile apps, custom software, AI automation, digital marketing, UI/UX design and cloud solutions.";

    document.title = pageTitle;

    const setMeta = (name, content, attribute = "name") => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Basic SEO
    setMeta("description", pageDescription);
    setMeta("robots", "index, follow");

    // Open Graph
    setMeta("og:title", pageTitle, "property");
    setMeta("og:description", pageDescription, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:url", "https://trionce.in/services", "property");
    setMeta("og:site_name", "TRIONCE", "property");

    // Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", pageDescription);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", "https://trionce.in/services");
  }, []);

  return (
    <>
      <main className="w-full pt-7 bg-surface">
        <div className="flex flex-col w-full">
          <div className="relative w-full overflow-hidden">
            <div className="absolute -top-40 right-1/4 w-150 h-150 bg-secondary-fixed/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>
            <div className="absolute -top-20 left-10 w-112.5 h-112.5 bg-primary-fixed/40 rounded-full blur-[120px] pointer-events-none -z-10"></div>

            <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-20 lg:pt-16 lg:pb-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 flex flex-col items-start">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low text-primary font-label-sm text-label-sm mb-6 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    DIGITAL SERVICES BY TRIONCE
                  </div>
                  <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface mb-6 tracking-tight">
                    Digital Services for{" "}
                    <span className="text-blue-500 font-semibold">
                      Growing Businesses
                    </span>{" "}
                    in India and Beyond.
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-8 leading-relaxed">
                    From business websites and web applications to custom
                    software, AI-powered workflows and digital marketing,
                    TRIONCE helps businesses build, improve and grow their
                    digital presence.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 mb-10">
                    <Link
                      className="px-6 py-3.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-all shadow-md hover:shadow-lg flex items-center gap-2 group"
                      to="/contact"
                    >
                      <span>Discuss Your Project</span>
                      <span className="material-symbols-outlined text-body-lg group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </Link>
                    <a
                      className="px-6 py-3.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface font-label-lg text-label-lg transition-all shadow-sm"
                      href="#capabilities-grid"
                    >
                      Explore Our Services
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-outline-variant/30 w-full">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm shadow-sm">
                      <span className="material-symbols-outlined text-primary text-[16px]">
                        bolt
                      </span>
                      Collaborative Project Planning
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm shadow-sm">
                      <span className="material-symbols-outlined text-primary text-[16px]">
                        cloud_done
                      </span>
                      Modern Technology
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm shadow-sm">
                      <span className="material-symbols-outlined text-primary text-[16px]">
                        verified_user
                      </span>
                      Security-Minded Development
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm shadow-sm">
                      <span className="material-symbols-outlined text-primary text-[16px]">
                        groups
                      </span>
                      One Connected Digital Partner
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 relative">
                  <div className="relative w-full rounded-2xl bg-surface-container-lowest p-6 shadow-xl overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-tr from-surface-container-low/60 via-transparent to-surface-tint/5 pointer-events-none"></div>
                    <div className="relative w-full h-95 rounded-xl overflow-hidden flex items-center justify-center bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover rounded-xl"
                        alt="Digital services concept showing a laptop and visual elements representing web development, AI automation and cloud technology."
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzzGPKsdftXXsaFdWqICXvPNmFJvyFICcGIODTwaSv1H60t8FAX3oJzFbrK76nQg5-yFJcIFjS4_-ztRls_CkhyNRRLLn9c_y_tyJoCimAu2IqWxpvnCgC7eQwBbyopHTY2flCcWSfQ10vkHXspeRM-ETMJm-oXK5vvTMJRrNqtWe2BG11V6rB24GkIxWkUMDdGz-VUigvSv-WgEfyEWs7Cgjs9syfoNrQcvKXFRk"
                      />

                      <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3.5 py-2 rounded-lg shadow-md flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                        <div>
                          <div className="font-label-sm text-label-sm text-on-surface">
                            Global Architecture
                          </div>
                          <div className="text-[11px] font-body-sm text-on-surface-variant leading-none">
                            Built Around Your Needs
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2.5 rounded-lg shadow-md flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          speed
                        </span>
                        <div>
                          <div className="font-label-sm text-label-sm text-on-surface">
                            &lt;85ms Edge Latency
                          </div>
                          <div className="text-[11px] font-body-sm text-on-surface-variant leading-none">
                            Thoughtful Technical Delivery
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                      <div className="p-3 rounded-lg bg-surface-container-low">
                        <div className="font-headline-sm text-headline-sm text-primary">
                          08
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">
                          Service Areas
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-surface-container-low">
                        <div className="font-headline-sm text-headline-sm text-primary">
                          01
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">
                          Connected Partner
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-surface-container-low">
                        <div className="font-headline-sm text-headline-sm text-primary">
                          End-to-End
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">
                          Project Support
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <section
            className="w-full bg-surface-container-low/60 py-20 lg:py-28"
            id="capabilities-grid"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="max-w-3xl mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-container text-primary font-label-sm text-label-sm mb-3">
                  CORE CAPABILITIES
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-4">
                  Digital Services to Build, Improve and Grow Your Business
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Explore our eight specialized practice areas. Each practice
                  functions as an independent unit or as part of a synchronized
                  digital program.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        01 / WEB
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          web
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      Web Development &amp; Digital Experiences
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      Full-stack headless CMS architectures, ultra-performant
                      Jamstack applications, and interactive web portals built
                      for high concurrency.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Next.js &amp; React Enterprise Ecosystem</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Headless Commerce (Shopify Plus, Custom)</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>
                          Performance and accessibility best practices
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Next.js
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        TypeScript
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        GraphQL
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        02 / MOBILE
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          smartphone
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      Mobile App Development
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      Consumer and enterprise-grade iOS &amp; Android solutions
                      delivering fluid 60fps experiences with offline-first
                      synchronization.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Native Swift &amp; Kotlin Engineering</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Cross-Platform Flutter &amp; React Native</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>App release and deployment support</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Flutter
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Swift
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Kotlin
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        03 / ENTERPRISE
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          hub
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      Custom Software &amp; Enterprise ERP/CRM
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      Architecting bespoke operational cores, decomposing legacy
                      monoliths, and constructing resilient API gateways for
                      unified systems.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>
                          Microservices &amp; Event-Driven Architecture
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Legacy Modernization &amp; Migration</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Custom Executive KPI Dashboards</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Golang
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        PostgreSQL
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Kafka
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        04 / INTELLIGENCE
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          smart_toy
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      AI &amp; Business Automation
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      Transforming complex corporate operations through
                      fine-tuned LLM agents, robotic process automation, and
                      cognitive data pipelines.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Enterprise RAG &amp; Custom LLM Integration</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Document &amp; Workflow RPA Automation</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Real-Time Predictive Analytics Models</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Python
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        LangChain
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        OpenAI API
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        05 / GROWTH
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          trending_up
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      Digital Marketing &amp; Performance
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      Data-backed client acquisition engines combining
                      programmatic SEO, paid performance media, and behavioral
                      conversion optimization.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>
                          High-Intent B2B SEO &amp; Technical Auditing
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Paid Search &amp; Omnichannel Media</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Multi-Touch Attribution Analytics</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        GA4
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Looker
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Semrush
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        06 / PRODUCT
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          palette
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      Branding &amp; UI/UX Product Design
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      Architectural design systems, behavioral user research,
                      and tactile product interfaces engineered to reduce
                      cognitive friction.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Figma Enterprise Design Systems</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>End-to-End User Journey Prototyping</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Brand Identity &amp; Corporate Guidelines</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Figma
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Tokens
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        UserTesting
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        07 / CLOUD
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          cloud
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      IT &amp; Cloud Infrastructure
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      DevSecOps automation, cloud governance across
                      AWS/GCP/Azure, container orchestration, and disaster
                      recovery architectures.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Kubernetes / Docker Orchestration</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Terraform Infrastructure as Code (IaC)</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Automated CI/CD Multi-Region Pipelines</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        AWS
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Kubernetes
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Terraform
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-label-sm text-primary font-bold tracking-wider">
                        08 / ADVISORY
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary text-primary group-hover:text-on-primary transition-colors flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-sm">
                          psychology
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">
                      Technology Consulting &amp; Advisory
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                      Fractional executive leadership, rigorous codebase audits,
                      cybersecurity assessments, and End-to-End/365
                      mission-critical support agreements.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>
                          Fractional CTO &amp; Enterprise Architecture
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>
                          Codebase Due Diligence &amp; Security Audits
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check_circle
                        </span>
                        <span>Support options based on project needs</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/30">
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        CTO Advisory
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        Security
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container-low font-label-sm text-[11px] text-on-surface-variant">
                        SLA End-to-End
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-container-low text-primary font-label-sm text-label-sm mb-3">
                COLLABORATION FRAMEWORKS
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-4">
                Engagement Models Built for Predictability &amp; Velocity
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Every enterprise operates uniquely. Choose the delivery
                structure that aligns seamlessly with your internal governance
                and velocity goals.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
                <div>
                  <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-6">
                    <span className="material-symbols-outlined text-[24px]">
                      developer_board
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                    Dedicated Tech Pods
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                    Self-sufficient cross-functional teams including Senior
                    Engineers, Tech Lead, Product Manager, and QA Engineers
                    dedicated exclusively to your roadmap.
                  </p>
                  <div className="p-4 rounded-lg bg-surface-container-low mb-6">
                    <div className="font-label-sm text-label-sm text-primary uppercase mb-1">
                      Ideal Scenario
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface">
                      Long-term product engineering, multi-quarter platform
                      overhauls, or greenfield venture builds.
                    </div>
                  </div>
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Autonomous sprint cadence with CI/CD delivery
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Weekly governance &amp; executive steering
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Team size can be discussed as project needs evolve
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <a
                    className="w-full py-3 rounded-lg bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary font-label-lg text-label-lg transition-colors text-center block"
                    href="#discovery-matrix"
                  >
                    Assemble Dedicated Pod
                  </a>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-xl transition-all duration-300 flex flex-col justify-between relative ring-2 ring-primary/20">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-3 py-1 rounded-full font-label-sm text-[11px] uppercase tracking-wider">
                  Most Popular for Digital Projects
                </div>
                <div>
                  <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center mb-6 shadow-md">
                    <span className="material-symbols-outlined text-[24px]">
                      flag
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                    Milestone Delivery
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                    Fixed budget, clearly scoped architecture blueprints, and
                    milestone-linked payment releases for predictable
                    risk-managed delivery.
                  </p>
                  <div className="p-4 rounded-lg bg-surface-container-low mb-6">
                    <div className="font-label-sm text-label-sm text-primary uppercase mb-1">
                      Ideal Scenario
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface">
                      MVP validation, full website rebuilds, migration projects,
                      and specific software integrations.
                    </div>
                  </div>
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Guaranteed project delivery timelines &amp; cost
                        certainty
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Deliverable sign-offs tied to acceptance criteria
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Post-launch support options agreed for each project
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <a
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors text-center block shadow-md"
                    href="#discovery-matrix"
                  >
                    Request Milestone Scope
                  </a>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full pointer-events-none"></div>
                <div>
                  <div className="w-12 h-12 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary mb-6">
                    <span className="material-symbols-outlined text-[24px]">
                      group_add
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                    Staff Augmentation
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                    Seamlessly plug experienced software and design
                    professionals, cloud architects, and designers straight into
                    your internal engineering teams.
                  </p>
                  <div className="p-4 rounded-lg bg-surface-container-low mb-6">
                    <div className="font-label-sm text-label-sm text-primary uppercase mb-1">
                      Ideal Scenario
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface">
                      Expanding internal engineering capacity, closing
                      specialized technical skill gaps quickly.
                    </div>
                  </div>
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Discuss team availability and onboarding timelines
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Aligned directly to your time zone &amp; Jira workflows
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-primary text-body-lg mt-0.5">
                        verified
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Zero recruitment overhead or long-term liability
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <a
                    className="w-full py-3 rounded-lg bg-surface-container-low hover:bg-secondary hover:text-on-secondary text-secondary font-label-lg text-label-lg transition-colors text-center block"
                    href="#discovery-matrix"
                  >
                    Scale Engineering Team
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-surface-container-low/70 py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-container text-primary font-label-sm text-label-sm mb-3">
                    TECHNICAL ARSENAL
                  </div>
                  <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                    Modern, Resilient Tech Stack
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                  We intentionally build on battle-tested frameworks, cloud
                  infrastructure, and modern AI toolchains that ensure zero
                  technological lock-in.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-primary font-label-sm text-label-sm uppercase tracking-wide">
                    <span className="material-symbols-outlined text-body-lg">
                      terminal
                    </span>
                    Frontend &amp; UI
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>React / Next.js</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        v14+
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>TypeScript</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Strict
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Tailwind CSS</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Engine
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Vue / Nuxt</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Client
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-primary font-label-sm text-label-sm uppercase tracking-wide">
                    <span className="material-symbols-outlined text-body-lg">
                      dns
                    </span>
                    Backend Systems
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Node.js / Nest</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        LTS
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Python / FastAPI</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Async
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Golang</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        High-QPS
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>PostgreSQL / Redis</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Clustered
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-primary font-label-sm text-label-sm uppercase tracking-wide">
                    <span className="material-symbols-outlined text-body-lg">
                      cloud_sync
                    </span>
                    Cloud &amp; DevOps
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Amazon AWS</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Certified
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Docker &amp; K8s</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        GitOps
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Terraform</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        IaC
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Google Cloud</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        BigQuery
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-primary font-label-sm text-label-sm uppercase tracking-wide">
                    <span className="material-symbols-outlined text-body-lg">
                      psychology_alt
                    </span>
                    AI &amp; Data
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>OpenAI / Claude</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        RAG
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>LangChain &amp; Llama</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Agents
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Pinecone / pgvector</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Embeds
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>PyTorch</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Fine-tune
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-primary font-label-sm text-label-sm uppercase tracking-wide">
                    <span className="material-symbols-outlined text-body-lg">
                      phone_iphone
                    </span>
                    Mobile Engines
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Flutter</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        60fps
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>React Native</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Expo
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Swift &amp; SwiftUI</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        iOS
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                      <span>Kotlin Compose</span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        Android
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
            <div className="max-w-3xl mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-container-low text-primary font-label-sm text-label-sm mb-3">
                METHODOLOGY
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-4">
                Our Six-Phase Engineering Lifecycle
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Strict rigor from initial codebase discovery through continuous
                production monitoring. No black boxes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative">
              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm relative group">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center mb-4">
                  01
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                  Technical Audit
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Deep-dive analysis into legacy codebases, API dependencies,
                  data flows, and infrastructure vulnerabilities.
                </p>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm relative group">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center mb-4">
                  02
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                  Architecture
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Detailed system schemas, database modeling, cloud topologies,
                  and UX design prototypes signed off before code.
                </p>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm relative group">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center mb-4">
                  03
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                  Agile Sprints
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Bi-weekly deliverables with staging environment demos,
                  automated branch testing, and transparent progress reports.
                </p>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm relative group">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center mb-4">
                  04
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                  QA &amp; Security
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Automated regression suites, load testing for high
                  concurrency, and security checks informed by project
                  requirements.
                </p>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm relative group">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center mb-4">
                  05
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                  Rollout
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Blue-green zero-downtime production deployment, DNS cutovers,
                  and telemetry logging activation.
                </p>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm relative group">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center mb-4">
                  06
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                  Optimization
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  End-to-End SLA monitoring, continuous conversion optimization,
                  and proactive performance enhancement.
                </p>
              </div>
            </div>
          </section>

          <section
            className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-24"
            id="discovery-matrix"
          >
            <div className="relative rounded-2xl bg-linear-to-br from-primary-container via-primary to-inverse-surface text-on-primary p-8 lg:p-14 overflow-hidden shadow-2xl">
              <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute top-0 right-1/3 w-64 h-64 bg-on-primary-container/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-on-primary/10 text-on-primary-container font-label-sm text-label-sm mb-4">
                    <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                    CONFIDENTIAL ARCHITECTURE SESSION
                  </div>
                  <h2 className="font-display-lg text-headline-lg-mobile lg:text-headline-lg text-on-primary mb-4 leading-tight">
                    Have an Upcoming Digital Initiative? Let’s Architect the
                    Solution.
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-primary-container max-w-xl mb-6">
                    Engage with our Principal Solution Architects for an
                    exploratory 45-minute discovery call. We’ll analyze your
                    stack, roadmap timelines, and scope delivery models under
                    strict mutual NDA.
                  </p>
                  <div className="flex flex-wrap items-center gap-6 text-on-primary-container font-body-sm text-body-sm">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-body-lg text-secondary-container">
                        lock
                      </span>
                      Mutual NDA Standard
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-body-lg text-secondary-container">
                        schedule
                      </span>
                      Direct Architect Access
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-body-lg text-secondary-container">
                        assignment
                      </span>
                      Free Technical Assessment
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-surface-container-lowest text-on-surface p-6 lg:p-8 rounded-xl shadow-xl">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Schedule Discovery Call
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
                    Complete the form below and an Executive Technical Director
                    will reach out as soon as possible.
                  </p>
                  <div className="space-y-4">
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Share your goals, requirements and timeline with our team.
                      We will discuss a suitable approach for your project.
                    </p>
                    <Link
                      to="/contact"
                      className="w-full mt-2 py-3.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors flex items-center justify-center gap-2 shadow-md"
                    >
                      <span>Start a Project Enquiry</span>
                      <span className="material-symbols-outlined text-body-lg">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default Services;
