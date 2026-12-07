import { useState } from "react";
import { Link } from "react-router-dom";

function Insights() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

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
                  SYS.VOL_2025 // PEER_VERIFIED
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8 flex flex-col gap-4">
                  <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight leading-[1.08]">
                    Navigating Enterprise Tech Frontiers with Rigor.
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                    Original research, architectural blueprints, cloud economics
                    benchmarks, and quarterly technology radars authored by TRIO
                    Principal Architects and Engineering Fellows.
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
                        Reproducible Code & Verified Data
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
                    50+
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    Research Papers
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Archived technical white papers & code
                  </div>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="text-headline-lg font-headline-lg text-primary tracking-tight">
                    120k+
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    CTO & VP Readers
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Global technology executive subscribers
                  </div>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="text-headline-lg font-headline-lg text-secondary tracking-tight">
                    Q1 '25
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    Tech Radar Active
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    40 evaluated frameworks & runtime engines
                  </div>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="text-headline-lg font-headline-lg text-primary tracking-tight">
                    100%
                  </div>
                  <div className="font-label-lg text-label-lg text-on-surface">
                    Peer-Reviewed
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Real production workloads & latency metrics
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
                        height="100%"
                        width="100%"
                      ></rect>
                    </svg>
                  </div>
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-lowest/15 backdrop-blur-md text-on-primary font-label-sm text-label-sm uppercase tracking-wider rounded-lg">
                      <span className="material-symbols-outlined text-[16px] text-secondary-container">
                        schema
                      </span>
                      Production Case Study #408
                    </span>
                    <span className="font-mono text-xs text-on-primary-container tracking-wider">
                      LATENCY: 4.8ms P99
                    </span>
                  </div>

                  <div className="relative z-10 my-6 p-5 bg-surface-container-lowest/10 backdrop-blur-md rounded-xl">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-on-primary/10">
                      <span className="font-label-sm text-label-sm text-on-primary">
                        High-Throughput Partition Architecture
                      </span>
                      <span className="font-mono text-xs text-secondary-container">
                        15,000 TPS Target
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
                        Zero Data Loss (RPO=0)
                      </span>
                      <span>Multi-Region Active-Active</span>
                    </div>
                  </div>
                  <div className="relative z-10 flex items-center justify-between text-xs text-on-primary-container">
                    <span>
                      Production Deployment: Tier-1 Swiss Custody Bank
                    </span>
                    <span className="font-mono">BENCH_ID: KFK-GO-2025</span>
                  </div>
                </div>

                <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm uppercase tracking-wider rounded-lg">
                        2025 Enterprise Tech Radar
                      </span>
                      <span className="text-on-surface-variant font-label-sm text-label-sm">
                        • 18 Min Read
                      </span>
                    </div>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-snug">
                      Deconstructing Monolithic Core Banking: Event-Driven Kafka
                      Topologies & Sub-10ms Settlement at Scale
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      A comprehensive architectural post-mortem on decomposing a
                      15-year-old core banking ledger into autonomous Go
                      microservices, handling 15,000 TPS with zero-downtime
                      blue/green cutover and audited multi-region ledger
                      replication.
                    </p>

                    <div className="grid grid-cols-3 gap-3 my-2 p-3 bg-surface-container-low rounded-lg">
                      <div>
                        <div className="font-headline-sm text-headline-sm text-primary font-bold">
                          15k
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Sustained TPS
                        </div>
                      </div>
                      <div>
                        <div className="font-headline-sm text-headline-sm text-primary font-bold">
                          &lt; 4.8ms
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          P99 Latency
                        </div>
                      </div>
                      <div>
                        <div className="font-headline-sm text-headline-sm text-primary font-bold">
                          0.00%
                        </div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Cutover Downtime
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        className="w-11 h-11 rounded-full object-cover shadow-sm"
                        data-alt="Close up professional editorial portrait of Dr Elena Rostova, European female CTO in navy blazer with glasses, sophisticated engineering executive studio setting"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYnnsasoJUfCNHSMMyLBC6xvfjUyUpMORewWiUJO35OV6ciVKUysChrHpkzz9zkBOEeQzhntB9x15jlmmikm-N7UfW7qoGmZJoUjFjiEraKyhLxzy7GOTMRZse1s7CmlEeoEY-GbCq3ZrfKEgLlEMMIbkH_L6sJl-D59bb8q_gds72FN0Sg0PU9s7a8g9_gaKTFqg5EEjbgaAV4J6aRl3vqeQW9KDjIiHOBCn2wKY"
                      />
                      <div>
                        <div className="font-label-lg text-label-lg text-on-surface">
                          Dr. Elena Rostova
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          CTO & Head of AI · Feb 2025
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-surface-container-high transition"
                        href="#"
                        title="Download Full Blueprint"
                      >
                        <span className="material-symbols-outlined text-lg">
                          download
                        </span>
                        <span>Blueprint (PDF)</span>
                      </a>
                      <a
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-on-primary font-label-lg text-label-lg rounded-lg hover:bg-primary-container transition shadow-sm"
                        href="#"
                      >
                        <span>Read Deep-Dive</span>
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
                    Peer-Reviewed Blueprints
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                    Curated Insight Streams
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  Field-tested architectural post-mortems, benchmark
                  regressions, and executive playbooks designed for
                  mission-critical software.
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
                        "generative ai & llms 14 min read accuracy: 98.4% evaluating enterprise rag architectures: hybrid vector search vs. fine-tuned slms in high-compliance enclaves direct empirical comparison between langchain/llamaindex vector retrievers and specialized 8b parameter models for offline air-gapped sovereign environments. vm vikram malhotra ceo & enterprise architect read chevron_right".includes(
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
                        14 Min Read
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        data-alt="Digital concept illustration of vector search embeddings and dense neural network clusters illuminated in deep cobalt blue and cyan high-tech abstract style"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuADriK4_pW2Wngqi7yQxejOl22vdh6pI431gSmAubmEuGiCsGJmgUSIaoI4BuZGSCmUXTy3AF_z3FkgowNYzTyG5_8QsMWZBJybQnVNcJt1aR-ghzZnOspofbMDVZ4r0E-nFM4Lyi7NfIoVV10tOXupehJFVn3JqznACqpxMlnoLl9B6A4RWbUvLBrbHTwzx71Lv9X4Y-hX4vR0eg0Hvvw2AZHTEphOzBAMtHYJpqE"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        ACCURACY: 98.4%
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Evaluating Enterprise RAG Architectures: Hybrid Vector
                      Search vs. Fine-Tuned SLMs in High-Compliance Enclaves
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Direct empirical comparison between LangChain/LlamaIndex
                      vector retrievers and specialized 8B parameter models for
                      offline air-gapped sovereign environments.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                        VM
                      </div>
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          Vikram Malhotra
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          CEO & Enterprise Architect
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="#"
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
                        "cloud economics 11 min read savings: $412k/yr finops in multi-region kubernetes: how we eliminated 42% of aws compute waste across 120 pods implementing karpenter autoscaling, graviton instance migration, and automated horizontal pod autoscaler (hpa) right-sizing for high-availability enterprise services. as ananya sen head of global operations read chevron_right".includes(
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
                        11 Min Read
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        data-alt="Modern server room telemetry screen displaying cloud computing cost graphs and Kubernetes pod nodes glowing with cool blue LED lighting"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa4J_y-LbZMhEGMaG5XjHKw9Qa4n6YbWjvJE_tLP8J7LCA1flcT0IQxsZJWKkfMRQ7UogQH8GKwZO6YjC-IaestUHln0tkOSspU7tN-zrTpRzOxqopC-XQIGzo44YGuhXdhGFwWQ19kFxMGhpPBObg6uEpAMcyyqeMN_J0ACVPL_O9e-Q9mxHTY_P0W5IV6bkOob0AvwbL8GST6xe-l8I3QL7TWuiWqm65ikXDjRg"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-secondary-container px-2 py-0.5 rounded font-mono text-[10px]">
                        SAVINGS: $412K/YR
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      FinOps in Multi-Region Kubernetes: How We Eliminated 42%
                      of AWS Compute Waste Across 120 Pods
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Implementing Karpenter autoscaling, Graviton instance
                      migration, and automated horizontal pod autoscaler (HPA)
                      right-sizing for high-availability enterprise services.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">
                        AS
                      </div>
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          Ananya Sen
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Head of Global Operations
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="#"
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
                        "modern frontends 16 min read ttfb: 38ms global edge rendering at scale: benchmarking next.js 15, qwik, and remix on global cdns for tier-1 retail stress-testing streaming ssr, resumability, and optimistic cache warming against 2.5 million synthetic user sessions across 14 geographical regions. ms marcus sterling vp of product read chevron_right".includes(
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
                        16 Min Read
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        data-alt="Editorial visual of modern high performance browser runtime and mobile UI render benchmarks showing millisecond response times and sleek responsive code windows"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_4TvGhPXF8EiUYz1z2U6RW-Nvb4uL6comxsru2u6JACUnVdTekvkQWocaWOBLg2VYWk5pPMQUoAfzN7WhDpBLuWM1W8lwRQHWbq3uamedycX9d8tcs88hEinTrf-55hoqBBJuF_FLxvx0wokqrrpCdnMKKlV2T7yt5RVJA0eoAkPg-6QWaIgZopjB08Q9L07jcMmur7yZT1qGO0qGbj0qN41DnazNWNmct3Ibm7g"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        TTFB: 38ms GLOBAL
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Edge Rendering at Scale: Benchmarking Next.js 15, Qwik,
                      and Remix on Global CDNs for Tier-1 Retail
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Stress-testing streaming SSR, resumability, and optimistic
                      cache warming against 2.5 million synthetic user sessions
                      across 14 geographical regions.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                        MS
                      </div>
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          Marcus Sterling
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          VP of Product
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="#"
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
                        "security & mesh 21 min read strict mtls zero-trust architecture for hipaa & pci-dss: auditing service-to-service mtls in istio service mesh practical blueprint for cryptographic spiffe/spire microsegmentation, automated certificate rotators, and zero-knowledge ingress proxy logging. dv david vance staff security architect read chevron_right".includes(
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
                        21 Min Read
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        data-alt="Conceptual cryptographic security visual with glowing digital identity tokens and TLS handshake network nodes in technical cobalt and steel aesthetics"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvciAJ0g0OCuoCDiMG2sXA1OolYy6Jfx7yys902WuMFGl3WoB6NsRM9PCswFKSV9r06bUKvJowaNLZn7w8rXX2rXt4AI5x3MZfWEy8qprAXMpBp-ClNqcxIkZ_N11B3uu34h-AUiOt6isR9k2irI8fqyD4rI6qgv9YGG7lAQRkcHDE0QkWzPbPH3yZ301ImtfNCaFEK9d7mFjdBvi-Sa0AHjlSc5Tuvd-7xsL53yI"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-secondary-container px-2 py-0.5 rounded font-mono text-[10px]">
                        STRICT mTLS
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Zero-Trust Architecture for HIPAA & PCI-DSS: Auditing
                      Service-to-Service mTLS in Istio Service Mesh
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Practical blueprint for cryptographic SPIFFE/SPIRE
                      microsegmentation, automated certificate rotators, and
                      zero-knowledge ingress proxy logging.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                        DV
                      </div>
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          David Vance
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Staff Security Architect
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="#"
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
                        "data & iot edge 13 min read inference: 12ms edge computer vision with tensorrt: real-time anomaly detection on industrial shop floors deploying quantised yolov10 models to edge gateways with zero external internet dependencies, achieving 99.8% micro-defect recognition at 60 fps. ks kinetix squad iot & robotics research read chevron_right".includes(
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
                        13 Min Read
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        data-alt="Industrial robotic production line monitored by augmented reality computer vision telemetry screens in a pristine smart factory facility"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpkos_FEvitM5CjVlcEL56OL6CE9FEhaYbjK3ddkhZbHs245U86Q-oNSMqmEGMhySy2t3grlXx1mdp6jgF32k6b4Lh11WbwxOM8dKaNq____uzlIMVi5clYVkAnwai0DJBK5S7kmwMKq6vL-SvMqyxBzl6h36EoC9ON-uxM_KXv5JJ_VVGZC4fCFniEaVd7pNQHIkyKs_jrMW8maGn-hTN5id4ijFl7c_TIPWbsEY"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        INFERENCE: 12ms
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      Edge Computer Vision with TensorRT: Real-Time Anomaly
                      Detection on Industrial Shop Floors
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Deploying quantised YOLOv10 models to edge gateways with
                      zero external internet dependencies, achieving 99.8%
                      micro-defect recognition at 60 FPS.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">
                        KS
                      </div>
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          Kinetix Squad
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          IoT & Robotics Research
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="#"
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
                        9 Min Read
                      </span>
                    </div>
                    <div className="relative w-full h-44 rounded-lg overflow-hidden bg-surface-container-low">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        data-alt="Modern collaborative tech engineering squad working around dual screen workstations in an architectural glass office with system architecture diagrams"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWVhj3YRdDbvrdsZuL6Fp_6j32ADF-a82AzCa5ildmGriiLS27SbXctvrex-4MJZEkxdJLRDDhOoY5qHNTiRsdsYkEo_2P1DTvla-q5o87N8cpV48VHw1qPnCw0lFaMtoNVyyhuv3J52kknhFbUF_sLnozA9gf9sX1LE3wfpUBdoAL1re0r0ZEHxFPJlAO1MTNuCZgpgQLDw5e-MvuGCOecHNzx9wNuzUgWMAisM8"
                      />
                      <div className="absolute bottom-2 right-2 bg-on-surface/80 backdrop-blur-sm text-surface px-2 py-0.5 rounded font-mono text-[10px]">
                        CADENCE: 14 DAYS
                      </div>
                    </div>
                    <h3 className="card-title font-headline-sm text-headline-sm text-on-surface leading-snug line-clamp-2 hover:text-primary transition cursor-pointer">
                      The 2-Week Production Cadence: How High-Assurance Squads
                      Eliminate Deployment Fear and Bureaucracy
                    </h3>
                    <p className="card-excerpt font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Replacing 60-page change review board approvals with
                      automated canary verification, contractual schema checks,
                      and feature toggle guardrails.
                    </p>
                  </div>
                  <div className="pt-6 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                        PL
                      </div>
                      <div className="flex flex-col">
                        <span className="card-author font-label-sm text-label-sm text-on-surface">
                          Agile Pod Lead
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Principal Engineering Staff
                        </span>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center text-primary font-label-sm text-label-sm hover:underline"
                      href="#"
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
                    Institutional Research
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-2">
                    Quarterly Tech Radar & White Papers
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                  Download comprehensive benchmark analyses and framework
                  adoption assessments compiled directly from TRIO's enterprise
                  deployments.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-8 shadow-md flex flex-col justify-between">
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-secondary-container"></span>
                        <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                          TRIO Tech Radar · Q1 2025 Release
                        </span>
                      </div>
                      <span className="font-mono text-xs px-2.5 py-1 bg-surface-container-low text-primary rounded">
                        48-PAGE REPORT
                      </span>
                    </div>

                    <div className="relative bg-surface-container-low rounded-xl p-6 overflow-hidden flex flex-col gap-4">
                      <div className="flex items-center justify-between text-xs font-mono text-on-surface-variant">
                        <span>RADAR QUADRANTS</span>
                        <span>STATUS: VERIFIED</span>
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
                        Evaluates 40 emerging frameworks, cloud infrastructure
                        primitives, and language runtimes against strict
                        resilience, security, and developer velocity metrics.
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 mt-6 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                      <span className="material-symbols-outlined text-lg text-primary">
                        verified_user
                      </span>
                      <span>
                        Updated quarterly with audited production telemetry
                      </span>
                    </div>
                    <a
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label-lg text-label-lg rounded-lg hover:bg-primary-container transition shadow-sm"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-lg">
                        file_download
                      </span>
                      <span>Download 48-Page PDF Report</span>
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
                            WHITE PAPER
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            • 34 Pages · 4.2 MB
                          </span>
                        </div>
                        <h4 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                          The Enterprise GenAI Deployment Playbook
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          SOC 2, ISO 27001 & On-Premises LLMs without data
                          leakage risks.
                        </p>
                      </div>
                    </div>
                    <a
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-primary hover:text-on-primary transition"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        download
                      </span>
                      <span>PDF</span>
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
                            WHITE PAPER
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            • 52 Pages · 6.8 MB
                          </span>
                        </div>
                        <h4 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                          Core Banking Modernization Matrix: Risk vs. Velocity
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Strangler Fig pattern architectures for legacy
                          mainframe replacement.
                        </p>
                      </div>
                    </div>
                    <a
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-primary hover:text-on-primary transition"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        download
                      </span>
                      <span>PDF</span>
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
                            RESEARCH REPORT
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            • 28 Pages · 3.1 MB
                          </span>
                        </div>
                        <h4 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                          2025 State of Composable Microservices
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Benchmarking gRPC vs GraphQL federation in
                          multi-tenant SaaS clouds.
                        </p>
                      </div>
                    </div>
                    <a
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container text-primary font-label-sm text-label-sm rounded-lg hover:bg-primary hover:text-on-primary transition"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        download
                      </span>
                      <span>PDF</span>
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
                  <span>Available on Apple Podcasts, Spotify & YouTube</span>
                  <span className="material-symbols-outlined text-lg">
                    podcasts
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-md flex flex-col justify-between group">
                  <div className="relative h-60 w-full overflow-hidden bg-surface-container-high">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      data-alt="Modern podcast studio with executive microphones and sound baffles, high end architectural audio recording room with subtle cobalt accent lights"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQUNIQZHdzNkxwnXO5PyFdH49J12v8vZ1QVcnmlyZMXI91djRkI7db4nWA-iqeafAw1RnoSFL8g3dEe2NNlVPlnuqhl4d1RHhsHKslb_nUfxV8zBg5zMRHH4pA0x2-D9uETgnZZfIfnGDyCauczQ7p6_n-C78izrUC4GSgD1vViZj0AGG9AsN7K42H9x53A5F5-q-E0gXx-345Ttk1qZNlAX3LoaQn209v-jTS-A"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-on-surface/80 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-on-primary text-xs font-mono font-bold rounded-lg shadow-sm">
                        EPISODE 24
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-on-primary">
                      <span className="text-xs font-mono bg-on-surface/60 px-2 py-0.5 rounded backdrop-blur-sm">
                        42 MIN RUNTIME
                      </span>
                      <button
                        aria-label="Play Episode 24"
                        className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center hover:scale-110 transition shadow-lg"
                      >
                        <span className="material-symbols-outlined text-[24px]">
                          play_arrow
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="text-xs text-on-surface-variant font-label-sm">
                      High-Scale Backend Systems · Engineering Podcast
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold hover:text-primary transition cursor-pointer">
                      Scaling to 10M Concurrent Sessions with Go & Redis Cluster
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Exploring socket starvation mitigations, connection
                      multiplexing, and zero-allocation memory pools under
                      massive flash-traffic conditions.
                    </p>
                    <div className="pt-4 mt-2 border-t border-outline-variant/30 flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Guests: Staff Systems Engineers
                      </span>
                      <a
                        className="inline-flex items-center gap-1 text-primary font-label-sm text-label-sm hover:underline font-semibold"
                        href="#"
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
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      data-alt="Futuristic data analysis center with large digital displays showing neural network decision paths and multi agent artificial intelligence simulations"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7jgSi4MpiIhB0to5cqmhctfN8tgnha1PQvKDILgod8V7U7sjKRCxFpizE8t42PSAr_6f5z7YfI2i4JRicLUsHX6eZmh8a3LvCDBVp_FZEWe0pGtPP-leI3fau8f7rkI5hg-XJi0O0WslgOebrj-q5j-sJQeBo7knSRPFvnUxreTrbuDL-FAuI5fUTFCddTdxmkQEros1d23tmUnvla3j9UOl-tkjKBEhNQY71nUk"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-on-surface/80 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-on-primary text-xs font-mono font-bold rounded-lg shadow-sm">
                        EPISODE 23
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-on-primary">
                      <span className="text-xs font-mono bg-on-surface/60 px-2 py-0.5 rounded backdrop-blur-sm">
                        38 MIN RUNTIME
                      </span>
                      <button
                        aria-label="Play Episode 23"
                        className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center hover:scale-110 transition shadow-lg"
                      >
                        <span className="material-symbols-outlined text-[24px]">
                          play_arrow
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="text-xs text-on-surface-variant font-label-sm">
                      AI Infrastructure & Fintech · Video Roundtable
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold hover:text-primary transition cursor-pointer">
                      Beyond Prompt Engineering: Autonomous Multi-Agent Swarms
                      in FinTech
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      How compliance officers, fraud investigators, and
                      automated traders are collaborating inside synchronous
                      agentic execution loops.
                    </p>
                    <div className="pt-4 mt-2 border-t border-outline-variant/30 flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Guests: Lead AI Researchers
                      </span>
                      <a
                        className="inline-flex items-center gap-1 text-primary font-label-sm text-label-sm hover:underline font-semibold"
                        href="#"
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
                    Join 120,000+ Technology Leaders Receiving Bi-Weekly
                    Architectural Blueprints
                  </h2>
                  <p className="font-body-md text-body-md text-on-primary-container leading-relaxed">
                    Curated code patterns, cloud economics teardowns, and
                    executive systems thinking. Strictly no marketing fluff,
                    zero sponsored listicles, and an uncompromising technical
                    bar.
                  </p>
                </div>

                <form
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                  id="newsletter-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setNewsletterSubmitted(true);
                    event.currentTarget.reset();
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
                    Thank you. You have been added to the bi-weekly Principal
                    Architect Dispatch distribution list.
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between text-xs text-on-primary-container gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-secondary-container">
                      lock
                    </span>
                    <span>
                      Enterprise-grade privacy. Zero spam guarantee. Unsubscribe
                      at any instant.
                    </span>
                  </div>
                  <span className="font-mono">
                    DISPATCH.VOL_2025 // ENCRYPTED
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
