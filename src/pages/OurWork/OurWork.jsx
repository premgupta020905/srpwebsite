import { useState } from "react";

function OurWork() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <>

<main className="w-full pt-20 bg-surface">
  <div className="flex flex-col w-full"> 
    <section className="relative w-full bg-surface-container-lowest overflow-hidden py-16 lg:py-24"> 
      <div className="absolute inset-0 bg-linear-to-b from-surface-container-low/60 via-transparent to-surface-container-lowest pointer-events-none"></div> 
      <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none"></div> 
      <div className="absolute top-1/3 -left-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div> 
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center"> 
        <div className="inline-flex items-center gap-space-xs px-3.5 py-1.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm shadow-sm mb-6"> 
          <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span> 
          <span>PROVEN IMPACT & CLIENT SUCCESS</span> 
        </div> <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface max-w-4xl tracking-tight">
        Engineering Digital Excellence with
        <span className="bg-linear-to-r from-primary via-primary-container to-secondary bg-clip-text text-transparent">
          Measurable Business Impact.
        </span> </h1>  Subtitle  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mt-6">
        Explore how TRIO partners with forward-thinking enterprises, mid-market leaders, and high-growth disruptors to engineer mission-critical digital products, scalable cloud platforms, and transformative AI systems.
      </p> 
      <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-14"> 
        <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col items-center justify-center text-center"> 
          <div className="flex items-center gap-1 font-headline-lg text-headline-lg text-primary"> 
            <span>$450M+</span> 
          </div> 
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1 tracking-wider">Client Value Generated</span> 
        </div> <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col items-center justify-center text-center"> 
          <div className="flex items-center gap-1 font-headline-lg text-headline-lg text-primary"> 
            <span>99.98%</span> 
          </div> 
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1 tracking-wider">Production Uptime Record</span> 
      </div> 
      <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col items-center justify-center text-center"> 
        <div className="flex items-center gap-1 font-headline-lg text-headline-lg text-primary"> 
          <span>40+%</span> 
        </div> 
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1 tracking-wider">Avg Efficiency Gains</span> 
      </div> 
      <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col items-center justify-center text-center"> 
        <div className="flex items-center gap-1 font-headline-lg text-headline-lg text-primary"> 
          <span>100%</span> 
        </div> 
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1 tracking-wider">On-Time Milestone Delivery</span> 
      </div> 
    </div> 
  </div> 
  </section> 
  <section className="sticky top-20 z-40 bg-surface-container-lowest/90 backdrop-blur-md shadow-sm py-4"> <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-4"> <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto scrollbar-none py-1" id="filter-container"> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "all" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("all")}>
          All Case Studies
        </button> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "cloud" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("cloud")}>
          Web & Cloud Platforms
        </button> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "fintech" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("fintech")}>
          FinTech & Banking
        </button> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "retail" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("retail")}>
          E-Commerce & Retail
        </button> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "health" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("health")}>
          Healthcare & Life Sciences
        </button> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "ai" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("ai")}>
          AI & Automation
        </button> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "industrial" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("industrial")}>
          Industrial IoT
        </button> <button className={`filter-pill whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${activeCategory === "proptech" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"}`} onClick={() => setActiveCategory("proptech")}>
          PropTech
        </button> 
        </div>  Meta stats indicator  
        <div className="hidden lg:flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm shrink-0"> 
          <span className="w-2 h-2 rounded-full bg-secondary"></span> 
          <span id="case-counter">Showing 6 Flagship Projects</span> 
          </div> </div> </section> 
          <section className="w-full bg-surface-container-low py-16 lg:py-24"> <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12" id="cases-grid"> <article className="case-card bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300" style={{ display: activeCategory === "all" || "fintech cloud".split(" ").some((category) => category === activeCategory) ? "grid" : "none" }}> <div className="lg:col-span-5 relative min-h-75 lg:min-h-full overflow-hidden bg-surface-container"> <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDkn5ZWjX8KA0_MgVT_2lf4OSKDEwwQuAuEooxoKASQMB8uPBCYX2pU4Z30O2rcH3ISAsA0YbUkAsTIn6kbm2TiaEYBlGjSrxt-3-Rqr2OhBSlWR6hLqzrt0GgpqK0_FaLiUqkjkB3oIJlPBe_johdFUqCWqPuAZEnQr5p_fGBaSf3hAeAu_JjugsOdsmnG05zDdFcwR_t2Z0zcZ2wMWdTGayQ3QQDo7IzCxUEnnM" /> <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent"></div> <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-2"> <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm">FinTech & Cloud</span> <span className="px-2.5 py-1 rounded bg-inverse-surface/80 text-on-primary font-label-sm text-label-sm backdrop-blur-sm">Tier-1 Bank</span> </div> </div> <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between"> <div> <div className="flex items-center justify-between gap-4 mb-3"> <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Apex Tier-1 FinTech Bank • London & New York</span> <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1"> <span className="material-symbols-outlined text-[16px] text-secondary">verified</span> Enterprise Verified
              </span> </div> <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
              Global Core Banking Rails Migration
            </h2> <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-error uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">crisis_alert</span> Challenge
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Monolithic legacy backend plagued by latency bottlenecks and compliance overhead during peak volatility.
                </p> </div> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-primary uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">hub</span> Solution
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Event-driven microservices utilizing Go, Apache Kafka, and AWS multi-region Kubernetes with zero-trust security.
                </p> 
                </div> 
                </div>  Impact Metrics Row  
                <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-surface-container mb-6"> 
                  <div> <div className="font-headline-sm text-headline-sm text-primary">9ms</div> 
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Peak Latency (down from 140ms)</div> 
                  </div> <div> <div className="font-headline-sm text-headline-sm text-primary">10k TPS</div> 
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Sustained Processing Rate</div> 
                  </div> <div> <div className="font-headline-sm text-headline-sm text-primary">99.999%</div> 
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Fault-Tolerant Availability</div> 
                  </div> </div> </div> <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30"> 
                  <div className="flex flex-wrap items-center gap-1.5"> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Go</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Kafka</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Kubernetes</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">AWS</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Terraform</span> 
                    </div> <a className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors group/link" href="#"> 
                    <span>Read Architecture Deep-Dive</span> <span className="material-symbols-outlined text-body-lg group-hover/link:translate-x-1 transition-transform">arrow_forward</span> 
                    </a> </div> </div> </article> 
                    <article className="case-card bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300" style={{ display: activeCategory === "all" || "retail cloud".split(" ").some((category) => category === activeCategory) ? "grid" : "none" }}> <div className="lg:col-span-5 relative min-h-75 lg:min-h-full overflow-hidden bg-surface-container"> 
                      <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpj5FTwcQEmck4aHYoKbpiQmKHuj0RBDLN4aSj3XMXaXKEGHjGlCutc5DevgHkEDCCDtL_wvFxryoZhCcrB1xV1o08rAMOtYPFcMME8BFUvUqaw2RBsbO1bRj-ts24tg-fDM5HGfG5NsBloX34UL5RZrhpZhrn_DQzMQbY8k1D_4CECWZQUECu6JT-EkXRG4BNviF4Usg0jKsaYSIfcyH_qUen9e1bjmdQGY9cbsA" /> 
                      <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent"></div> <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-2"> <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm">Retail & Headless Commerce</span> <span className="px-2.5 py-1 rounded bg-inverse-surface/80 text-on-primary font-label-sm text-label-sm backdrop-blur-sm">Nordic Luxury</span> </div> </div> <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between"> <div> <div className="flex items-center justify-between gap-4 mb-3"> <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Nordic Lux Retail Group • Stockholm & Paris</span> <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1"> <span className="material-symbols-outlined text-[16px] text-secondary">verified</span> Edge Deployed
              </span> </div> <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
              Omnichannel Composable Commerce Platform
            </h2> <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-error uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">crisis_alert</span> Challenge
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Stiff monolithic CMS causing sluggish 4.2s page loads and lost cart conversions during global flash sales.
                </p> </div> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-primary uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">hub</span> Solution
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Next.js 14 at the edge, Algolia AI search, unified headless inventory engine, and Stripe global payouts.
                </p> </div> </div>  Impact Metrics Row  <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-surface-container mb-6"> <div> 
                  <div className="font-headline-sm text-headline-sm text-primary">600ms</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Time-to-First-Byte Edge</div> </div> <div> 
                    <div className="font-headline-sm text-headline-sm text-primary">+3.2x</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Mobile Conversion Lift</div> </div> <div> 
                      <div className="font-headline-sm text-headline-sm text-primary">+145%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Peak Throughput Volume</div> </div> </div> </div> 
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30"> <div className="flex flex-wrap items-center gap-1.5"> 
                        <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Next.js 14</span> 
                        <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">TypeScript</span> 
                        <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Algolia</span> 
                        <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Shopify Plus</span> 
                        <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Redis</span> </div> 
                        <a className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors group/link" href="#"> 
                        <span>Read Architecture Deep-Dive</span> <span className="material-symbols-outlined text-body-lg group-hover/link:translate-x-1 transition-transform">arrow_forward</span> </a> 
                        </div> </div> </article> 
                        <article className="case-card bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300" style={{ display: activeCategory === "all" || "health".split(" ").some((category) => category === activeCategory) ? "grid" : "none" }}> 
                          <div className="lg:col-span-5 relative min-h-75 lg:min-h-full overflow-hidden bg-surface-container"> 
                            <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5y7fRfsXGbgt_jeT-QH17GWdrbrZNSdbq9fimBIn_9rUNZNRyWoXggYwXekbCwzzrzPLXfxBMwmETdLCyZbpS-LdMM5ieIbu87WjfpRytq0gAbr-5ZHxlRRaEuPee2z9UuTN9S1Vb3znjeTGqq_pJ9MRQRFSHR6BpUHo-PqRcfa85Zb3XbU8cBacVQsGzI5cahtwKUSFlk_1fiLjlAJ1jtcLLqnEEjrhvjsk2ias" /> <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent"></div> <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-2"> <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm">Healthcare & Life Sciences</span> <span className="px-2.5 py-1 rounded bg-inverse-surface/80 text-on-primary font-label-sm text-label-sm backdrop-blur-sm">MedPulse Health</span> </div> </div> <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between"> <div> <div className="flex items-center justify-between gap-4 mb-3"> <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">MedPulse Health Network • California, USA</span> <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1"> <span className="material-symbols-outlined text-[16px] text-secondary">security</span> SOC-2 & HIPAA
              </span> </div> <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
              HIPAA-Compliant Remote Telehealth & Clinical Portal
            </h2> <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-error uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">crisis_alert</span> Challenge
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Disconnected legacy EHR systems across 14 hospital clinics causing fragmented doctor-patient communications.
                </p> </div> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-primary uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">hub</span> Solution
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Bi-directional FHIR / HL7 conduits, encrypted WebRTC video visits, and real-time medical IoT telemetry ingestion.
                </p> </div> </div>  Impact Metrics Row  <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-surface-container mb-6"> 
                  <div> <div className="font-headline-sm text-headline-sm text-primary">420,000+</div> 
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Active Clinical Patients</div> </div> <div> 
                    <div className="font-headline-sm text-headline-sm text-primary">-40%</div> 
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Intake Waiting Times</div> </div> <div> 
                      <div className="font-headline-sm text-headline-sm text-primary">100%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">HIPAA & SOC-2 Audit Pass</div>
                       </div> </div> </div> <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30"> 
                       <div className="flex flex-wrap items-center gap-1.5"> <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">React</span> 
                       <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">WebRTC</span> 
                       <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">FHIR/HL7</span> 
                       <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">AWS HealthLake</span> 
                       <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Python</span> </div> 
                       <a className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors group/link" href="#"> 
                       <span>Read Architecture Deep-Dive</span> <span className="material-symbols-outlined text-body-lg group-hover/link:translate-x-1 transition-transform">arrow_forward</span> </a> 
                       </div> </div> </article> 
                       <article className="case-card bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300" style={{ display: activeCategory === "all" || "industrial ai".split(" ").some((category) => category === activeCategory) ? "grid" : "none" }}> 
                        <div className="lg:col-span-5 relative min-h-75 lg:min-h-full overflow-hidden bg-surface-container"> 
                          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATX_0e5kEtHedgpkyaFUlB33eN4RMBojpYh-mE44pXrzuOuDsl95PMCqYNGZQKp5XBOG1mAOOA0Qg65HRMQveeCu5dinKD0q0xbb0soKS7jFLU6v008ZJtsuVlP3X2CVz-b4gf-NqvQE8YDacGTJqOP8A1iIQwn6zsIbEmrjkNW400aWtZCGeI4HeY6g8zWKueLZSoQt8Qk7x7IF3D7w80JpzI-FY5WLQX7ivJsjg" /> 
                          <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent"></div> <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-2"> <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm">Industrial IoT & AI</span> <span className="px-2.5 py-1 rounded bg-inverse-surface/80 text-on-primary font-label-sm text-label-sm backdrop-blur-sm">Kinetix Precision</span> </div> </div> <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between"> <div> <div className="flex items-center justify-between gap-4 mb-3"> <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Kinetix Precision Manufacturing • Stuttgart, Germany</span> <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1"> <span className="material-symbols-outlined text-[16px] text-secondary">memory</span> Edge AI Inferencing
              </span> </div> <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
              Automated Supply Chain & Computer Vision QA
            </h2> <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-error uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">crisis_alert</span> Challenge
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Manual defect inspection on high-speed lines resulting in costly quality escapes and factory downtime.
                </p> </div> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-primary uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">hub</span> Solution
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Edge PyTorch vision cameras with sub-50ms inference paired with real-time SCADA IoT ingestion to cloud telemetry.
                </p> </div> </div>  Impact Metrics Row  <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-surface-container mb-6"> <div> 
                  <div className="font-headline-sm text-headline-sm text-primary">99.85%</div> 
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Detection Accuracy</div> </div> <div> <div className="font-headline-sm text-headline-sm text-primary">$3.4M</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Annual Scrap Savings</div> </div> <div> 
                    <div className="font-headline-sm text-headline-sm text-primary">-28%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Line Downtime Reduction</div> </div> </div> </div> <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30"> <div className="flex flex-wrap items-center gap-1.5"> <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">PyTorch</span> <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Docker Edge</span> <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Azure IoT</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">TimescaleDB</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Grafana</span> </div> 
                    <a className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors group/link" href="#"> 
                    <span>Read Architecture Deep-Dive</span> <span className="material-symbols-outlined text-body-lg group-hover/link:translate-x-1 transition-transform">arrow_forward</span> </a> </div> </div> </article> 
                    <article className="case-card bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300" style={{ display: activeCategory === "all" || "ai".split(" ").some((category) => category === activeCategory) ? "grid" : "none" }}> <div className="lg:col-span-5 relative min-h-75 lg:min-h-full overflow-hidden bg-surface-container"> 
                      <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmPv5jQ_k2Ht1L7aeyQu3sou7UCqkfKamXEmpnMBWahit6EwUInXj6y0l2gY6h-4uFHchChswyuZZzPrgZFYewFJ0HKuyblPzYUV4uTniYGh-6UlP29RsDVXKfXK6vQc7Fwnri3-JAJneY84d6-jqon0VQrRgliobKF828-ggxKZtYiav7lP6OxvBoM3akEwLrk_bvlWEUfuhsGMu6QpN-vzj6gy1Oauic9OkILS8" /> <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent"></div> <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-2"> <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm">AI & Automation</span> <span className="px-2.5 py-1 rounded bg-inverse-surface/80 text-on-primary font-label-sm text-label-sm backdrop-blur-sm">Vantage Capital</span> </div> </div> <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between"> <div> <div className="flex items-center justify-between gap-4 mb-3"> <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Vantage Capital Advisors • Singapore</span> <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1"> <span className="material-symbols-outlined text-[16px] text-secondary">psychology</span> Enterprise RAG
              </span> </div> <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
              Enterprise Generative AI Knowledge Assistant & Workflow Bot
            </h2> <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-error uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">crisis_alert</span> Challenge
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Senior analysts spent 18+ hours weekly manually synthesizing multi-hundred page SEC filings and financial disclosures.
                </p> </div> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-primary uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">hub</span> Solution
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Custom RAG pipeline with hybrid vector search, strict RBAC, verifiable source citation, and zero data retention.
                </p> </div> </div>  Impact Metrics Row  <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-surface-container mb-6"> <div> 
                  <div className="font-headline-sm text-headline-sm text-primary">-78%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Doc Synthesis Hours</div> 
                  </div> <div> <div className="font-headline-sm text-headline-sm text-primary">99.4%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Citation Precision</div> </div> <div> 
                    <div className="font-headline-sm text-headline-sm text-primary">100%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Zero-Retention Policy</div> </div> </div> </div> 
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30"> <div className="flex flex-wrap items-center gap-1.5"> 
                      <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Python</span> 
                      <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">LangChain</span> 
                      <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Pinecone</span> 
                      <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Claude 3.5</span> 
                      <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">FastAPI</span> </div> 
                      <a className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors group/link" href="#"> <span>Read Architecture Deep-Dive</span> 
                      <span className="material-symbols-outlined text-body-lg group-hover/link:translate-x-1 transition-transform">arrow_forward</span> </a> </div> </div> </article> 
                      <article className="case-card bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300" style={{ display: activeCategory === "all" || "proptech cloud".split(" ").some((category) => category === activeCategory) ? "grid" : "none" }}> <div className="lg:col-span-5 relative min-h-75 lg:min-h-full overflow-hidden bg-surface-container">
                         <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtjzdaNXjDFoK_I-30iA-IqvB1bYHcq-Br-8plApfNp87m3UzzCC4lP0TB1j7A1mfZcEHbiiggsGyqYIWBFrGDVE-9R3v8YeijmxEXqiB5Ha-Zo7c-08Zj5mICAOCXqCITvqgCY0RYAEQDRehfCPmDyazTRa8i7W3d3WxMA-Ifgv7keDtvR1p0192siNRbFYBhAMsSPsqNs5GaKpx1bkisNolGyj5aDJTX1G3nR30" /> <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent"></div> <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-2"> <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm">PropTech & 3D Visualizer</span> <span className="px-2.5 py-1 rounded bg-inverse-surface/80 text-on-primary font-label-sm text-label-sm backdrop-blur-sm">Skyline Urban</span> </div> </div> <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between"> <div> <div className="flex items-center justify-between gap-4 mb-3"> <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Skyline Urban Properties • Toronto, Canada</span> <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1"> <span className="material-symbols-outlined text-[16px] text-secondary">view_in_ar</span> WebGL 3D Engine
              </span> </div> <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
              PropTech On-Demand 3D Digital Twin & Lease Management
            </h2> <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-error uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">crisis_alert</span> Challenge
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Long commercial leasing cycles due to static 2D blueprints and fragmented tenant maintenance workflows.
                </p> </div> <div className="bg-surface-container-low p-4 rounded-lg"> <span className="font-label-sm text-label-sm text-primary uppercase font-semibold flex items-center gap-1 mb-1"> <span className="material-symbols-outlined text-[16px]">hub</span> Solution
                </span> <p className="font-body-sm text-body-sm text-on-surface-variant">
                  WebGL 3D floorplan visualizer with integrated digital lease signing, automated tenant portal, and IoT HVAC controls.
                </p> </div> </div>  Impact Metrics Row  <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-surface-container mb-6"> <div> 
                  <div className="font-headline-sm text-headline-sm text-primary">+65%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Lease Velocity Acceleration</div> </div> <div> 
                    <div className="font-headline-sm text-headline-sm text-primary">15,000+</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Commercial Units Live</div> </div> <div> <div className="font-headline-sm text-headline-sm text-primary">-22%</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Building Energy Usage</div> </div> </div> </div> 
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30"> <div className="flex flex-wrap items-center gap-1.5"> <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">WebGL</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Three.js</span> <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">React</span> <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">Mapbox GL</span> 
                    <span className="px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">PostgreSQL</span> </div> 
                    <a className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors group/link" href="#"> <span>Read Architecture Deep-Dive</span> <span className="material-symbols-outlined text-body-lg group-hover/link:translate-x-1 transition-transform">arrow_forward</span> </a> 
                    </div> </div> </article> </div> </section> <section className="w-full bg-surface-container-lowest py-20 border-b border-outline-variant/20"> <div className="max-w-7xl mx-auto px-6 lg:px-12"> 
                      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16"> <span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-widest mb-3">Executive Endorsements</span> <h2 className="font-headline-lg text-headline-lg text-on-surface">Trusted by Technical Leadership</h2>
                       <p className="font-body-md text-body-md text-on-surface-variant mt-3">Hear how CTOs and Heads of Product validate our technical precision and delivery agility.</p> </div> <div className="grid grid-cols-1 md:grid-cols-3 gap-8"> <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"> <div> <div className="flex items-center gap-1 text-primary mb-4"> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> </div> <p className="font-body-md text-body-md text-on-surface mb-6 leading-relaxed italic">
              "TRIO's senior engineers didn't just write clean Go code—they completely reimagined our event ingestion pipeline. Cutting transactional latency down to 9ms under black swan volatility was a transformational win for our banking tier."
            </p> </div> <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20"> <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
              AK
            </div> <div> <div className="font-headline-sm text-[16px] text-on-surface ">Alastair Kingston</div> 
            <div className="font-label-sm text-label-sm text-on-surface-variant">CTO, Apex Tier-1 FinTech Bank</div> </div> </div> </div> <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"> <div> <div className="flex items-center gap-1 text-primary mb-4"> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> 
            <span className="material-symbols-outlined text-body-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> </div> <p className="font-body-md text-body-md text-on-surface mb-6 leading-relaxed italic">
              "In clinical telehealth, compliance and uptime are non-negotiable. TRIO navigated complex FHIR integrations with effortless mastery. We onboarded 420k patients without a single compliance infraction or outage."
            </p> </div> <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20"> <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold">
              EC
            </div> <div> <div className="font-headline-sm text-headline-sm text-on-surface">Dr. Elena Chen</div> <div className="font-label-sm text-label-sm text-on-surface-variant">VP of Engineering, MedPulse Health</div> </div> </div> </div> <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"> <div> 
              <div className="flex items-center gap-1 text-primary mb-4"> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> <span className="material-symbols-outlined text-headline-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> </div> <p className="font-body-md text-body-md text-on-surface mb-6 leading-relaxed italic">
              "TRIO operates with the discipline of an elite special forces team. Their bi-weekly delivery cadence meant we saw tangible production progress continuously. The custom RAG bot saved us millions in research payroll."
            </p> </div> <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20"> <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
              ML
            </div> <div> <div className="font-headline-sm text-headline-sm text-on-surface ">Marcus Lindholm</div> <div className="font-label-sm text-label-sm text-on-surface-variant">Chief Digital Officer, Vantage Capital</div> </div> </div> </div> </div> </div> </section> <section className="w-full bg-surface-container-low py-20"> <div className="max-w-7xl mx-auto px-6 lg:px-12"> <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16"> <div> <span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-widest">Engineering Rigor</span> <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2">Our Delivery Methodology in Action</h2> </div> <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          A battle-tested 4-pillar execution framework that eliminates technical debt and guarantees on-time releases.
        </p> </div> <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"> <div> <span className="font-headline-lg text-headline-lg text-surface-tint/30">01</span> <h3 className="font-headline-sm text-headline-sm text-on-surface mt-4 mb-2">Rigorous Discovery & PoC</h3> <p className="font-body-sm text-body-sm text-on-surface-variant">
              Deep architectural audits, domain boundary definition, and working proof-of-concepts within 10 business days.
            </p> </div> <div className="mt-6 flex items-center gap-2 font-label-sm text-label-sm text-primary font-semibold"> <span className="material-symbols-outlined text-body-lg">verified</span> <span>Feasibility Validated</span> </div> </div> <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"> <div> <span className="font-headline-lg text-headline-lg text-surface-tint/30">02</span> <h3 className="font-headline-sm text-headline-sm text-on-surface mt-4 mb-2">Bi-Weekly Sprints & CI/CD</h3> <p className="font-body-sm text-body-sm text-on-surface-variant">
              Direct access to live staging environments, bi-weekly demo sprints, and fully automated deployment pipelines.
            </p> </div> <div className="mt-6 flex items-center gap-2 font-label-sm text-label-sm text-primary font-semibold"> <span className="material-symbols-outlined text-body-lg">cycle</span> <span>Iterative Releases</span> </div> </div> <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"> <div> <span className="font-headline-lg text-headline-lg text-surface-tint/30">03</span> <h3 className="font-headline-sm text-headline-sm text-on-surface mt-4 mb-2">Zero-Debt Architecture</h3> <p className="font-body-sm text-body-sm text-on-surface-variant">
              Comprehensive unit, integration, and load testing paired with mandatory zero-vulnerability container scanning.
            </p> </div> <div className="mt-6 flex items-center gap-2 font-label-sm text-label-sm text-primary font-semibold"> <span className="material-symbols-outlined text-body-lg">security</span> <span>SOC-2 Ready</span> </div> </div> <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"> <div> <span className="font-headline-lg text-headline-lg text-surface-tint/30">04</span> <h3 className="font-headline-sm text-headline-sm text-on-surface mt-4 mb-2">Full IP & Code Ownership</h3> <p className="font-body-sm text-body-sm text-on-surface-variant">
              Zero vendor lock-in. Complete ownership of code, deployment scripts, architecture documentation, and repos.
            </p> </div> <div className="mt-6 flex items-center gap-2 font-label-sm text-label-sm text-primary font-semibold"> <span className="material-symbols-outlined text-body-lg">lock_open</span> <span>100% Client Owned</span> </div> </div> </div> </div> </section> <section className="w-full bg-surface-container-lowest py-20 border-t border-outline-variant/30"> <div className="max-w-5xl mx-auto px-6 lg:px-12"> <div className="bg-linear-to-br from-primary to-inverse-surface rounded-2xl p-8 lg:p-14 text-on-primary shadow-xl relative overflow-hidden"> <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none"></div> <div className="relative z-10 flex flex-col items-center text-center"> <span className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest/15 backdrop-blur-sm text-on-primary font-label-sm text-label-sm mb-6">
            START YOUR TRANSFORMATION
          </span> <h2 className="font-headline-lg text-headline-lg max-w-2xl leading-tight">
            Have a Mission-Critical Digital Product in Mind?
          </h2> <p className="font-body-lg text-body-lg text-surface-container mt-4 max-w-xl">
            Book a confidential whiteboarding session with our Principal Solutions Architects. We will evaluate technical feasibility and provide an actionable blueprint.
          </p> <div className="flex flex-wrap items-center justify-center gap-6 my-8 text-on-primary/90 font-label-sm text-label-sm"> <div className="flex items-center gap-1.5"> <span className="material-symbols-outlined text-body-lg text-secondary-fixed">shield</span> <span>Mutual NDA Protected</span> </div> <div className="flex items-center gap-1.5"> <span className="material-symbols-outlined text-body-lg text-secondary-fixed">timer</span> <span>4-Hour SLA Response</span> </div> <div className="flex items-center gap-1.5"> <span className="material-symbols-outlined text-body-lg text-secondary-fixed">support_agent</span> <span>Direct Architect Access</span> </div> </div> <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"> <a className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg hover:bg-surface-container transition-colors shadow-md text-center" href="#">
              Book Architecture Consultation
            </a> <a className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-surface-container-lowest/40 text-on-primary font-label-lg text-label-lg hover:bg-surface-container-lowest/10 transition-colors text-center" href="#">
              Explore Engagement Models
            </a> </div> </div> </div> </div> </section> </div> </main>

    </>
  );
}

export default OurWork;
