import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import fashionImage from "../../assets/project/fashion-store-showcase.png";
import gameImage from "../../assets/project/jantar-mantar-run-showcase.png";
import gymImage from "../../assets/project/gym-showcase.png";

function OurWork() {
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const pageTitle =
      "Our Work | Website Projects & Digital Solutions – TRIONCE";

    const description =
      "Explore TRIONCE website projects, e-commerce stores and interactive web experiences, alongside illustrative concepts for AI, healthcare, fintech and other industries.";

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
    setMeta("description", description);
    setMeta("robots", "index, follow");

    // Open Graph
    setMeta("og:title", pageTitle, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:url", "https://trionce.in/our-work", "property");
    setMeta("og:site_name", "TRIONCE", "property");

    // Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", description);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", "https://trionce.in/our-work");
  }, []);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "cloud", label: "Web & Cloud Platforms" },
    { id: "fintech", label: "FinTech & Banking" },
    { id: "retail", label: "E-Commerce & Retail" },
    { id: "health", label: "Healthcare" },
    { id: "ai", label: "AI & Automation" },
    { id: "industrial", label: "Industrial IoT" },
    { id: "proptech", label: "PropTech" },
    { id: "games", label: "Games & Interactive" },
    { id: "fitness", label: "Fitness & Gym" },
  ];

  const projects = [
    {
      id: "fintech-platform",
      category: ["fintech", "cloud"],
      number: "01",
      label: "FinTech & Cloud",
      title: "Digital Banking & Payment Platform",
      demoUrl: "", // Add the deployed website URL here
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCDkn5ZWjX8KA0_MgVT_2lf4OSKDEwwQuAuEooxoKASQMB8uPBCYX2pU4Z30O2rcH3ISAsA0YbUkAsTIn6kbm2TiaEYBlGjSrxt-3-Rqr2OhBSlWR6hLqzrt0GgpqK0_FaLiUqkjkB3oIJlPBe_johdFUqCWqPuAZEnQr5p_fGBaSf3hAeAu_JjugsOdsmnG05zDdFcwR_t2Z0zcZ2wMWdTGayQ3QQDo7IzCxUEnnM",
      alt: "Concept image representing a modern digital banking and fintech platform",
      intro:
        "A concept architecture for organisations exploring modern financial products and connected payment experiences.",
      challenge:
        "Legacy financial workflows can make it difficult to connect services, maintain visibility and support changing customer expectations.",
      solution:
        "A modular platform concept using API-led integrations, event-driven services and role-based access controls.",
      capabilities: [
        "Payment API integration",
        "Transaction dashboards",
        "Event-driven services",
        "Access management",
      ],
      stack: ["Node.js", "React", "Kafka", "Cloud infrastructure"],
    },
    {
      id: "health-platform",
      category: ["health"],
      number: "02",
      label: "Healthcare & Life Sciences",
      title: "Telehealth & Patient Engagement Portal",
      demoUrl: "", // Add the deployed website URL here
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB5y7fRfsXGbgt_jeT-QH17GWdrbrZNSdbq9fimBIn_9rUNZNRyWoXggYwXekbCwzzrzPLXfxBMwmETdLCyZbpS-LdMM5ieIbu87WjfpRytq0gAbr-5ZHxlRRaEuPee2z9UuTN9S1Vb3znjeTGqq_pJ9MRQRFSHR6BpUHo-PqRcfa85Zb3XbU8cBacVQsGzI5cahtwKUSFlk_1fiLjlAJ1jtcLLqnEEjrhvjsk2ias",
      alt: "Concept image representing a digital healthcare and telehealth portal",
      intro:
        "A sample patient-facing experience focused on making healthcare information and appointment journeys easier to access.",
      challenge:
        "Patients may need to move between separate channels for appointments, communication and personal health information.",
      solution:
        "A portal concept with appointment workflows, secure account access and integrations with approved healthcare systems.",
      capabilities: [
        "Appointment workflows",
        "Patient portal UI",
        "Video consultation integration",
        "System integrations",
      ],
      stack: ["React", "Node.js", "WebRTC", "API integration"],
    },
    {
      id: "industrial-iot",
      category: ["industrial", "ai"],
      number: "03",
      label: "Industrial IoT & AI",
      title: "Industrial Monitoring & Quality Insights",
      demoUrl: "", // Add the deployed website URL here
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuATX_0e5kEtHedgpkyaFUlB33eN4RMBojpYh-mE44pXrzuOuDsl95PMCqYNGZQKp5XBOG1mAOOA0Qg65HRMQveeCu5dinKD0q0xbb0soKS7jFLU6v008ZJtsuVlP3X2CVz-b4gf-NqvQE8YDacGTJqOP8A1iIQwn6zsIbEmrjkNW400aWtZCGeI4HeY6g8zWKueLZSoQt8Qk7x7IF3D7w80JpzI-FY5WLQX7ivJsjg",
      alt: "Concept image representing industrial IoT monitoring and manufacturing automation",
      intro:
        "A concept dashboard for teams interested in bringing equipment data and operational signals into one view.",
      challenge:
        "Operational data spread across machines and systems can make it harder to identify patterns and respond to issues.",
      solution:
        "A monitoring concept that brings device telemetry, dashboards and configurable alerts into a unified interface.",
      capabilities: [
        "IoT data visualisation",
        "Operational dashboards",
        "Alert workflows",
        "Data integration",
      ],
      stack: ["Python", "MQTT", "Node.js", "Time-series database"],
    },
    {
      id: "ai-assistant",
      category: ["ai"],
      number: "04",
      label: "AI & Automation",
      title: "AI Knowledge Assistant & Workflow Automation",
      demoUrl: "", // Add the deployed website URL here
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDmPv5jQ_k2Ht1L7aeyQu3sou7UCqkfKamXEmpnMBWahit6EwUInXj6y0l2gY6h-4uFHchChswyuZZzPrgZFYewFJ0HKuyblPzYUV4uTniYGh-6UlP29RsDVXKfXK6vQc7Fwnri3-JAJneY84d6-jqon0VQrRgliobKF828-ggxKZtYiav7lP6OxvBoM3akEwLrk_bvlWEUfuhsGMu6QpN-vzj6gy1Oauic9OkILS8",
      alt: "Concept image representing an AI-powered business knowledge assistant",
      intro:
        "A sample AI experience for teams looking to make internal information easier to search and use.",
      challenge:
        "Employees can spend time locating information across documents, knowledge bases and business tools.",
      solution:
        "A retrieval-based assistant concept with document indexing, permission-aware access and source-linked responses.",
      capabilities: [
        "Document search",
        "Knowledge base integration",
        "Workflow automation",
        "Source-linked answers",
      ],
      stack: ["Python", "FastAPI", "Vector search", "LLM APIs"],
    },
    {
      id: "proptech-platform",
      category: ["proptech", "cloud"],
      number: "05",
      label: "PropTech & Real Estate",
      title: "Property Discovery & Management Platform",
      demoUrl: "", // Add the deployed website URL here
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAtjzdaNXjDFoK_I-30iA-IqvB1bYHcq-Br-8plApfNp87m3UzzCC4lP0TB1j7A1mfZcEHbiiggsGyqYIWBFrGDVE-9R3v8YeijmxEXqiB5Ha-Zo7c-08Zj5mICAOCXqCITvqgCY0RYAEQDRehfCPmDyazTRa8i7W3d3WxMA-Ifgv7keDtvR1p0192siNRbFYBhAMsSPsqNs5GaKpx1bkisNolGyj5aDJTX1G3nR30",
      alt: "Concept image representing a property technology and real estate platform",
      intro:
        "A sample digital product direction for property businesses that want to bring listings, enquiries and tenant services together.",
      challenge:
        "Property information and customer enquiries may be managed across separate tools and manual processes.",
      solution:
        "A central platform concept for property listings, enquiry management, customer accounts and service requests.",
      capabilities: [
        "Property listings",
        "Enquiry management",
        "Customer dashboards",
        "Third-party integrations",
      ],
      stack: ["React", "Node.js", "PostgreSQL", "Maps APIs"],
    },
    {
      id: "fashion-ecommerce-store",
      category: ["retail", "cloud"],
      number: "06",
      label: "E-Commerce & Retail",
      title: "Fashion E-Commerce Store",
      demoUrl: "https://kaleidoscopic-dodol-e631d7.netlify.app/",
      image: fashionImage,
      alt: "TRIONCE fashion e-commerce storefront homepage preview",
      intro:
        "A live fashion e-commerce storefront built with the MERN stack and deployed on Netlify.",
      challenge:
        "Create an online shopping experience where visitors can explore a store and browse its products.",
      solution:
        "A full-stack JavaScript e-commerce project built with MongoDB, Express.js, React and Node.js.",
      capabilities: [
        "Online storefront",
        "Product browsing",
        "Shopping experience",
        "Responsive web interface",
      ],
      stack: ["MongoDB", "Express.js", "React", "Node.js"],
    },
    {
      id: "jantar-mantar-run",
      category: ["games", "cloud"],
      number: "07",
      label: "Games & Interactive",
      title: "The Jantar Mantar Run",
      demoUrl: "https://stellular-croissant-b1d341.netlify.app/",
      image: gameImage,
      alt: "The Jantar Mantar Run interactive browser game",
      intro:
        "An interactive browser runner game where players choose a protester and navigate obstacles through a fast-paced run.",
      challenge:
        "Create an engaging game experience that is easy to start and playable with keyboard controls or mobile gestures.",
      solution:
        "A browser-based runner experience with character selection, lane changes, jumping, sliding and restart controls.",
      capabilities: [
        "Character selection",
        "Lane switching",
        "Jump and slide controls",
        "Obstacle avoidance",
      ],
      stack: [
        "Interactive Web Game",
        "Browser Gameplay",
        "Keyboard Controls",
        "Mobile Gestures",
      ],
    },
    {
      id: "apex-forge-gym",
      category: ["fitness", "cloud"],
      number: "08",
      label: "Fitness & Gym",
      title: "Apex Forge – Fitness & Athletic Club",
      demoUrl: "https://magical-choux-73bb13.netlify.app/",
      image: gymImage,
      alt: "Gym training floor with dumbbell racks and fitness equipment",
      intro:
        "A fitness club website showcasing training programs, facilities, coaches, membership options and a free-session enquiry experience.",
      challenge:
        "Present gym programs, membership information and club facilities in one clear, engaging website experience.",
      solution:
        "A responsive athletic-club website with program sections, gallery, class information, membership plans, BMI calculator and free-session form.",
      capabilities: [
        "Training programs and classes",
        "Trainer and facility showcase",
        "Membership plans",
        "BMI calculator and free-trial form",
      ],
      stack: [
        "Responsive Web Design",
        "Interactive UI",
        "BMI Calculator",
        "Netlify Hosting",
      ],
    },
  ];

  const visibleProjects = projects.filter(
    (project) =>
      activeCategory === "all" || project.category.includes(activeCategory),
  );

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
                <span className="inline-block w-2 h-2 rounded-full bg-primary"></span>
                <span>SELECTED PROJECTS & DIGITAL CAPABILITIES</span>
              </div>

              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface max-w-4xl tracking-tight">
                Exploring Digital Solutions Through
                <span className="text-blue-500 font-semibold"> Projects.</span>
              </h1>

              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mt-6">
                Explore selected TRIONCE projects and illustrative concepts
                across web development, e-commerce, cloud platforms, healthcare,
                AI automation, industrial IoT and property technology. Each
                project highlights a practical digital experience and the
                technologies used or considered for it.
              </p>

              <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mt-14">
                {[
                  ["Discovery", "Understand business goals and user needs"],
                  [
                    "Design & Build",
                    "Create practical, scalable digital products",
                  ],
                  ["Improve", "Iterate through feedback and testing"],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col items-center justify-center text-center"
                  >
                    <span className="font-headline-md text-headline-md text-primary">
                      {title}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant mt-2">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="sticky top-20 z-40 bg-surface-container-lowest/90 backdrop-blur-md shadow-sm py-4">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto scrollbar-none py-1">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={activeCategory === category.id}
                    className={`whitespace-nowrap px-4 py-2 rounded-full font-label-sm text-label-sm transition-all duration-200 ${
                      activeCategory === category.id
                        ? "bg-primary text-on-primary shadow-sm"
                        : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"
                    }`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
              <div className="hidden lg:flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm shrink-0">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span aria-live="polite">
                  Showing {visibleProjects.length}{" "}
                  {visibleProjects.length === 1 ? "project" : "projects"}
                </span>
              </div>
            </div>
          </section>

          <section className="w-full bg-surface-container-low py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300"
                >
                  <div className="lg:col-span-5 relative w-full flex items-center justify-center self-center p-3 sm:p-4 lg:p-3">
                    <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-slate-100">
                      {project.image ? (
                        <img
                          className="absolute inset-0 w-full h-full object-contain object-center"
                          src={project.image}
                          alt={project.alt}
                          loading="lazy"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-800 text-white">
                          <span className="material-symbols-outlined text-5xl mb-3">
                            sports_esports
                          </span>
                          <span className="text-xs tracking-[0.25em] text-indigo-200 mb-3">
                            STUDENTS UNITE
                          </span>
                          <span className="text-2xl sm:text-3xl font-bold leading-tight">
                            द जंतर मंतर रन
                          </span>
                          <span className="mt-2 text-xs sm:text-sm tracking-widest text-indigo-200">
                            THE JANTAR MANTAR RUN
                          </span>
                          <span className="mt-5 px-5 py-2 rounded-full border border-white/60 text-sm font-semibold">
                            PLAY GAME ↗
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded bg-white text-blue-600 text-xs shadow-sm">
                          {project.label}
                        </span>
                        <span className="px-2.5 py-1 rounded bg-slate-950/80 text-white text-xs backdrop-blur-sm">
                          {project.demoUrl
                            ? "Live Project"
                            : "Illustrative Concept"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
                          {project.demoUrl
                            ? "TRIONCE LIVE PROJECT"
                            : "TRIONCE PROJECT CONCEPT"}{" "}
                          {project.number}
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          {project.demoUrl
                            ? "Deployed website"
                            : "Example use case"}
                        </span>
                      </div>

                      <h2 className="font-headline-md text-headline-md text-on-surface mb-3">
                        {project.title}
                      </h2>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
                        {project.intro}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-surface-container-low p-4 rounded-lg">
                          <span className="font-label-sm text-label-sm text-error uppercase font-semibold flex items-center gap-1 mb-1">
                            Challenge
                          </span>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {project.challenge}
                          </p>
                        </div>
                        <div className="bg-surface-container-low p-4 rounded-lg">
                          <span className="font-label-sm text-label-sm text-primary uppercase font-semibold flex items-center gap-1 mb-1">
                            Possible approach
                          </span>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-surface-container p-4 rounded-lg">
                          <h3 className="font-label-sm text-label-sm text-on-surface font-semibold mb-2">
                            Potential features
                          </h3>
                          <ul className="space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
                            {project.capabilities.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-surface-container p-4 rounded-lg">
                          <h3 className="font-label-sm text-label-sm text-on-surface font-semibold mb-2">
                            {project.id === "apex-forge-gym"
                              ? "Platform & highlights"
                              : project.demoUrl
                                ? "Technology stack"
                                : "Example technologies"}
                          </h3>
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((item) => (
                              <span
                                key={item}
                                className="px-2.5 py-1 rounded bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/30">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Scope and technology depend on project requirements.
                      </span>

                      <div className="flex flex-wrap items-center gap-4">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:opacity-90 transition-opacity"
                          >
                            View Live Demo
                            <span className="material-symbols-outlined text-body-lg">
                              open_in_new
                            </span>
                          </a>
                        )}

                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                        >
                          Discuss a similar project
                          <span className="material-symbols-outlined text-body-lg">
                            arrow_forward
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {visibleProjects.length === 0 && (
                <p className="text-center text-on-surface-variant">
                  No projects found in this category.
                </p>
              )}
            </div>
          </section>

          <section className="w-full bg-surface-container-lowest py-20 border-b border-outline-variant/20">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
                <span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-widest mb-3">
                  HOW WE WORK
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  A Clear Process From Idea to Launch
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-3">
                  Our approach keeps the project focused on your users, business
                  priorities and long-term maintainability.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    number: "01",
                    title: "Discovery & Planning",
                    description:
                      "Understand the problem, define requirements and agree on a practical project scope.",
                  },
                  {
                    number: "02",
                    title: "Design & Architecture",
                    description:
                      "Plan the user experience, technical structure and integrations before implementation.",
                  },
                  {
                    number: "03",
                    title: "Development & Testing",
                    description:
                      "Build in manageable stages and test functionality, responsiveness and reliability.",
                  },
                  {
                    number: "04",
                    title: "Launch & Iteration",
                    description:
                      "Prepare deployment, share project handover details and identify future improvements.",
                  },
                ].map((step) => (
                  <div
                    key={step.number}
                    className="bg-surface-container-low p-8 rounded-xl shadow-sm flex flex-col"
                  >
                    <span className="font-headline-lg text-headline-lg text-surface-tint/60">
                      {step.number}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mt-4 mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="w-full bg-surface-container-lowest py-20 border-t border-outline-variant/30">
            <div className="max-w-5xl mx-auto px-6 lg:px-12">
              <div className="bg-linear-to-br from-primary to-inverse-surface rounded-2xl p-8 lg:p-14 text-on-primary shadow-xl relative overflow-hidden">
                <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none"></div>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <span className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest/15 backdrop-blur-sm text-on-primary font-label-sm text-label-sm mb-6">
                    LET'S BUILD SOMETHING USEFUL
                  </span>
                  <h2 className="font-headline-lg text-headline-lg max-w-2xl leading-tight">
                    Have a Digital Product Idea?
                  </h2>
                  <p className="font-body-lg text-body-lg text-surface-container mt-4 max-w-xl">
                    Tell us about your goals. TRIONCE can help you explore the
                    right website, web application, automation or digital
                    platform for your business.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto">
                    <Link
                      to="/contact"
                      className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg hover:bg-surface-container transition-colors shadow-md text-center"
                    >
                      Start a Conversation
                    </Link>
                    <Link
                      to="/services"
                      className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-surface-container-lowest/40 text-on-primary font-label-lg text-label-lg hover:bg-surface-container-lowest/10 transition-colors text-center"
                    >
                      Explore Our Services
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

export default OurWork;
