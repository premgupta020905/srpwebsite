import { useState } from "react";
import { Link } from "react-router-dom";
function Industries() {
  const [activeSector, setActiveSector] = useState("all");

  return (
<>
  
  <main className="w-full pt-20 bg-surface">
    <div className="flex flex-col w-full">


      <section className="relative w-full bg-linear-to-b from-surface-container-low via-surface-bright to-surface overflow-hidden py-16 lg:py-24">


        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-200 h-100 bg-linear-to-br from-primary-fixed-dim/40 via-secondary-fixed/20 to-transparent blur-3xl pointer-events-none rounded-full"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center text-center">


          <div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-highest/80 shadow-sm text-primary mb-space-lg">

            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">Domain-Specific Engineering &amp; Innovation</span>

          </div>

          <h1 className="font-display-lg text-display-lg max-w-4xl text-on-surface tracking-tight leading-tight">

        Architecting Digital Transformation Across
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-primary-container to-secondary">Mission-Critical Sectors</span>

          </h1>

          <p className="mt-space-lg max-w-3xl font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
        From heavily regulated fintech cores and HIPAA-compliant healthcare ecosystems to agile omnichannel retail and high-precision manufacturing, TRIO deploys battle-tested digital infrastructure engineered for compliance, high scale, and continuous velocity.
      </p>

          <div className="mt-space-xl grid grid-cols-2 md:grid-cols-4 gap-space-md w-full max-w-4xl">

            <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">

              <span className="font-headline-lg text-headline-lg text-primary tracking-tight">8+</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">Core Verticals</span>

            </div>
            <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">

              <span className="font-headline-lg text-headline-lg text-primary tracking-tight">100%</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">Regulatory Record</span>

            </div>
            <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">

              <span className="font-headline-lg text-headline-lg text-primary tracking-tight">15+</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">Countries Served</span>

            </div>
            <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center text-center">

              <span className="font-headline-lg text-headline-lg text-secondary tracking-tight">SOC2 / ISO</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">27001 Certified Delivery</span>

            </div>

          </div>

          <div className="mt-space-xl w-full max-w-5xl overflow-x-auto pb-2 scrollbar-none flex items-center justify-start md:justify-center gap-2">

            <button className={activeSector === "all" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="all" onClick={() => setActiveSector("all")}>
          All Sectors
        </button>
            <button className={activeSector === "healthcare" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="healthcare" onClick={() => setActiveSector("healthcare")}>
          Healthcare
        </button>
            <button className={activeSector === "fintech" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="fintech" onClick={() => setActiveSector("fintech")}>
          Banking &amp; FinTech
        </button>
            <button className={activeSector === "retail" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="retail" onClick={() => setActiveSector("retail")}>
          Retail &amp; Commerce
        </button>
            <button className={activeSector === "proptech" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="proptech" onClick={() => setActiveSector("proptech")}>
          PropTech
        </button>
            <button className={activeSector === "manufacturing" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="manufacturing" onClick={() => setActiveSector("manufacturing")}>
          Industry 4.0
        </button>
            <button className={activeSector === "edtech" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="edtech" onClick={() => setActiveSector("edtech")}>
          EdTech
        </button>
            <button className={activeSector === "hospitality" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="hospitality" onClick={() => setActiveSector("hospitality")}>
          Travel &amp; Hospitality
        </button>
            <button className={activeSector === "startups" ? "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-primary text-on-primary transition-all shadow-sm shrink-0" : "px-4 py-2 rounded-lg font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all shrink-0"} data-sector-btn="startups" onClick={() => setActiveSector("startups")}>
          Startups
        </button>

          </div>

        </div>

      </section>

      <section className="w-full py-16 lg:py-24 bg-surface max-w-7xl mx-auto px-6 lg:px-12">

        <div className="flex flex-col gap-space-xl" id="industry-cards-grid">


          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "healthcare" ? "hidden" : ""}`} data-sector="healthcare">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="A modern sterile clinical research lab with high-tech diagnostic monitors displaying telemetry data, a doctor analyzing real-time medical biometrics in a cool blue architectural hospital interior, ultra high detail enterprise healthcare setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvOwsaIKQqYXj6pa3MSwmjRp6GU0oY-GBH9dpRZekuAHfYOmrDiyuEUR9Yoozk7QVBWtzg82E5CaZ_SjwI7KKmo1ZaEseUleT1c--OXq86BOXOtfMsLjX-rL6oSVDVZumav8QaNSUDZ9MxX1Y8zg3xIQzMIA7fOtr104u4uAVDqgVEGukzMGQqbef4J_pbgrrwpde31sIlUQtc5pZrSkj35EfbBv37rlNeGs-Rzmo" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 01</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">Healthcare &amp; Life Sciences</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">health_and_safety</span>
                    <span className="font-label-lg text-label-lg">HIPAA-Compliant Telehealth, EHR/EMR Integration &amp; Medical IoT</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                We engineer interoperable FHIR/HL7 clinical data conduits, remote patient monitoring microservices, and FDA SaMD-ready mobile diagnostics built to endure rigorous regulatory review and prevent critical medical data leakage.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Bi-directional FHIR / HL7v2 Pipelines
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Encrypted WebRTC Virtual Consultation
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Wearable IoT Telemetry Ingestion
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">HL7 FHIR</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">DICOM</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">AWS HealthLake</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">SOC2 Type II</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">trending_up</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">40% Faster Patient Intake | 99.99% Telemetry Uptime</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore Clinical Framework                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "fintech" ? "hidden" : ""}`} data-sector="fintech">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="Futuristic trading floor and financial control room with multiple multi-monitor stations, glowing fintech data visualization streams, high security bank architecture in cobalt blue and silver." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ0YPN92ZXjSsL_usdJLVqG7ocCl0eWjt6DhDk2_RSWwFEer_fKjIiIFGb5a41ZdSJv_wR395zZzmO0qPzOF3W6fJGzXbpITSxISdgFpSqZVMgI0QLOSLsE6jtSBhpEXs7v73QxCWOQX3FqScK_wvYz0wJ5qYj4sd-uya-KfjTzJRkJ497OuYmKo_c3autourltbEJpkbXUw0UFsuPo2z0HLlzJpGliAGw77Qn6zI" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 02</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">Banking &amp; FinTech</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">account_balance</span>
                    <span className="font-label-lg text-label-lg">Core Banking, Real-time Fraud Detection &amp; Open Banking APIs</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Architecting sub-second transaction ledgers, PCI-DSS Level 1 compliant gateway hubs, automated KYC/AML verification, and real-time streaming ML risk scorers that process millions in capital safely.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Double-entry Distributed Ledgers
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Autonomous Anti-Money Laundering
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Open Banking PSD2 APIs
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">ISO 20022</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Apache Kafka</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Golang</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">PCI-DSS L1</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">bolt</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">&lt;12ms Transaction Latency | $2B+ Processed Annually</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore FinTech Rails                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "retail" ? "hidden" : ""}`} data-sector="retail">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="High tech automated omnichannel distribution center with robotic sorters and luminous conveyor lines, clean architectural studio lighting with cool cyan accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK66OP2xUN67MxD7MzE-6OSi_YYNfVCMkHF65YJQlQtdeP4Qt_fDGwYPqP_j-3OBVhN5c5yqS0JQWoaEUMe199V9EafE41dYA_hCEx_Lo_mf4vo_VYVxju4BlKKSLWYF05xTicfHkkS2876iTVheyWR72zBpSkmmKi21yi9ZBm63cdMYn0ECnAkvTv0BQcmRIbjLs0PdOZP2ARiAJZWFRt-n4oAMI61Q_Ix9tTeDA" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 03</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">Retail &amp; E-Commerce</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">shopping_cart</span>
                    <span className="font-label-lg text-label-lg">Headless Commerce, Dynamic Personalization &amp; Unified Inventory</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Deploying composable commerce storefronts with instant edge caching, centralized omnichannel order routing, dynamic multi-currency cart orchestration, and high-concurrency flash sale resilience.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Composable Commercetools &amp; Shopify
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Sub-second Edge Storefronts (Next.js)
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Real-time Warehouse POS Sync
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Next.js Edge</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">GraphQL</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Algolia AI</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Redis Cluster</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">verified</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">3.2x Mobile Conversion Uplift | 99.999% Black Friday Stability</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore Commerce Stack                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "proptech" ? "hidden" : ""}`} data-sector="proptech">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="Architectural smart skyscraper rendering with glowing isometric BIM overlays, digital building twin interface in high resolution daylight blue and clean glass." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbr9_s1onGEqdUkQR_maG5AP9ZEzCadrz7Iad3tq4D6W_VI2ft53PVNDCyy4uSOsh_Krtt088QdZPC2mhr27U-kIBwYRjGrRHaEbE3kxJ6Nr5ri9ISNgb_QqKihqFX9jOTT_UVWBKUZlnsgr1X6vDF0iQKMgivt8ML4AuhNS0InFlXXgYWJGx4JU5aUGXFyocyOtAZMMx0Zi3IWvpCPfqrYeaXJSUm_-i6ChIYECE" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 04</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">Real Estate &amp; PropTech</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">apartment</span>
                    <span className="font-label-lg text-label-lg">Smart Building IoT, Automated Lease Portals &amp; 3D Spatial Tours</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Transforming commercial and multi-family real estate with digital twin spatial engines, automated tenant experience hubs, dynamic rent collection algorithms, and integrated building management sensors.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>WebGL 3D Interactive Floorplans
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Smart Access Control &amp; HVAC IoT
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Automated KYC/Credit Check Flows
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Three.js</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">PostgreSQL / GIS</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">MQTT Protocol</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Mapbox GL</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">speed</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">65% Shorter Leasing Cycles | 150k+ Managed Units</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore PropTech Suite                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "manufacturing" ? "hidden" : ""}`} data-sector="manufacturing">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="Advanced smart manufacturing plant floor with robotic precision arms assembling microelectronics, automated telemetry monitors, crisp lighting in dark metallic and clean blue accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNUtNOVQsWcbvSlmoQBIx1CyHvua3DKlhnwXN93B6SbAL_Jy1CT-REwQ6EhWHEKbt1cHfgL0OvybIPLL-Zn52wP5TNiwm7NE_p1--F-t8nAxIFUvpOKf47WDA-JhB2wPB0uW7nBcnRRe4UqXqK3wz4Jd5jYG21MKN7QO2rQWpbLlryfWcoa9aTl8YhSxuVNeKekB17P9D937dE0qDkEVJqWBCYBngNKThmeJ40ZGo" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 05</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">Manufacturing &amp; Industry 4.0</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">precision_manufacturing</span>
                    <span className="font-label-lg text-label-lg">Industrial IoT Telemetry, Predictive Maintenance &amp; MES Modernization</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Connecting legacy shop-floor SCADA protocols with modern cloud data lakes. Implementing predictive anomaly detection, computer vision defect inspection, and enterprise supply chain observability.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Edge AI Anomaly Detection
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>OPC UA / Modbus to Cloud Bridges
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Automated Computer Vision QA
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Azure IoT Edge</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">OPC-UA</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">PyTorch</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">TimescaleDB</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">build_circle</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">28% Downtime Reduction | 14% OEE Improvement</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore Industry 4.0                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "edtech" ? "hidden" : ""}`} data-sector="edtech">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="University modern collaborative learning amphitheater with digital smart screens showing interactive course graphs, bright natural light, contemporary academic architecture." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCn-lnOR1l6KgWhwrqyyjJykGfA9jivnv5fIt0pagLp2PjcU8d8xGvN08VF_9kOY8_gVSYiG-A-IksNOUczXKzB1pT8vmMaTNTDCw3jazQFm26W6GIdU5roulL5_xW-nfds88f4TNH0Dq0_qrNcV4F9Pe60y_tRrnL6Q2ji8ZPznM_f6aDL07nkJtd-M0fa_XkfNbJc6KuxOFLWZeAQeO90dysXSgrSiIiMYUTVOM" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 06</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">Education &amp; EdTech</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">school</span>
                    <span className="font-label-lg text-label-lg">Adaptive Learning Systems, Synchronous Classrooms &amp; Assessments</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Building accessible, high-bandwidth educational ecosystems featuring automated AI grading, synchronous multi-party WebRTC video, SCORM/LTI standard integrations, and gamified retention frameworks.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>LTI &amp; Canvas LMS API Connectors
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Low-Latency Interactive Whiteboards
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>AI-driven Adaptive Assessment
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">SCORM / xAPI</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">WebRTC</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">FERPA Ready</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">AWS CloudFront</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">group</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">850k+ Active Learners | 94% Course Completion Rate</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore EdTech Platforms                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "hospitality" ? "hidden" : ""}`} data-sector="hospitality">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="High-end luxury modern hotel lobby with automated digital concierge kiosks and ambient architectural lighting, sleek travertine and dark walnut interior styling." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzmZpa4fY9PrxfLdAGCvy0ralSmJwa03mDFy398huE-cFylkwMOqP3xwp9t3kw_s6aXuimSjaZFyZo9Qw1rKBfA1xCJBMP5AOxLnO0VPPOXkO5jZ7A_XpYNPoHenU4QSnxKHM_j-RuW3pGSsf5O8k2oRdBWq6iTUIY6Dxvm9cQJfXDqLpMImp4ig9hJ_lAd87cC9PEl64qWGZiQyb_ohnQ9Gv2qHVPBPR0wVU04OQ" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 07</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">Hospitality &amp; Travel</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">luggage</span>
                    <span className="font-label-lg text-label-lg">Central Reservation Systems, Contactless Check-In &amp; Loyalty</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Centralizing room inventories, dynamic pricing engines, and airline GDS distributions. Powering frictionless guest journeys via digital keycard mobile applications and omni-channel point-of-sale integrations.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Two-Way Amadeus / Sabre Sync
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Contactless NFC Mobile Room Key
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Tiered Loyalty &amp; Rewards Engine
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">GDS OpenAPIs</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Stripe Terminal</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Node.js Microservices</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Apple Wallet / PassKit</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">flight_takeoff</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">42% Direct Booking Growth | Zero Overbooking Errors</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore Hospitality Suite                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

          <article className={`sector-card rounded-xl bg-surface-container-lowest shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${activeSector !== "all" && activeSector !== "startups" ? "hidden" : ""}`} data-sector="startups">

            <div className="grid grid-cols-1 lg:grid-cols-12">

              <div className="lg:col-span-5 relative min-h-75 lg:min-h-full bg-surface-container">

                <img className="w-full h-full object-cover" data-alt="High tech software incubator studio with whiteboard architecture diagrams, modern laptops, dynamic neon glow on exposed concrete walls, high-velocity tech team environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR-_QZ-cE2USl0pGtUGcHIO7gMxl21HlebUM8OeWnTj15qSGq31maDuDhGSDcKOQAFV1IlvOv1ir7SzmhcTNClmzyG4VxhixmvWHxJnM0E_EoKy8JSyFiVyC7eRucQP2fCiqVnjjJ5QncZLZMWLhkF2gfHKsn6dcQq4zBKOKD4hLQTm7ytJWOTK589ErjCxjuRkmGw9xUMuHpoNxkjF_vi529rW6-SWJScCWHnMII" />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex flex-col justify-end p-space-lg text-on-primary">

                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">Specialized Vertical 08</span>
                  <h3 className="font-headline-md text-headline-md font-semibold text-on-primary mt-1">High-Growth Startups</h3>

                </div>

              </div>
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-space-xs text-primary mb-space-sm">

                    <span className="material-symbols-outlined text-primary text-[22px]">rocket_launch</span>
                    <span className="font-label-lg text-label-lg">Zero-to-One Rapid MVP Development &amp; Venture Architecture</span>

                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Accelerating product-market fit with battle-tested tech foundations. We ship enterprise-grade MVPs in 6-8 weeks designed to withstand strict technical due diligence from Tier 1 venture funds.
              </p>
                  <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-md">

                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Engineered Solutions</span>
                      <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">

                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>6-8 Week Production-Grade MVP
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Multi-Tenant SaaS Starter Framework
                        </li>
                        <li className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Investor-Ready Code Diligence Audits
                        </li>

                      </ul>

                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-lg">

                      <span className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Compliance &amp; Stack</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">

                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Next.js 15</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Supabase</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">FastAPI</span>
                        <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">Terraform</span>

                      </div>

                    </div>

                  </div>

                </div>
                <div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-between gap-space-md bg-surface-bright rounded-lg p-space-md">

                  <div className="flex items-center gap-space-sm">

                    <span className="material-symbols-outlined text-secondary text-[24px]">query_stats</span>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">6 Wks Avg. MVP Launch | $85M+ Client Funding Raised</span>

                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#">

                Explore Venture Engine                     <span className="material-symbols-outlined text-[16px]">arrow_forward</span>

                  </a>

                </div>

              </div>

            </div>

          </article>

        </div>

      </section>

      <section className="w-full py-16 lg:py-24 bg-surface-container-low">

        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-space-xl">

            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">Institutional Assurance</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2 tracking-tight">Cross-Industry Governance &amp; Compliance Matrix</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
          Regardless of vertical, every TRIO system is anchored in strict zero-trust controls, automated vulnerability scanning, and verifiable audit trails.
        </p>

          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">


            <div className="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">

              <div>

                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">

                  <span className="material-symbols-outlined text-headline-md">lock</span>

                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Security &amp; Privacy</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              Every production release is vetted against global privacy legislation and independent cybersecurity benchmarks.
            </p>
                <ul className="mt-space-md space-y-2 font-body-sm text-body-sm text-on-surface">

                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">verified_user</span>
                SOC 2 Type II Certified Process
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">verified_user</span>
                ISO/IEC 27001 Information Security
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">verified_user</span>
                Full GDPR &amp; CCPA Enforcement
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">verified_user</span>
                HIPAA / HITECH Technical Safeguards
              
                  </li>

                </ul>

              </div>
              <div className="mt-space-lg pt-space-sm">

                <span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">Zero Breaches Documented</span>

              </div>

            </div>

            <div className="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">

              <div>

                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">

                  <span className="material-symbols-outlined text-headline-md">code</span>

                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Engineering Standards</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              Clean architecture principles coupled with automated continuous verification in all CI/CD pipelines.
            </p>
                <ul className="mt-space-md space-y-2 font-body-sm text-body-sm text-on-surface">

                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">check_circle</span>
                OWASP Top 10 Proactive Mitigation
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">check_circle</span>
                Zero-Trust IAM &amp; Micro-segmentation
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">check_circle</span>
                Automated Static &amp; Dynamic SAST/DAST
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">check_circle</span>
                Immutable Infrastructure as Code
              
                  </li>

                </ul>

              </div>
              <div className="mt-space-lg pt-space-sm">

                <span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">Automated Regression Gates</span>

              </div>

            </div>

            <div className="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">

              <div>

                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">

                  <span className="material-symbols-outlined text-headline-md">cloud_sync</span>

                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Infrastructure SLAs</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              Multi-region cloud topology engineered to safeguard mission-critical uptime under severe load spikes.
            </p>
                <ul className="mt-space-md space-y-2 font-body-sm text-body-sm text-on-surface">

                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">speed</span>
                99.95% to 99.99% Financial Uptime SLAs
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">speed</span>
                15-Minute Critical Severity Escalation
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">speed</span>
                Active-Active Multi-Zone Failover
              
                  </li>
                  <li className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-secondary text-body-lg">speed</span>
                RTO &lt; 15 mins / RPO &lt; 1 min
              
                  </li>

                </ul>

              </div>
              <div className="mt-space-lg pt-space-sm">

                <span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">24/7/365 Global SRE Command</span>

              </div>

            </div>

          </div>

        </div>

      </section>

      <section className="w-full py-16 lg:py-24 bg-surface max-w-7xl mx-auto px-6 lg:px-12">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl">

          <div>

            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">Demonstrated Outcomes</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2 tracking-tight">Enterprise Impact Snapshots</h2>

          </div>
          <a className="mt-4 md:mt-0 inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container font-semibold transition-colors" href="#">

        View All Case Studies             <span className="material-symbols-outlined text-body-lg">arrow_forward</span>

          </a>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">


          <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">

            <div>

              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mb-space-sm">

                <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-semibold">FinTech Scaleup</span>
                <span>London / New York</span>

              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
            Modernizing core payment rails to handle 10,000 TPS with zero downtime.
          </h3>
              <p className="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
            Replaced legacy monolith with an event-driven Go and Kafka ledger microservice cluster, cutting transaction latencies by 78%.
          </p>

            </div>
            <div className="mt-space-lg pt-space-md bg-surface-container-low rounded-lg p-space-md">

              <div className="font-headline-sm text-headline-sm text-primary font-bold">10,000 TPS</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">Peak Throughput at Zero Ledger Drift</div>

            </div>

          </div>

          <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">

            <div>

              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mb-space-sm">

                <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-semibold">Healthcare Network</span>
                <span>California, USA</span>

              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
            Consolidating 14 siloed hospital clinics into a unified FHIR patient app.
          </h3>
              <p className="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
            Unified Epic and Cerner EHR feeds under a HIPAA-compliant GraphQL abstraction, elevating digital booking by 140%.
          </p>

            </div>
            <div className="mt-space-lg pt-space-md bg-surface-container-low rounded-lg p-space-md">

              <div className="font-headline-sm text-headline-sm text-primary font-bold">420,000+</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">Active Connected Patients Across Clinics</div>

            </div>

          </div>

          <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">

            <div>

              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mb-space-sm">

                <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-semibold">Omnichannel Retailer</span>
                <span>Berlin / Paris</span>

              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
            Migrating from legacy monolith to Headless Shopify Plus with 600ms load times.
          </h3>
              <p className="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
            Redesigned global storefront with Next.js edge caching and Algolia search, boosting desktop and mobile conversions by 3.2x.
          </p>

            </div>
            <div className="mt-space-lg pt-space-md bg-surface-container-low rounded-lg p-space-md">

              <div className="font-headline-sm text-headline-sm text-primary font-bold">600ms</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">Global Time-to-First-Byte at Edge</div>

            </div>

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

                <span className="material-symbols-outlined text-secondary-fixed text-body-lg">verified</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold text-white">45-Minute Strategic Discovery</span>

              </div>
              <h2 className="font-headline-lg text-headline-lg font-bold text-white tracking-tight leading-tight">
            Ready to Engineer a Domain-Specific Digital Advantage?
          </h2>
              <p className="font-body-lg text-body-lg text-white/90 leading-relaxed max-w-2xl">
            Speak directly with our Principal Industry Architects. We will rigorously evaluate your sector requirements, regulatory constraints, and system modernization roadmap under mutual NDA.
          </p>
              <div className="flex flex-wrap items-center gap-space-lg pt-2 text-white/80 font-body-sm text-body-sm">

                <div className="flex items-center gap-2">

                  <span className="material-symbols-outlined text-headline-sm text-secondary-fixed">lock_clock</span>
                  <span>Mutual NDA Protected</span>

                </div>
                <div className="flex items-center gap-2">

                  <span className="material-symbols-outlined text-headline-sm text-secondary-fixed">schedule</span>
                  <span>Guaranteed 4-Hour Response</span>

                </div>

              </div>

            </div>
            <div className="lg:col-span-5 bg-white rounded-xl p-space-lg text-on-surface shadow-2xl">

              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">Schedule Consultation</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">Connect directly with vertical engineering leads.</p>
              <form className="flex flex-col gap-space-sm">

                <div>

                  <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">Corporate Email</label>
                  <input className="w-full px-3 py-2 rounded-lg bg-surface-container-low border-0 text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm" placeholder="name@company.com" required="" type="email" />

                </div>
                <div>

                  <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">Target Vertical</label>
                  <select className="w-full px-3 py-2 rounded-lg bg-surface-container-low border-0 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm">

                    <option>Banking, FinTech &amp; Payments</option>
                    <option>Healthcare &amp; Life Sciences</option>
                    <option>Retail &amp; Omnichannel E-Commerce</option>
                    <option>Real Estate &amp; PropTech</option>
                    <option>Manufacturing &amp; Industry 4.0</option>
                    <option>Education &amp; EdTech</option>
                    <option>Hospitality &amp; Travel</option>
                    <option>High-Growth Startup / Venture Build</option>

                  </select>

                </div>
                <div>

                  <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">Project Scope or Objective</label>
                  <input className="w-full px-3 py-2 rounded-lg bg-surface-container-low border-0 text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm" placeholder="e.g. Core migration, HIPAA app, sub-second latency" type="text" />

                </div>
                <button className="mt-2 w-full py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold transition-colors flex items-center justify-center gap-2 shadow-md" type="submit">

                  <span>Request Strategic Session</span>
                  <span className="material-symbols-outlined text-body-lg">calendar_today</span>

                </button>

              </form>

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
