import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function Industries() {
  const [activeSector, setActiveSector] = useState("all");

  useEffect(() => {
    const title = "Industries We Serve | Web & Software Solutions – TRIONCE";

    const description =
      "Explore TRIONCE digital solutions for healthcare, fintech, retail, real estate, manufacturing, education, hospitality and startups. Websites, apps and automation.";

    document.title = title;

    const setMeta = (name, content, attribute = "name") => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("robots", "index, follow");

    // Open Graph
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:url", "https://trionce.in/industries", "property");
    setMeta("og:site_name", "TRIONCE", "property");

    // Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", "https://trionce.in/industries");
  }, []);

  return (
    <>
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <section className="relative w-full bg-linear-to-b from-surface-container-low via-surface-bright to-surface overflow-hidden py-16 lg:py-24">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-200 h-100 bg-linear-to-br from-primary-fixed-dim/40 via-secondary-fixed/20 to-transparent blur-3xl pointer-events-none rounded-full"></div>
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-highest/80 shadow-sm text-primary mb-space-lg">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                  Industry-Focused Digital Solutions
                </span>
              </div>

              <h1 className="font-display-lg text-display-lg max-w-4xl text-on-surface tracking-tight leading-tight">
                Architecting Digital Transformation Across{" "}
                <span className="text-blue-500 font-semibold">
                  Industries We Support
                </span>
              </h1>

              <p className="mt-space-lg max-w-3xl font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                TRIONCE explores practical digital solutions for organisations
                across healthcare, fintech, retail, real estate, manufacturing,
                education, hospitality and startups. Depending on your goals,
                this may include websites, web applications, integrations,
                automation and ongoing digital support.
              </p>

              <div className="mt-space-xl grid grid-cols-2 md:grid-cols-4 gap-space-md w-full max-w-4xl">
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">
                  <span className="font-headline-lg text-headline-lg text-primary tracking-tight">
                    8
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">
                    Industries Featured
                  </span>
                </div>
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">
                  <span className="font-headline-lg text-headline-lg text-primary tracking-tight">
                    Custom
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">
                    Project-Based Solutions
                  </span>
                </div>
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">
                  <span className="font-headline-lg text-headline-lg text-primary tracking-tight">
                    Flexible
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">
                    Engagement Models
                  </span>
                </div>
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">
                  <span className="font-headline-lg text-headline-lg text-secondary tracking-tight">
                    End-to-End
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">
                    Digital Capabilities
                  </span>
                </div>
              </div>

              <div className="mt-space-xl w-full max-w-5xl overflow-x-auto pb-2 scrollbar-none flex items-center justify-start md:justify-center gap-2">
                <button
                  className={
                    activeSector === "all"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="all"
                  onClick={() => setActiveSector("all")}
                >
                  All Sectors
                </button>
                <button
                  className={
                    activeSector === "healthcare"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="healthcare"
                  onClick={() => setActiveSector("healthcare")}
                >
                  Healthcare
                </button>
                <button
                  className={
                    activeSector === "fintech"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="fintech"
                  onClick={() => setActiveSector("fintech")}
                >
                  Banking &amp; FinTech
                </button>
                <button
                  className={
                    activeSector === "retail"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="retail"
                  onClick={() => setActiveSector("retail")}
                >
                  Retail &amp; Commerce
                </button>
                <button
                  className={
                    activeSector === "proptech"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="proptech"
                  onClick={() => setActiveSector("proptech")}
                >
                  PropTech
                </button>
                <button
                  className={
                    activeSector === "manufacturing"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="manufacturing"
                  onClick={() => setActiveSector("manufacturing")}
                >
                  Industry 4.0
                </button>
                <button
                  className={
                    activeSector === "edtech"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="edtech"
                  onClick={() => setActiveSector("edtech")}
                >
                  EdTech
                </button>
                <button
                  className={
                    activeSector === "hospitality"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="hospitality"
                  onClick={() => setActiveSector("hospitality")}
                >
                  Travel &amp; Hospitality
                </button>
                <button
                  className={
                    activeSector === "startups"
                      ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0"
                      : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"
                  }
                  data-sector-btn="startups"
                  onClick={() => setActiveSector("startups")}
                >
                  Startups
                </button>
              </div>
            </div>
          </section>

          <section className="w-full py-16 lg:py-24 bg-surface max-w-7xl mx-auto px-6 lg:px-12">
            <div
              className="flex flex-col gap-space-xl"
              id="industry-cards-grid"
            >
              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "healthcare" ? "hidden" : ""}`}
                data-sector="healthcare"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Healthcare technology and clinical workspace"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvOwsaIKQqYXj6pa3MSwmjRp6GU0oY-GBH9dpRZekuAHfYOmrDiyuEUR9Yoozk7QVBWtzg82E5CaZ_SjwI7KKmo1ZaEseUleT1c--OXq86BOXOtfMsLjX-rL6oSVDVZumav8QaNSUDZ9MxX1Y8zg3xIQzMIA7fOtr104u4uAVDqgVEGukzMGQqbef4J_pbgrrwpde31sIlUQtc5pZrSkj35EfbBv37rlNeGs-Rzmo"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 01
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        Healthcare &amp; Life Sciences
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          health_and_safety
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Healthcare Websites, Telehealth Platforms &amp;
                          Patient-Facing Applications
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Healthcare organisations may need accessible websites,
                        appointment workflows, patient portals and integrations.
                        Any handling of sensitive health information should be
                        designed around the applicable privacy, security and
                        regulatory requirements.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Bi-directional FHIR / HL7v2 Pipelines
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Encrypted WebRTC Virtual Consultation
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Wearable IoT Telemetry Ingestion
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              HL7 FHIR
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              DICOM
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              AWS HealthLake
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Security-Focused Architecture
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          trending_up
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          Digital Patient Journeys &amp; Connected Workflows
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore Clinical Framework{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "fintech" ? "hidden" : ""}`}
                data-sector="fintech"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Financial technology and banking data workspace"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ0YPN92ZXjSsL_usdJLVqG7ocCl0eWjt6DhDk2_RSWwFEer_fKjIiIFGb5a41ZdSJv_wR395zZzmO0qPzOF3W6fJGzXbpITSxISdgFpSqZVMgI0QLOSLsE6jtSBhpEXs7v73QxCWOQX3FqScK_wvYz0wJ5qYj4sd-uya-KfjTzJRkJ497OuYmKo_c3autourltbEJpkbXUw0UFsuPo2z0HLlzJpGliAGw77Qn6zI"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 02
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        Banking &amp; FinTech
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          account_balance
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Core Banking, Real-time Fraud Detection &amp; Open
                          Banking APIs
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Fintech projects can involve payment experiences,
                        account dashboards, secure API integrations and workflow
                        automation. Payment and financial-data requirements
                        should be assessed for each product before
                        implementation.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Double-entry Distributed Ledgers
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Autonomous Anti-Money Laundering
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Open Banking PSD2 APIs
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              ISO 20022
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Apache Kafka
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Golang
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Payment-Security Requirements
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          bolt
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          Payment Experiences &amp; Financial Workflows
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore FinTech Rails{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "retail" ? "hidden" : ""}`}
                data-sector="retail"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Retail fulfilment and e-commerce operations"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK66OP2xUN67MxD7MzE-6OSi_YYNfVCMkHF65YJQlQtdeP4Qt_fDGwYPqP_j-3OBVhN5c5yqS0JQWoaEUMe199V9EafE41dYA_hCEx_Lo_mf4vo_VYVxju4BlKKSLWYF05xTicfHkkS2876iTVheyWR72zBpSkmmKi21yi9ZBm63cdMYn0ECnAkvTv0BQcmRIbjLs0PdOZP2ARiAJZWFRt-n4oAMI61Q_Ix9tTeDA"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 03
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        Retail &amp; E-Commerce
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          shopping_cart
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Headless Commerce, Dynamic Personalization &amp;
                          Unified Inventory
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Deploying composable commerce storefronts with instant
                        edge caching, centralized omnichannel order routing,
                        dynamic multi-currency cart orchestration, and
                        high-concurrency flash sale resilience.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Composable Commercetools &amp; Shopify
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Sub-second Edge Storefronts (Next.js)
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Real-time Warehouse POS Sync
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Next.js Edge
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              GraphQL
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Algolia AI
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Redis Cluster
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          verified
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          E-commerce Experiences &amp; Inventory Workflows
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore Commerce Stack{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "proptech" ? "hidden" : ""}`}
                data-sector="proptech"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Modern real estate and smart building architecture"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbr9_s1onGEqdUkQR_maG5AP9ZEzCadrz7Iad3tq4D6W_VI2ft53PVNDCyy4uSOsh_Krtt088QdZPC2mhr27U-kIBwYRjGrRHaEbE3kxJ6Nr5ri9ISNgb_QqKihqFX9jOTT_UVWBKUZlnsgr1X6vDF0iQKMgivt8ML4AuhNS0InFlXXgYWJGx4JU5aUGXFyocyOtAZMMx0Zi3IWvpCPfqrYeaXJSUm_-i6ChIYECE"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 04
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        Real Estate &amp; PropTech
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          apartment
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Smart Building IoT, Automated Lease Portals &amp; 3D
                          Spatial Tours
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Transforming commercial and multi-family real estate
                        with digital twin spatial engines, automated tenant
                        experience hubs, dynamic rent collection algorithms, and
                        integrated building management sensors.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              WebGL 3D Interactive Floorplans
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Smart Access Control &amp; HVAC IoT
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Automated KYC/Credit Check Flows
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Three.js
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              PostgreSQL / GIS
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              MQTT Protocol
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Mapbox GL
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          speed
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          Property Portals &amp; Building Workflows
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore PropTech Suite{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "manufacturing" ? "hidden" : ""}`}
                data-sector="manufacturing"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Automated manufacturing and industrial technology"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNUtNOVQsWcbvSlmoQBIx1CyHvua3DKlhnwXN93B6SbAL_Jy1CT-REwQ6EhWHEKbt1cHfgL0OvybIPLL-Zn52wP5TNiwm7NE_p1--F-t8nAxIFUvpOKf47WDA-JhB2wPB0uW7nBcnRRe4UqXqK3wz4Jd5jYG21MKN7QO2rQWpbLlryfWcoa9aTl8YhSxuVNeKekB17P9D937dE0qDkEVJqWBCYBngNKThmeJ40ZGo"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 05
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        Manufacturing &amp; Industry 4.0
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          precision_manufacturing
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Industrial IoT Telemetry, Predictive Maintenance &amp;
                          MES Modernization
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Connecting legacy shop-floor SCADA protocols with modern
                        cloud data lakes. Implementing predictive anomaly
                        detection, computer vision defect inspection, and
                        enterprise supply chain observability.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Edge AI Anomaly Detection
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              OPC UA / Modbus to Cloud Bridges
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Automated Computer Vision QA
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Azure IoT Edge
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              OPC-UA
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              PyTorch
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              TimescaleDB
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          build_circle
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          Connected Operations &amp; Process Visibility
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore Industry 4.0{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "edtech" ? "hidden" : ""}`}
                data-sector="edtech"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Digital learning environment in an education setting"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCn-lnOR1l6KgWhwrqyyjJykGfA9jivnv5fIt0pagLp2PjcU8d8xGvN08VF_9kOY8_gVSYiG-A-IksNOUczXKzB1pT8vmMaTNTDCw3jazQFm26W6GIdU5roulL5_xW-nfds88f4TNH0Dq0_qrNcV4F9Pe60y_tRrnL6Q2ji8ZPznM_f6aDL07nkJtd-M0fa_XkfNbJc6KuxOFLWZeAQeO90dysXSgrSiIiMYUTVOM"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 06
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        Education &amp; EdTech
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          school
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Adaptive Learning Systems, Synchronous Classrooms
                          &amp; Assessments
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Building accessible, high-bandwidth educational
                        ecosystems featuring automated AI grading, synchronous
                        multi-party WebRTC video, SCORM/LTI standard
                        integrations, and gamified retention frameworks.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              LTI &amp; Canvas LMS API Connectors
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Low-Latency Interactive Whiteboards
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              AI-driven Adaptive Assessment
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              SCORM / xAPI
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              WebRTC
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              FERPA Ready
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              AWS CloudFront
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          group
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          Learning Platforms &amp; Digital Classrooms
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore EdTech Platforms{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "hospitality" ? "hidden" : ""}`}
                data-sector="hospitality"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Modern hotel lobby and hospitality environment"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzmZpa4fY9PrxfLdAGCvy0ralSmJwa03mDFy398huE-cFylkwMOqP3xwp9t3kw_s6aXuimSjaZFyZo9Qw1rKBfA1xCJBMP5AOxLnO0VPPOXkO5jZ7A_XpYNPoHenU4QSnxKHM_j-RuW3pGSsf5O8k2oRdBWq6iTUIY6Dxvm9cQJfXDqLpMImp4ig9hJ_lAd87cC9PEl64qWGZiQyb_ohnQ9Gv2qHVPBPR0wVU04OQ"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 07
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        Hospitality &amp; Travel
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          luggage
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Central Reservation Systems, Contactless Check-In
                          &amp; Loyalty
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Centralizing room inventories, dynamic pricing engines,
                        and airline GDS distributions. Powering frictionless
                        guest journeys via digital keycard mobile applications
                        and omni-channel point-of-sale integrations.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Two-Way Amadeus / Sabre Sync
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Contactless NFC Mobile Room Key
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Tiered Loyalty &amp; Rewards Engine
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              GDS OpenAPIs
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Stripe Terminal
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Node.js Microservices
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Apple Wallet / PassKit
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          flight_takeoff
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          Booking Journeys &amp; Guest Experiences
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore Hospitality Suite{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <article
                className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "startups" ? "hidden" : ""}`}
                data-sector="startups"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt="Startup workspace for product planning and software development"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR-_QZ-cE2USl0pGtUGcHIO7gMxl21HlebUM8OeWnTj15qSGq31maDuDhGSDcKOQAFV1IlvOv1ir7SzmhcTNClmzyG4VxhixmvWHxJnM0E_EoKy8JSyFiVyC7eRucQP2fCiqVnjjJ5QncZLZMWLhkF2gfHKsn6dcQq4zBKOKD4hLQTm7ytJWOTK589ErjCxjuRkmGw9xUMuHpoNxkjF_vi529rW6-SWJScCWHnMII"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
                        Industry 08
                      </span>
                      <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">
                        High-Growth Startups
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-space-xs text-primary mb-space-sm">
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          rocket_launch
                        </span>
                        <span className="font-label-lg text-label-lg">
                          Zero-to-One Rapid MVP Development &amp; Venture
                          Architecture
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        For startups, a focused MVP can help validate an idea
                        and gather early user feedback. Scope, delivery
                        timelines and technology choices are planned around the
                        product goals and available resources.
                      </p>
                      <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Engineered Solutions
                          </span>
                          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              MVP Planning &amp; Development
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Multi-Tenant SaaS Starter Framework
                            </li>
                            <li className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              Investor-Ready Code Diligence Audits
                            </li>
                          </ul>
                        </div>
                        <div className="bg-surface-container-low p-space-md rounded-lg">
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">
                            Tools &amp; Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Next.js 15
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Supabase
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              FastAPI
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
                              Terraform
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-secondary text-[24px]">
                          query_stats
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          MVP Development &amp; Product Foundations
                        </span>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                      >
                        Explore Venture Engine{" "}
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="w-full py-16 lg:py-24 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-space-xl">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
                  Responsible Digital Foundations
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2 tracking-tight">
                  Security, Privacy &amp; Engineering Considerations
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
                  Security, privacy and reliability should be considered from
                  the start of every digital project. The right controls depend
                  on the product, the data it handles and the requirements of
                  the organisation.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
                <div className="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                      <span className="material-symbols-outlined text-headline-md">
                        lock
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Security &amp; Privacy
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
                      Security and privacy requirements are identified according
                      to the project’s data, users and operating region.
                    </p>
                    <ul className="mt-space-md space-y-2 font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          verified_user
                        </span>
                        Security controls selected for project requirements
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          verified_user
                        </span>
                        Access control and data-protection practices
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          verified_user
                        </span>
                        Privacy requirements considered during planning
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          verified_user
                        </span>
                        Sensitive-data handling assessed where relevant
                      </li>
                    </ul>
                  </div>
                  <div className="mt-space-lg pt-space-sm">
                    <span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                      Security Considerations
                    </span>
                  </div>
                </div>

                <div className="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                      <span className="material-symbols-outlined text-headline-md">
                        code
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Engineering Standards
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
                      Clean architecture principles coupled with automated
                      continuous verification in all CI/CD pipelines.
                    </p>
                    <ul className="mt-space-md space-y-2 font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          check_circle
                        </span>
                        OWASP Top 10 Proactive Mitigation
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          check_circle
                        </span>
                        Zero-Trust IAM &amp; Micro-segmentation
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          check_circle
                        </span>
                        Automated Static &amp; Dynamic SAST/DAST
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          check_circle
                        </span>
                        Immutable Infrastructure as Code
                      </li>
                    </ul>
                  </div>
                  <div className="mt-space-lg pt-space-sm">
                    <span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                      Automated Regression Gates
                    </span>
                  </div>
                </div>

                <div className="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                      <span className="material-symbols-outlined text-headline-md">
                        cloud_sync
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Infrastructure SLAs
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
                      Hosting, monitoring, backups and scaling options can be
                      selected to suit the application’s expected usage and
                      availability needs.
                    </p>
                    <ul className="mt-space-md space-y-2 font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          speed
                        </span>
                        Availability requirements defined per project
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          speed
                        </span>
                        Support expectations agreed in the project scope
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          speed
                        </span>
                        Resilience options considered where needed
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-body-lg">
                          speed
                        </span>
                        Backup and recovery needs reviewed during planning
                      </li>
                    </ul>
                  </div>
                  <div className="mt-space-lg pt-space-sm">
                    <span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                      Infrastructure Planning
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full py-16 lg:py-24 bg-surface max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mx-auto text-center">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
                Our Approach
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2 tracking-tight">
                Digital Solutions Shaped Around Your Industry
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                We start by understanding your users, business workflows and
                technical requirements. From there, we can define the right
                website, application, integration or automation scope for your
                organisation.
              </p>
              <div className="mt-space-lg flex flex-wrap justify-center gap-3">
                <Link
                  to="/services"
                  className="px-5 py-3 rounded-lg bg-surface-container text-primary font-label-lg text-label-lg font-semibold hover:bg-surface-container-high transition-colors"
                >
                  Explore Our Services
                </Link>
                <Link
                  to="/contact"
                  className="px-5 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-colors"
                >
                  Discuss Your Project
                </Link>
              </div>
            </div>
          </section>

          <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
            <div className="relative w-full rounded-2xl bg-linear-to-r from-primary via-primary-container to-secondary text-on-primary overflow-hidden p-8 md:p-14 lg:p-16 shadow-xl">
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                <div className="lg:col-span-7 flex flex-col gap-space-md">
                  <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-white/15 backdrop-blur-md w-fit">
                    <span className="material-symbols-outlined text-secondary-fixed text-body-lg">
                      verified
                    </span>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold text-white">
                      Let’s Discuss Your Project
                    </span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-white tracking-tight leading-tight">
                    Ready to Engineer a Domain-Specific Digital Advantage?
                  </h2>
                  <p className="font-body-lg text-body-lg text-white/90 leading-relaxed max-w-2xl">
                    Tell us about your industry, goals and current challenges.
                    TRIONCE can help you explore a practical digital solution
                    and define the next steps.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-lg pt-2 text-white/80 font-body-sm text-body-sm">
                    <span>Websites</span>
                    <span>Web Applications</span>
                    <span>Automation</span>
                    <span>Digital Support</span>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-white rounded-xl p-space-lg text-on-surface shadow-2xl flex flex-col justify-center">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-2">
                    Have a project in mind?
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
                    Share a few details about your business and what you want to
                    build. We’ll use your enquiry to understand the project
                    scope.
                  </p>
                  <Link
                    to="/contact"
                    className="w-full py-3 px-4 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Contact TRIONCE</span>
                    <span className="material-symbols-outlined text-body-lg">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default Industries;
