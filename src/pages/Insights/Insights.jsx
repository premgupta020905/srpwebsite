import { useEffect, useState } from "react";

function Insights() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  useEffect(() => {
    const title = "Technology Insights & Software Engineering Guides | TRIONCE";

    const description =
      "Explore TRIONCE technology insights on AI, cloud architecture, cybersecurity, FinOps, software engineering and modern web development. Read practical guides and technical explainers.";

    document.title = title;

    const setMeta = (key, content, attribute = "name") => {
      let element = document.querySelector(`meta[${attribute}="${key}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Basic SEO
    setMeta("description", description);
    setMeta("robots", "index, follow");

    // Open Graph
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:url", "https://trionce.in/insights", "property");
    setMeta("og:site_name", "TRIONCE", "property");

    // Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = "https://trionce.in/insights";
  }, []);

  return (
    <>
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <section className="relative w-full px-6 lg:px-12 py-16 bg-surface overflow-hidden">
            <div className="absolute -top-24 right-0 w-145 h-145 bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none z-0"></div>
            <div className="absolute top-1/2 left-0 w-95 h-95 bg-secondary-fixed/20 rounded-full blur-3xl pointer-events-none z-0"></div>
            <div className="relative max-w-7xl mx-auto flex flex-col gap-10 z-10">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container text-primary font-label-sm text-label-sm uppercase tracking-wider rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                  Research, Architecture & Engineering Insights
                </span>
                <span className="hidden sm:inline-block font-label-sm text-label-sm text-outline ">
                  PRACTICAL GUIDES // TECHNOLOGY
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8 flex flex-col gap-4">
                  <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight leading-[1.08]">
                    Navigating Enterprise Tech Frontiers with Rigor.
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                    Explore practical perspectives, technical explainers and
                    implementation considerations across modern software, cloud
                    platforms, AI and digital product engineering.
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <div className="inline-flex items-center gap-3 bg-surface-container-lowest p-3 rounded-xl shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[22px]">
                        verified
                      </span>
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface">
                        Standard of Rigor
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Practical Concepts & Technical Guidance
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-2">
                <div className="relative w-full max-w-4xl bg-surface-container-lowest rounded-xl shadow-md p-1.5 flex items-center">
                  <span className="material-symbols-outlined text-outline ml-3 mr-2">
                    search
                  </span>
                  <input
                    className="w-full bg-transparent text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none py-2 px-1"
                    id="insights-search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search articles, blueprints, benchmarks, or stack guides (e.g. Kafka, RAG, FinOps)..."
                    type="text"
                  />
                  <button
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-lg text-label-lg transition hover:bg-primary-container shadow-sm"
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("all");
                    }}
                  >
                    <span>Filter</span>
                    <span className="material-symbols-outlined text-[16px]">
                      tune
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    className={`bg-surface-container-low text-on-surface-variant ${activeCategory === "all" ? "bg-primary text-on-primary shadow-sm" : ""}`}
                    data-filter="all"
                    onClick={() => setActiveCategory("all")}
                  >
                    All Insights
                  </button>
                  <button
                    className={`bg-surface-container-low text-on-surface-variant ${activeCategory === "cloud" ? "bg-primary text-on-primary shadow-sm" : ""}`}
                    data-filter="cloud"
                    onClick={() => setActiveCategory("cloud")}
                  >
                    Cloud Architecture
                  </button>
                  <button
                    className={`bg-surface-container-low text-on-surface-variant ${activeCategory === "ai" ? "bg-primary text-on-primary shadow-sm" : ""}`}
                    data-filter="ai"
                    onClick={() => setActiveCategory("ai")}
                  >
                    Generative AI & LLMs
                  </button>
                  <button
                    className={`bg-surface-container-low text-on-surface-variant ${activeCategory === "fintech" ? "bg-primary text-on-primary shadow-sm" : ""}`}
                    data-filter="fintech"
                    onClick={() => setActiveCategory("fintech")}
                  >
                    FinTech & Core Banking
                  </button>
                  <button
                    className={`bg-surface-container-low text-on-surface-variant ${activeCategory === "security" ? "bg-primary text-on-primary shadow-sm" : ""}`}
                    data-filter="security"
                    onClick={() => setActiveCategory("security")}
                  >
                    Security & Mesh
                  </button>
                  <button
                    className={`bg-surface-container-low text-on-surface-variant ${activeCategory === "frontend" ? "bg-primary text-on-primary shadow-sm" : ""}`}
                    data-filter="frontend"
                    onClick={() => setActiveCategory("frontend")}
                  >
                    Modern Frontends
                  </button>
                  <button
                    className={`bg-surface-container-low text-on-surface-variant ${activeCategory === "leadership" ? "bg-primary text-on-primary shadow-sm" : ""}`}
                    data-filter="leadership"
                    onClick={() => setActiveCategory("leadership")}
                  >
                    Engineering Culture
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
                <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="text-headline-lg font-headline-lg text-primary tracking-tight">
                    Explore
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    Technical Topics
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Guides across modern technology domains
                  </div>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="text-headline-lg font-headline-lg text-primary tracking-tight">
                    Build
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    Better Decisions
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Understand trade-offs before choosing a solution
                  </div>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="text-headline-lg font-headline-lg text-secondary tracking-tight">
                    Learn
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    Emerging Technologies
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Explore tools, platforms and engineering approaches
                  </div>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="text-headline-lg font-headline-lg text-primary tracking-tight">
                    Apply
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    Practical Learning
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Turn technical concepts into informed next steps
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full px-6 lg:px-12 py-10 bg-surface-container-low">
            <div className="max-w-7xl mx-auto">
              <div className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 transition hover:shadow-xl">
                <div className="lg:col-span-6 relative p-8 lg:p-12 bg-primary flex flex-col justify-between text-on-primary overflow-hidden min-h-105">
                  <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg
                      className="w-full h-full"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern
                          height="24"
                          id="grid-dots"
                          patternUnits="userSpaceOnUse"
                          width="24"
                        >
                          <circle
                            cx="2"
                            cy="2"
                            fill="currentColor"
                            r="1.5"
                          ></circle>
                        </pattern>
                      </defs>
                      <rect
                        fill="url(#grid-dots)"
                        height="Apply"
                        width="Apply"
                      ></rect>
                    </svg>
                  </div>
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-lowest/15 backdrop-blur-md text-on-primary font-label-sm text-label-sm uppercase tracking-wider rounded-lg">
                      <span className="material-symbols-outlined text-[16px] text-secondary-container">
                        schema
                      </span>
                      ILLUSTRATIVE ARCHITECTURE
                    </span>
                    <span className="font-mono text-xs text-on-primary-container tracking-wider">
                      ILLUSTRATIVE FLOW
                    </span>
                  </div>

                  <div className="relative z-10 my-6 p-5 bg-surface-container-lowest/10 backdrop-blur-md rounded-xl">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-on-primary/10">
                      <span className="font-label-sm text-label-sm text-on-primary">
                        High-Throughput Partition Architecture
                      </span>
                      <span className="font-mono text-xs text-secondary-container">
                        EVENT-DRIVEN DESIGN
                      </span>
                    </div>

                    <div className="w-full h-28 flex items-center justify-center">
                      <svg
                        className="w-full h-full"
                        fill="none"
                        viewBox="0 0 400 100"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          fill="currentColor"
                          fillOpacity="0.2"
                          height="36"
                          rx="4"
                          width="70"
                          x="10"
                          y="32"
                        ></rect>
                        <text
                          fill="white"
                          fontFamily="DM Sans"
                          fontSize="10"
                          textAnchor="middle"
                          x="45"
                          y="54"
                        >
                          Ingress API
                        </text>

                        <path
                          d="M80 50 H120"
                          stroke="#37d0fd"
                          strokeDasharray="4 2"
                          strokeWidth="2"
                        ></path>

                        <rect
                          fill="#002899"
                          height="60"
                          rx="4"
                          stroke="#37d0fd"
                          strokeWidth="1.5"
                          width="100"
                          x="120"
                          y="20"
                        ></rect>
                        <text
                          fill="white"
                          fontFamily="DM Sans"
                          fontSize="11"
                          fontWeight="bold"
                          textAnchor="middle"
                          x="170"
                          y="44"
                        >
                          Kafka Broker
                        </text>
                        <text
                          fill="#afbcff"
                          fontFamily="DM Sans"
                          fontSize="9"
                          textAnchor="middle"
                          x="170"
                          y="62"
                        >
                          32 Partitions
                        </text>

                        <path
                          d="M220 40 H260"
                          stroke="#37d0fd"
                          strokeWidth="2"
                        ></path>
                        <path
                          d="M220 60 H260"
                          stroke="#37d0fd"
                          strokeWidth="2"
                        ></path>

                        <rect
                          fill="currentColor"
                          fillOpacity="0.25"
                          height="32"
                          rx="4"
                          width="120"
                          x="260"
                          y="14"
                        ></rect>
                        <text
                          fill="white"
                          fontFamily="DM Sans"
                          fontSize="10"
                          textAnchor="middle"
                          x="320"
                          y="34"
                        >
                          Go Ledger Worker A
                        </text>
                        <rect
                          fill="currentColor"
                          fillOpacity="0.25"
                          height="32"
                          rx="4"
                          width="120"
                          x="260"
                          y="54"
                        ></rect>
                        <text
                          fill="white"
                          fontFamily="DM Sans"
                          fontSize="10"
                          textAnchor="middle"
                          x="320"
                          y="74"
                        >
                          Go Ledger Worker B
                        </text>
                      </svg>
                    </div>
                    <div className="flex items-center justify-between text-xs text-on-primary-container pt-2">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-secondary-container"></span>{" "}
                        Reliable message handling
                      </span>
                      <span>Distributed service design</span>
                    </div>
                  </div>
                  <div className="relative z-10 flex items-center justify-between text-xs text-on-primary-container">
                    <span>Conceptual architecture example</span>
                    <span className="font-mono">
                      TOPIC: EVENT-DRIVEN SYSTEMS
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm uppercase tracking-wider rounded-lg">
                        Architecture Guide
                      </span>
                      <span className="text-on-surface-variant font-label-sm text-label-sm">
                        • Architecture Guide
                      </span>
                    </div>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-snug">
                      Understanding Event-Driven Architecture with Kafka and
                      Microservices
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      An overview of how event-driven systems use message
                      brokers, independent services and asynchronous
                      communication. Consider partitioning, message ordering,
                      retries, observability and data consistency when designing
                      a distributed application.
                    </p>

                    <div className="grid grid-cols-3 gap-3 my-2 p-3 bg-surface-container-low rounded-lg">
                      <div>
                        <div className="font-headline-sm text-headline-sm text-primary font-bold">
                          Kafka
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Event Streaming
                        </div>
                      </div>
                      <div>
                        <div className="font-headline-sm text-headline-sm text-primary font-bold">
                          Async
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Communication
                        </div>
                      </div>
                      <div>
                        <div className="font-headline-sm text-headline-sm text-primary font-bold">
                          Design
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Considerations
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div>
                        <div className="font-label-lg text-label-lg text-on-surface">
                          TRIONCE Editorial
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Technology Insights
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-surface-container-high transition"
                        href="/contact"
                        title="Discuss this topic"
                      >
                        <span className="material-symbols-outlined text-lg">
                          download
                        </span>
                        <span>Explore Services</span>
                      </a>
                      <a
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-on-primary font-label-lg text-label-lg rounded-lg hover:bg-primary-container transition shadow-sm"
                        href="/contact"
                      >
                        <span>Contact TRIONCE</span>
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full px-6 lg:px-12 py-16 bg-surface">
            <div className="max-w-7xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="font-label-sm text-label-sm text-primary uppercase tracking-wider mb-2 font-semibold">
                    Practical Learning Blueprints
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                    Explore Technology Insights
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  Explore introductory guides and practical considerations for
                  teams planning, building and improving digital products.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <article
                  className="insight-card flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-lg transition"
                  data-category="ai"
                  style={{
                    display:
                      (activeCategory === "all" || activeCategory === "ai") &&
                      (!searchQuery ||
                        "generative ai & llms 14 min read RAG concepts evaluating enterprise rag architectures: hybrid vector search vs. fine-tuned slms in high-compliance enclaves direct empirical comparison between langchain/llamaindex vector retrievers and specialized 8b parameter models for offline air-gapped sovereign environments. vm vikram malhotra ceo & enterprise architect read chevron_right".includes(
                          searchQuery.toLowerCase(),
                        ))
                        ? "flex"
                        : "none",
                  }}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg">
                        Generative AI & LLMs
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        AI Guide
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        alt="Digital concept illustration of vector search embeddings and dense neural network clusters illuminated in deep cobalt blue and cyan high-tech abstract style"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuADriK4_pW2Wngqi7yQxejOl22vdh6pI431gSmAubmEuGiCsGJmgUSIaoI4BuZGSCmUXTy3AF_z3FkgowNYzTyG5_8QsMWZBJybQnVNcJt1aR-ghzZnOspofbMDVZ4r0E-nFM4Lyi7NfIoVV10tOXupehJFVn3JqznACqpxMlnoLl9B6A4RWbUvLBrbHTwzx71Lv9X4Y-hX4vR0eg0Hvvw2AZHTEphOzBAMtHYJpqE"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        RAG CONCEPT
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Understanding Retrieval-Augmented Generation (RAG) for
                      Business Applications
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Learn how retrieval, embeddings and language models can
                      work together to ground AI-generated responses in relevant
                      information.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          TRIONCE Editorial
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          AI & Application Development
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="/contact"
                    >
                      <span>Read</span>
                      <span className="material-symbols-outlined text-[16px] ml-0.5">
                        chevron_right
                      </span>
                    </a>
                  </div>
                </article>

                <article
                  className="insight-card flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-lg transition"
                  data-category="cloud"
                  style={{
                    display:
                      (activeCategory === "all" ||
                        activeCategory === "cloud") &&
                      (!searchQuery ||
                        "cloud economics 11 min read cloud cost optimization finops in multi-region kubernetes: cloud cost visibility and resource optimization implementing karpenter autoscaling, graviton instance migration, and automated horizontal pod autoscaler (hpa) right-sizing for high-availability enterprise services. as ananya sen head of global operations read chevron_right".includes(
                          searchQuery.toLowerCase(),
                        ))
                        ? "flex"
                        : "none",
                  }}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg">
                        Cloud Economics
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Cloud Guide
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        alt="Modern server room telemetry screen displaying cloud computing cost graphs and Kubernetes pod nodes glowing with cool blue LED lighting"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa4J_y-LbZMhEGMaG5XjHKw9Qa4n6YbWjvJE_tLP8J7LCA1flcT0IQxsZJWKkfMRQ7UogQH8GKwZO6YjC-IaestUHln0tkOSspU7tN-zrTpRzOxqopC-XQIGzo44YGuhXdhGFwWQ19kFxMGhpPBObg6uEpAMcyyqeMN_J0ACVPL_O9e-Q9mxHTY_P0W5IV6bkOob0AvwbL8GST6xe-l8I3QL7TWuiWqm65ikXDjRg"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-secondary-container px-2 py-0.5 rounded font-mono text-[10px]">
                        FINOPS CONCEPT
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Cloud Cost Optimization: FinOps Practices for Growing
                      Applications
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Understand cloud cost visibility, resource sizing,
                      autoscaling and usage monitoring to make infrastructure
                      spending easier to manage.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          TRIONCE Editorial
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Cloud Architecture
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="/contact"
                    >
                      <span>Read</span>
                      <span className="material-symbols-outlined text-[16px] ml-0.5">
                        chevron_right
                      </span>
                    </a>
                  </div>
                </article>

                <article
                  className="insight-card flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-lg transition"
                  data-category="frontend"
                  style={{
                    display:
                      (activeCategory === "all" ||
                        activeCategory === "frontend") &&
                      (!searchQuery ||
                        "modern frontends 16 min read frontend rendering approaches edge rendering at scale: benchmarking next.js 15, qwik, and remix on global cdns for tier-1 retail stress-testing streaming ssr, resumability, and optimistic cache warming against frontend rendering and delivery approaches. ms marcus sterling vp of product read chevron_right".includes(
                          searchQuery.toLowerCase(),
                        ))
                        ? "flex"
                        : "none",
                  }}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg">
                        Modern Frontends
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Frontend Guide
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        alt="Editorial visual of modern high performance browser runtime and mobile UI render benchmarks showing millisecond response times and sleek responsive code windows"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_4TvGhPXF8EiUYz1z2U6RW-Nvb4uL6comxsru2u6JACUnVdTekvkQWocaWOBLg2VYWk5pPMQUoAfzN7WhDpBLuWM1W8lwRQHWbq3uamedycX9d8tcs88hEinTrf-55hoqBBJuF_FLxvx0wokqrrpCdnMKKlV2T7yt5RVJA0eoAkPg-6QWaIgZopjB08Q9L07jcMmur7yZT1qGO0qGbj0qN41DnazNWNmct3Ibm7g"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        FRONTEND CONCEPT
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Modern Frontend Development: Comparing Rendering
                      Approaches
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Explore client-side rendering, server-side rendering,
                      static generation and the trade-offs that influence
                      frontend performance and user experience.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          TRIONCE Editorial
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Web Development
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="/contact"
                    >
                      <span>Read</span>
                      <span className="material-symbols-outlined text-[16px] ml-0.5">
                        chevron_right
                      </span>
                    </a>
                  </div>
                </article>

                <article
                  className="insight-card flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-lg transition"
                  data-category="security"
                  style={{
                    display:
                      (activeCategory === "all" ||
                        activeCategory === "security") &&
                      (!searchQuery ||
                        "security & mesh 21 min read zero-trust security principles: auditing service-to-service mtls in istio service mesh practical blueprint for cryptographic spiffe/spire microsegmentation, automated certificate rotators, and zero-knowledge ingress proxy logging. dv david vance staff security architect read chevron_right".includes(
                          searchQuery.toLowerCase(),
                        ))
                        ? "flex"
                        : "none",
                  }}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg">
                        Security & Mesh
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Security Guide
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        alt="Conceptual cryptographic security visual with glowing digital identity tokens and TLS handshake network nodes in technical cobalt and steel aesthetics"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvciAJ0g0OCuoCDiMG2sXA1OolYy6Jfx7yys902WuMFGl3WoB6NsRM9PCswFKSV9r06bUKvJowaNLZn7w8rXX2rXt4AI5x3MZfWEy8qprAXMpBp-ClNqcxIkZ_N11B3uu34h-AUiOt6isR9k2irI8fqyD4rI6qgv9YGG7lAQRkcHDE0QkWzPbPH3yZ301ImtfNCaFEK9d7mFjdBvi-Sa0AHjlSc5Tuvd-7xsL53yI"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-secondary-container px-2 py-0.5 rounded font-mono text-[10px]">
                        SECURITY CONCEPT
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Zero-Trust Security: Identity, Access and Service
                      Communication
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Review the principles behind least-privilege access,
                      service identity, mutual TLS and secure communication
                      between application components.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          TRIONCE Editorial
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Security & Infrastructure
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="/contact"
                    >
                      <span>Read</span>
                      <span className="material-symbols-outlined text-[16px] ml-0.5">
                        chevron_right
                      </span>
                    </a>
                  </div>
                </article>

                <article
                  className="insight-card flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-lg transition"
                  data-category="cloud"
                  style={{
                    display:
                      (activeCategory === "all" ||
                        activeCategory === "cloud") &&
                      (!searchQuery ||
                        "data & iot edge 13 min read inference: 12ms edge computer vision with tensorrt: real-time anomaly detection on industrial shop floors deploying quantised yolov10 models to edge gateways with zero external internet dependencies, achieving edge computer vision concepts. ks kinetix squad iot & robotics research read chevron_right".includes(
                          searchQuery.toLowerCase(),
                        ))
                        ? "flex"
                        : "none",
                  }}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg">
                        Data & IoT Edge
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Edge AI Guide
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        alt="Industrial robotic production line monitored by augmented reality computer vision telemetry screens in a pristine smart factory facility"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpkos_FEvitM5CjVlcEL56OL6CE9FEhaYbjK3ddkhZbHs245U86Q-oNSMqmEGMhySy2t3grlXx1mdp6jgF32k6b4Lh11WbwxOM8dKaNq____uzlIMVi5clYVkAnwai0DJBK5S7kmwMKq6vL-SvMqyxBzl6h36EoC9ON-uxM_KXv5JJ_VVGZC4fCFniEaVd7pNQHIkyKs_jrMW8maGn-hTN5id4ijFl7c_TIPWbsEY"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        EDGE AI CONCEPT
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Edge AI and Computer Vision: An Introduction
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Learn how computer vision models can process image data
                      near its source, and consider deployment, hardware,
                      latency and monitoring requirements.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          TRIONCE Editorial
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          AI & Emerging Technology
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="/contact"
                    >
                      <span>Read</span>
                      <span className="material-symbols-outlined text-[16px] ml-0.5">
                        chevron_right
                      </span>
                    </a>
                  </div>
                </article>

                <article
                  className="insight-card flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-lg transition"
                  data-category="leadership"
                  style={{
                    display:
                      (activeCategory === "all" ||
                        activeCategory === "leadership") &&
                      (!searchQuery ||
                        "engineering culture 9 min read cadence: 14 days the 2-week production cadence: how high-assurance squads eliminate deployment fear and bureaucracy replacing 60-page change review board approvals with automated canary verification, contractual schema checks, and feature toggle guardrails. pl agile pod lead principal engineering staff read chevron_right".includes(
                          searchQuery.toLowerCase(),
                        ))
                        ? "flex"
                        : "none",
                  }}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg">
                        Engineering Culture
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Engineering Guide
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        alt="Modern collaborative tech engineering squad working around dual screen workstations in an architectural glass office with system architecture diagrams"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWVhj3YRdDbvrdsZuL6Fp_6j32ADF-a82AzCa5ildmGriiLS27SbXctvrex-4MJZEkxdJLRDDhOoY5qHNTiRsdsYkEo_2P1DTvla-q5o87N8cpV48VHw1qPnCw0lFaMtoNVyyhuv3J52kknhFbUF_sLnozA9gf9sX1LE3wfpUBdoAL1re0r0ZEHxFPJlAO1MTNuCZgpgQLDw5e-MvuGCOecHNzx9wNuzUgWMAisM8"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        TEAM WORKFLOW
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Building a Reliable Software Delivery Workflow
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Explore code reviews, automated testing, staged releases,
                      monitoring and rollback planning as parts of a dependable
                      development process.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          TRIONCE Editorial
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Software Engineering
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="/contact"
                    >
                      <span>Read</span>
                      <span className="material-symbols-outlined text-[16px] ml-0.5">
                        chevron_right
                      </span>
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="w-full px-6 lg:px-12 py-16 bg-surface-container-low">
            <div className="max-w-7xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="px-3 py-1 bg-surface-container text-primary font-label-sm text-label-sm uppercase tracking-wider rounded-lg font-semibold">
                    Technology Resources
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-2">
                    Technology Topics & Resources
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                  Use these topic summaries as starting points for further
                  research. They are educational overviews, not published
                  benchmark reports or downloadable research papers.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-8 shadow-md flex flex-col justify-between">
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-secondary-container"></span>
                        <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                          Technology Landscape Overview
                        </span>
                      </div>
                      <span className="font-mono text-xs px-2.5 py-1 bg-surface-container-low text-primary rounded">
                        TOPIC OVERVIEW
                      </span>
                    </div>

                    <div className="relative bg-surface-container-low rounded-xl p-6 overflow-hidden flex flex-col gap-4">
                      <div className="flex items-center justify-between text-xs font-mono text-on-surface-variant">
                        <span>RADAR QUADRANTS</span>
                        <span>ILLUSTRATIVE</span>
                      </div>

                      <div className="grid grid-cols-4 gap-2 text-center text-xs">
                        <div className="p-3 bg-surface-container-lowest rounded-lg">
                          <div className="font-bold text-primary">ADOPT</div>
                          <div className="text-[11px] text-on-surface-variant mt-1">
                            Kafka, Go, Next 15, Istio
                          </div>
                        </div>
                        <div className="p-3 bg-surface-container-lowest rounded-lg">
                          <div className="font-bold text-secondary">TRIAL</div>
                          <div className="text-[11px] text-on-surface-variant mt-1">
                            vLLM, Rust Core, Qwik
                          </div>
                        </div>
                        <div className="p-3 bg-surface-container-lowest rounded-lg">
                          <div className="font-bold text-outline">ASSESS</div>
                          <div className="text-[11px] text-on-surface-variant mt-1">
                            Mojo, WebAssembly
                          </div>
                        </div>
                        <div className="p-3 bg-surface-container-lowest rounded-lg">
                          <div className="font-bold text-error">HOLD</div>
                          <div className="text-[11px] text-on-surface-variant mt-1">
                            Legacy REST ESBs
                          </div>
                        </div>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant pt-2">
                        A starting point for comparing tools and approaches
                        across application architecture, cloud infrastructure,
                        security and developer experience.
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 mt-6 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                      <span className="material-symbols-outlined text-lg text-primary">
                        verified_user
                      </span>
                      <span>
                        Review current documentation and project requirements
                        before selecting tools
                      </span>
                    </div>
                    <a
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label-lg text-label-lg rounded-lg hover:bg-primary-container transition shadow-sm"
                      href="/contact"
                    >
                      <span className="material-symbols-outlined text-lg">
                        file_download
                      </span>
                      <span>Discuss a Technology Project</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col gap-4">
                  <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[26px]">
                          security
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-label-sm text-label-sm text-primary font-bold">
                            TOPIC GUIDE
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            • Planning overview
                          </span>
                        </div>
                        <h4 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                          Generative AI in Business Applications
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Planning considerations for deploying generative AI in
                          business environments.
                        </p>
                      </div>
                    </div>
                    <a
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-primary hover:text-on-primary transition"
                      href="/contact"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        download
                      </span>
                      <span>Ask about resource</span>
                    </a>
                  </div>

                  <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[26px]">
                          account_balance
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-label-sm text-label-sm text-primary font-bold">
                            TOPIC GUIDE
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            • Architecture overview
                          </span>
                        </div>
                        <h4 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                          Modernizing Legacy Applications: Patterns and
                          Trade-offs
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Strangler Fig pattern architectures for legacy
                          mainframe replacement.
                        </p>
                      </div>
                    </div>
                    <a
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-primary hover:text-on-primary transition"
                      href="/contact"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        download
                      </span>
                      <span>Ask about resource</span>
                    </a>
                  </div>

                  <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[26px]">
                          hub
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-label-sm text-label-sm text-primary font-bold">
                            TOPIC GUIDE
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            • Technology overview
                          </span>
                        </div>
                        <h4 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                          Composable Software Architecture: Core Concepts
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          A conceptual overview of service communication and API
                          design options.
                        </p>
                      </div>
                    </div>
                    <a
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-primary hover:text-on-primary transition"
                      href="/contact"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        download
                      </span>
                      <span>Ask about resource</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full px-6 lg:px-12 py-16 bg-surface">
            <div className="max-w-7xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="px-3 py-1 bg-surface-container text-primary font-label-sm text-label-sm uppercase tracking-wider rounded-lg font-semibold">
                    Multimedia Broadcasts
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-2">
                    The Architecture Room
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
                  <span>Explore software, cloud and AI topics</span>
                  <span className="material-symbols-outlined text-lg">
                    podcasts
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-md flex flex-col justify-between group">
                  <div className="relative h-60 w-full overflow-hidden bg-surface-container-high">
                    <img
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt="Modern podcast studio with executive microphones and sound baffles, high end architectural audio recording room with subtle cobalt accent lights"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQUNIQZHdzNkxwnXO5PyFdH49J12v8vZ1QVcnmlyZMXI91djRkI7db4nWA-iqeafAw1RnoSFL8g3dEe2NNlVPlnuqhl4d1RHhsHKslb_nUfxV8zBg5zMRHH4pA0x2-D9uETgnZZfIfnGDyCauczQ7p6_n-C78izrUC4GSgD1vViZj0AGG9AsN7K42H9x53A5F5-q-E0gXx-345Ttk1qZNlAX3LoaQn209v-jTS-A"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-on-surface/80 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-on-primary text-xs font-mono font-bold rounded-lg shadow-sm">
                        TOPIC 01
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-on-primary">
                      <span className="text-xs font-mono bg-on-surface/60 px-2 py-0.5 rounded backdrop-blur-sm">
                        AUDIO TOPIC
                      </span>
                      <a
                        href="/contact"
                        aria-label="Ask TRIONCE about this audio topic"
                        className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center hover:scale-110 transition shadow-lg"
                      >
                        <span className="material-symbols-outlined text-[24px]">
                          play_arrow
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="text-xs text-on-surface-variant font-label-sm">
                      High-Scale Backend Systems · Engineering Podcast
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold hover:text-primary transition cursor-pointer">
                      Designing Scalable Backend Applications with Go and Redis
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      An introductory look at connection management, caching,
                      concurrency and the design choices behind backend
                      services.
                    </p>
                    <div className="pt-4 mt-2 border-t border-outline-variant/30 flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Backend Engineering
                      </span>
                      <a
                        className="inline-flex items-center gap-1 text-primary font-label-sm text-label-sm hover:underline font-semibold"
                        href="/contact"
                      >
                        <span>Watch & Listen</span>
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-md flex flex-col justify-between group">
                  <div className="relative h-60 w-full overflow-hidden bg-surface-container-high">
                    <img
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt="Futuristic data analysis center with large digital displays showing neural network decision paths and multi agent artificial intelligence simulations"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7jgSi4MpiIhB0to5cqmhctfN8tgnha1PQvKDILgod8V7U7sjKRCxFpizE8t42PSAr_6f5z7YfI2i4JRicLUsHX6eZmh8a3LvCDBVp_FZEWe0pGtPP-leI3fau8f7rkI5hg-XJi0O0WslgOebrj-q5j-sJQeBo7knSRPFvnUxreTrbuDL-FAuI5fUTFCddTdxmkQEros1d23tmUnvla3j9UOl-tkjKBEhNQY71nUk"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-on-surface/80 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-on-primary text-xs font-mono font-bold rounded-lg shadow-sm">
                        TOPIC 02
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-on-primary">
                      <span className="text-xs font-mono bg-on-surface/60 px-2 py-0.5 rounded backdrop-blur-sm">
                        VIDEO TOPIC
                      </span>
                      <a
                        href="/contact"
                        aria-label="Ask TRIONCE about this video topic"
                        className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center hover:scale-110 transition shadow-lg"
                      >
                        <span className="material-symbols-outlined text-[24px]">
                          play_arrow
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="text-xs text-on-surface-variant font-label-sm">
                      AI Infrastructure & Fintech · Video Roundtable
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold hover:text-primary transition cursor-pointer">
                      Beyond Prompt Engineering: Understanding AI Agents and
                      Workflows
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Explore how AI agents can use tools, coordinate multi-step
                      tasks and fit into carefully designed business workflows.
                    </p>
                    <div className="pt-4 mt-2 border-t border-outline-variant/30 flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        AI & Application Development
                      </span>
                      <a
                        className="inline-flex items-center gap-1 text-primary font-label-sm text-label-sm hover:underline font-semibold"
                        href="/contact"
                      >
                        <span>Watch & Listen</span>
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full px-6 lg:px-12 py-16 bg-surface-container-low">
            <div className="max-w-5xl mx-auto bg-primary rounded-xl p-8 sm:p-12 text-on-primary shadow-xl relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary-container opacity-50 blur-2xl pointer-events-none"></div>
              <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container opacity-20 blur-2xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col gap-8">
                <div className="flex flex-col gap-3 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-surface-container-lowest/15 backdrop-blur-md font-label-sm text-label-sm uppercase tracking-wider rounded-lg text-secondary-container">
                      The Principal Architect Dispatch
                    </span>
                    <span className="text-xs text-on-primary-container font-mono">
                      BI-WEEKLY EDITION
                    </span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-primary leading-tight">
                    Get Practical Technology Insights from TRIONCE
                  </h2>
                  <p className="font-body-md text-body-md text-on-primary-container leading-relaxed">
                    Follow practical perspectives on web development, software
                    architecture, cloud platforms, automation and AI for
                    business applications.
                  </p>
                </div>

                <form
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                  id="newsletter-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setNewsletterSubmitted(true);
                  }}
                >
                  <div className="relative flex-1">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline">
                      mail
                    </span>
                    <input
                      className="w-full h-12 pl-11 pr-4 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md focus:outline-none shadow-inner"
                      id="newsletter-email"
                      placeholder="Enter your corporate email address..."
                      required=""
                      type="email"
                    />
                  </div>
                  <select
                    aria-label="Your Executive Role"
                    className="h-12 px-4 rounded-lg bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none shadow-inner cursor-pointer"
                    id="newsletter-role"
                  >
                    <option value="cto">CTO / Chief Architect</option>
                    <option value="vp">VP of Engineering</option>
                    <option value="architect">
                      Principal / Staff Architect
                    </option>
                    <option value="director">Director of Technology</option>
                    <option value="lead">Product / Engineering Lead</option>
                  </select>
                  <button
                    className="h-12 px-6 rounded-lg bg-secondary-container text-on-secondary-fixed font-label-lg text-label-lg font-bold hover:brightness-105 transition shadow-md whitespace-nowrap flex items-center justify-center gap-2"
                    type="submit"
                  >
                    <span>Subscribe to Dispatch</span>
                    <span className="material-symbols-outlined text-lg">
                      send
                    </span>
                  </button>
                </form>
                <div
                  className={`p-3 rounded-lg bg-surface-container-lowest text-primary text-sm font-label-lg flex items-center gap-2 ${newsletterSubmitted ? "" : "hidden"}`}
                  id="newsletter-status"
                >
                  <span className="material-symbols-outlined text-primary text-headline-sm">
                    check_circle
                  </span>
                  <span>
                    This newsletter form is a design preview and is not
                    connected to an email subscription service yet.
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between text-xs text-on-primary-container gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-secondary-container">
                      lock
                    </span>
                    <span>
                      Newsletter sign-up will be enabled when an email
                      subscription service is connected.
                    </span>
                  </div>
                  <span className="font-mono">
                    TRIONCE // TECHNOLOGY INSIGHTS
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default Insights;
