import { useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  useEffect(() => {
    const pageTitle = "Website Development & Digital Solutions Company | TRIONCE";
    const pageDescription =
      "TRIONCE helps businesses in India and worldwide with website development, mobile apps, custom software, AI automation, digital marketing and IT solutions.";

    document.title = pageTitle;

    const setMeta = (name, content, attribute = "name") => {
      let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta("description", pageDescription);
    setMeta("og:title", pageTitle, "property");
    setMeta("og:description", pageDescription, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:url", "https://trionce.in/", "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", pageDescription);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://trionce.in/";
  }, []);

  return (
    <>
     

      <main className="w-full pt-5 bg-surface">
        <div className="flex flex-col w-full">

          {/* HERO SECTION */}
          <section className="w-full bg-surface relative overflow-hidden py-space-xl lg:py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">

              <div className="lg:col-span-6 flex flex-col items-start gap-space-lg">
                <div className="inline-flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm uppercase tracking-wider shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-primary-container"></span>
                  <span>Complete Digital Solutions Company</span>
                </div>

                <h1 className="font-display-lg text-display-lg text-on-surface">
                  One Partner. Every{" "}
                  <span className="bg-linear-to-r from-primary via-primary-container to-secondary-container bg-clip-text text-transparent">
                    Digital Solution
                  </span>.
                </h1>

                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                  From websites and software to AI automation and digital marketing, TRIONCE helps businesses build, manage and grow their digital presence with innovative technology and creative solutions.
                </p>

                <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                  <Link className="inline-flex items-center gap-space-sm px-space-lg py-3.5 rounded-lg bg-linear-to-r from-primary to-primary-container text-on-primary font-label-lg text-label-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200" to="/contact">
                    <span>Get a Free Consultation</span>
                    <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                  </Link>

                  <a className="inline-flex items-center gap-space-sm px-space-lg py-3.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-sm hover:bg-surface-container-low hover:text-primary transition-all duration-200" href="#process-section">
                    <span>See How We Work</span>
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md w-full pt-space-lg">
                  <div className="flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
                    <span className="font-headline-md text-headline-md text-primary">8+</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Service Areas</span>
                  </div>

                  <div className="flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
                    <span className="font-headline-md text-headline-md text-primary">One</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Digital Partner</span>
                  </div>

                  <div className="flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
                    <span className="font-headline-md text-headline-md text-primary">India +</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">International Reach</span>
                  </div>

                  <div className="flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
                    <span className="font-headline-md text-headline-md text-primary">360°</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Digital Solutions</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative rounded-xl overflow-hidden bg-surface-container-lowest p-space-sm shadow-xl">
                  <img
                    className="w-full h-auto rounded-lg object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfnAjdmunOxZuiZSX09yj_Hu0ttCYwCneK7qvNpYcG1ygQjEaOlCc4HdblRgWAM1OMvEqlryFmhFQnqopxN0C12-fYDONPSRabu88_9WNdRyqRFncAdB1rPoAG31CESPWQbHbV0zMSmDM0a3TWDCGrK9Smhr1V6C18AU7ftH0Aftf9fnVZl4Yc-ntRTnsHbaFDi3ESmlCVddH-KiogHyg4EmHeCqU8t4qF3YIPJ5c"
                    alt="TRIONCE digital solutions including website development, software and automation"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES SECTION */}
          <section className="w-full bg-surface-container-low py-space-xl lg:py-24" id="services-section">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-sm max-w-2xl">
                <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">
                  Our Services
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Everything Your Business Needs. All in One Place.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">

                {/* Service 1 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">language</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Web Development & Digital Experiences
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Websites, web apps and e-commerce solutions.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Service 2 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">smartphone</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">Mobile App Development</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Scalable and user-friendly mobile applications.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Service 3 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">developer_board</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">Custom Software Solutions</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      CRM, ERP and tailored business systems.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Service 4 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">smart_toy</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">AI & Business Automation</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      AI tools, chatbots and workflow automation.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Service 5 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">trending_up</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">Digital Marketing & Growth</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      SEO, ads, social media and lead generation.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Service 6 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">palette</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">Branding & Creative Design</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Brand identity, UI/UX and creative assets.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Service 7 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">cloud_done</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">IT & Cloud Solutions</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Cloud, hosting, security and IT infrastructure.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Service 8 */}
                <div className="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[24px]">support_agent</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">Consulting & Ongoing Support</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Technology strategy, maintenance and long-term support.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </section>



          {/* INDUSTRIES SECTION */}
          <section className="w-full bg-surface py-space-xl lg:py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-sm">
                  <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">
                    Industries We Serve
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    Tailored Expertise Across Sectors
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  Domain-specific digital architectures engineered for compliance, scale, and competitive advantage.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md">
                {[
                  ["medical_services", "Healthcare"],
                  ["school", "Education"],
                  ["shopping_bag", "Retail"],
                  ["apartment", "Real Estate"],
                  ["precision_manufacturing", "Manufacturing"],
                  ["account_balance", "Finance"],
                  ["hotel", "Hospitality"],
                  ["rocket_launch", "Startups"],
                ].map(([icon, title]) => (
                  <div key={title} className="flex items-center gap-space-md p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-lowest hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 shadow-sm">
                      <span className="material-symbols-outlined text-headline-sm">{icon}</span>
                    </div>
                    <span className="font-headline-sm text-headline-sm text-on-surface">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* WHY CHOOSE TRIO */}
          <section className="w-full bg-surface-container-low py-space-xl lg:py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-sm max-w-2xl">
                <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">
                  Why Choose TRIONCE
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Built for Executive Confidence
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-lg">
                {[
                  {
                    icon: "hub",
                    title: "One Digital Partner",
                    desc: "Unified strategy, engineering, and marketing under one roof.",
                  },
                  {
                    icon: "tune",
                    title: "Customized Solutions",
                    desc: "Architected around your exact workflows and business goals.",
                  },
                  {
                    icon: "layers",
                    title: "Scalable Technology",
                    desc: "Cloud-native systems engineered to grow with your enterprise.",
                  },
                  {
                    icon: "visibility",
                    title: "Transparent Communication",
                    desc: "Clear milestones, dedicated leads, and real-time reporting.",
                  },
                  {
                    icon: "verified_user",
                    title: "Long-Term Support",
                    desc: "Proactive maintenance, security updates, and continuous optimization.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
                    <div className="w-11 h-11 rounded-lg bg-surface-container-low text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* OUR WORK SECTION */}
          <section className="w-full bg-surface py-space-xl lg:py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-sm">
                  <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">
                    Our Work
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    Selected Digital Solutions
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  Explore our capability showcases across web, mobile, enterprise software, and AI automation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
                {[
                  {
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDl2UaJEn39WOc1qFwKMB5YrJ6zY2AQ9yxFzew5465Md7CutP02V7uuLIDFup2aRMQ6Tnl9YR6Ej9otfRUBsDdVtUS2PmFUcFZoZcUYFbNembQ2Dx_xv15uWa8-HkVqVQoudEbAf_MPnmUkQaCijUXQdoTFXP_-c6EnjnQDLysynf4v9j81LpijgnwfEAdEYBwzA-eHH9h-5q1U7OM4_wrr9JGCNXWyMfZWp5a3pvg",
                    category: "Websites",
                    title: "Global Enterprise Portal",
                    desc: "Multi-region corporate web platform with headless CMS.",
                  },
                  {
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7bdfxlHFoTVsXnR603c5DbHjJfKMAVCsJ-Oe3ijLSlU9CQylHPWMWxWD7Twn_gqoshB7Xvo-UM6VJMcfT085kyTsB4kS5FtqWSX3-12vMuDfmuiFi82pSs1TkFV1bGKx6mDurS-ev_kQIHHQyRNzYGyzwBPo7SQe5VBJ6cMOqwxl3ySHGp2gnZ7TbAjVrCeJaYZKjUVblAHMWAg06wQSs-DVvOM0dKA4Eo6oUxdo",
                    category: "Mobile Applications",
                    title: "On-Demand Field App",
                    desc: "Cross-platform iOS and Android app for real-time operations.",
                  },
                  {
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVQljdadfgJ1vhss_qL5W8YGW3ZY3Y_-BYgdZBbCWGE6Wn6hJleIbGXQVlszskW0hb1V7YnzMldSzNX-NvTIb4o2KNB_GHLWOfQVtV3PjmQCDR0j8i2oTx5IpqSVWrKrKZO5GO4M1PO8AIGBXOeMETbAdLDvKRxgN9UqGXicDe1oopE5pwmIFn3mhqWRQ2mmOWfTB44T6NPAMl8vpoT3zvu6_LTKM20NV6S16jKus",
                    category: "Business Software",
                    title: "Custom ERP & CRM Suite",
                    desc: "Unified inventory, billing, and customer pipeline management.",
                  },
                  {
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb-xpSOgnO47IIBzxpE0CpTtYk7kU4-xT675bBgeQIy4IEA7m0Rw3gwweazQCskh2wN4O-rKkhrR74YTANv6QJZ8iJ6VWEKT5zSjeQW6TcR4DmZHxmafGtdKvVB40mQBGhlRtReec3B-vGVM0X4GAFLudGQMo7owioP8I2o2TUmE1L57aEERfPAjPcaRDBjhZDnMAEOPO3e1yr41NrQaIO2SIaYU2rsg-CywDh4eM",
                    category: "Automation Projects",
                    title: "AI Support & Workflow Bot",
                    desc: "Automated lead qualification and 24/7 intelligent customer routing.",
                  },
                ].map((project) => (
                  <div key={project.title} className="group bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col">
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        src={project.image}
                        alt={project.title}
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary font-label-sm text-label-sm shadow-sm">
                        Concept Project
                      </span>
                    </div>
                    <div className="p-space-lg flex flex-col gap-space-xs">
                      <span className="font-label-sm text-label-sm text-primary uppercase">
                        {project.category}
                      </span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        {project.title}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <Link to="/our-work" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors">
                  Explore Our Work
                  <span className="material-symbols-outlined text-body-lg">arrow_forward</span>
                </Link>
              </div>
            </div>
          </section>

          {/* PROCESS SECTION */}
          <section className="w-full bg-surface-container-low py-space-xl lg:py-24" id="process-section">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-sm max-w-2xl">
                <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">
                  Our Process
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Structured Delivery from Idea to Scale
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-space-md">
                {[
                  ["01", "Discover", "Audit goals, users, and technical requirements."],
                  ["02", "Plan", "Define architecture, roadmap, and milestones."],
                  ["03", "Design", "Craft intuitive UI/UX and brand systems."],
                  ["04", "Develop", "Engineer clean, scalable, tested code."],
                  ["05", "Launch", "Deploy seamlessly with zero-downtime QA."],
                  ["06", "Support", "Monitor, optimize, and scale continuously."],
                ].map(([number, title, desc]) => (
                  <div key={number} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm">
                    <span className="font-label-sm text-label-sm text-primary">{number}</span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">{title}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}

export default Home;