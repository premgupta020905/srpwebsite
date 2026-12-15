import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

// EmailJS credentials are read from the project's .env file.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

console.log("EmailJS Config:", {
  serviceIdLoaded: Boolean(EMAILJS_SERVICE_ID),
  templateIdLoaded: Boolean(EMAILJS_TEMPLATE_ID),
  publicKeyLoaded: Boolean(EMAILJS_PUBLIC_KEY),
});

function Contact() {
  useEffect(() => {
    const title = "Contact TRIONCE | Start Your Website or Software Project";

    const description =
      "Get in touch with TRIONCE for website development, custom software, e-commerce, AI automation and digital solutions. Share your project requirements and discuss the next steps.";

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
    setMeta("og:url", "https://trionce.in/contact", "property");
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

    canonical.href = "https://trionce.in/contact";
  }, []);

  const [activeTab, setActiveTab] = useState("discovery");
  const [openFaq, setOpenFaq] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const formCopy =
    activeTab === "discovery"
      ? {
          title: "Discuss Your Project",
          description:
            "Share your project goals and requirements so we can understand the scope and discuss suitable next steps.",
          button: "Send Project Enquiry",
        }
      : {
          title: "Share Project Requirements",
          description:
            "Share your requirements, scope notes or RFP details for an initial review and discussion.",
          button: "Send Project Details",
        };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      alert(
        "Email service is not configured. Please check the VITE_EMAILJS values in your .env file.",
      );
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const selectedServices = Array.from(
      form.querySelectorAll('input[name="services"]:checked'),
    ).map((input) => input.value);

    const timelineSelect = form.querySelector('[name="timeline"]');
    const budgetSelect = form.querySelector('[name="budget"]');

    const templateParams = {
      name: formData.get("name") || "",
      email: formData.get("email") || "",
      organization: formData.get("organization") || "",
      website: formData.get("website") || "Not provided",
      enquiry_type: formData.get("enquiry_type") || "",
      timeline: timelineSelect?.selectedOptions[0]?.text || "Not specified",
      budget: budgetSelect?.selectedOptions[0]?.text || "Not specified",
      services: selectedServices.length
        ? selectedServices.join(", ")
        : "Not specified",
      message:
        formData.get("message") || "No additional project details provided",
      nda_requested: formData.get("nda_requested") ? "Yes" : "No",
    };

    setIsSubmitting(true);
    setSubmitted(false);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      setSubmitted(true);
      form.reset();
    } catch (error) {
      console.error("EmailJS submission failed:", {
        status: error.status,
        text: error.text,
        error,
      });

      alert(`EmailJS Error ${error.status}: ${error.text}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <main className="flex flex-col pt-7 w-full">
      <div className="relative w-full overflow-hidden bg-surface-container-lowest">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-250 h-112.5 bg-linear-to-b from-primary-fixed/30 via-secondary-fixed/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-14 w-full">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-space-xs px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary text-label-sm font-label-sm shadow-sm mb-6">
              <span className="inline-block w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
              <span>LET’S DISCUSS YOUR PROJECT</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight leading-[1.1] mb-6">
              Let’s Architect Your{" "}
              <span className="text-blue-500 font-semibold">
                Digital Future.
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mb-10 leading-relaxed">
              Tell us what you want to build, improve or automate. Share your
              goals and requirements, and the TRIONCE team can review your
              enquiry and discuss possible next steps.
            </p>
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  bolt
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  Project Enquiry
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  verified_user
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  Clear Communication
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  groups
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  Project Discussion
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  public
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  India & Worldwide
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="w-full bg-surface py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 sm:p-10 shadow-xl">
              <div
                className="flex rounded-lg p-1.5 bg-surface-container-low mb-8"
                id="form-tab-container"
              >
                <button
                  className={`flex-1 py-2.5 px-4 rounded font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === "discovery" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
                  id="tab-discovery"
                  type="button"
                  onClick={() => {
                    setActiveTab("discovery");
                    setSubmitted(false);
                  }}
                >
                  <span className="material-symbols-outlined text-body-lg">
                    calendar_today
                  </span>
                  <span>Discovery Session</span>
                </button>
                <button
                  className={`flex-1 py-2.5 px-4 rounded font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === "rfp" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
                  id="tab-rfp"
                  type="button"
                  onClick={() => {
                    setActiveTab("rfp");
                    setSubmitted(false);
                  }}
                >
                  <span className="material-symbols-outlined text-body-lg">
                    description
                  </span>
                  <span>Submit Formal RFP</span>
                </button>
              </div>
              <form
                className="space-y-6"
                id="trionce-contact-form"
                onSubmit={handleSubmit}
              >
                <input
                  type="hidden"
                  name="enquiry_type"
                  value={
                    activeTab === "discovery"
                      ? "Discovery Session"
                      : "Formal RFP"
                  }
                />
                <div className="pb-2">
                  <h2
                    className="font-headline-sm text-headline-sm text-on-surface"
                    id="form-title"
                  >
                    {formCopy.title}
                  </h2>
                  <p
                    className="font-body-sm text-body-sm text-on-surface-variant mt-1"
                    id="form-description"
                  >
                    {formCopy.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                      htmlFor="full-name"
                    >
                      Full Name{" "}
                      <span className="text-tertiary-container">*</span>
                    </label>
                    <input
                      className="w-full h-11 px-4 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 transition-all"
                      id="full-name"
                      name="name"
                      placeholder="Your name"
                      required={true}
                      type="text"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                      htmlFor="work-email"
                    >
                      Email Address{" "}
                      <span className="text-tertiary-container">*</span>
                    </label>
                    <input
                      className="w-full h-11 px-4 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 transition-all"
                      id="work-email"
                      name="email"
                      placeholder="name@enterprise.com"
                      required={true}
                      type="email"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                      htmlFor="company-name"
                    >
                      Organization Name{" "}
                      <span className="text-tertiary-container">*</span>
                    </label>
                    <input
                      className="w-full h-11 px-4 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 transition-all"
                      id="company-name"
                      name="organization"
                      placeholder="Your company or organization"
                      required={true}
                      type="text"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                      htmlFor="website-url"
                    >
                      Website or Domain
                    </label>
                    <input
                      className="w-full h-11 px-4 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 transition-all"
                      id="website-url"
                      name="website"
                      placeholder="e.g. trionce.in or yourcompany.com"
                      type="text"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                      htmlFor="timeline-select"
                    >
                      Target Timeline
                    </label>
                    <div className="relative">
                      <select
                        className="w-full h-11 px-4 pr-10 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface appearance-none focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 transition-all"
                        id="timeline-select"
                        name="timeline"
                      >
                        <option value={"immediate"}>
                          Immediate / &lt; 30 Days
                        </option>
                        <option value={"q1-q2"}>
                          Next Quarter (60 - 90 Days)
                        </option>
                        <option value={"exploratory"}>
                          Exploratory / Budget Planning
                        </option>
                        <option value={"rfp-timeline"}>
                          Follows RFP Schedule
                        </option>
                      </select>
                      <span className="material-symbols-outlined text-on-surface-variant absolute right-3 top-3 pointer-events-none text-headline-sm">
                        expand_more
                      </span>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                      htmlFor="budget-select"
                    >
                      Anticipated Budget Scope
                    </label>

                    <div className="relative">
                      <select
                        className="w-full h-11 px-4 pr-10 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface appearance-none focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 transition-all"
                        id="budget-select"
                        name="budget"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          Select your budget
                        </option>

                        <optgroup label="India — INR">
                          <option value="INR - Under ₹25,000">
                            Under ₹25,000
                          </option>
                          <option value="INR - ₹25,000 to ₹50,000">
                            ₹25,000 – ₹50,000
                          </option>
                          <option value="INR - ₹50,000 to ₹1.5 Lakh">
                            ₹50,000 – ₹1.5 Lakh
                          </option>
                          <option value="INR - ₹1.5 Lakh to ₹5 Lakh">
                            ₹1.5 – ₹5 Lakh
                          </option>
                          <option value="INR - ₹5 Lakh to ₹15 Lakh">
                            ₹5 – ₹15 Lakh
                          </option>
                          <option value="INR - ₹15 Lakh+">
                            ₹15 Lakh+ (Enterprise)
                          </option>
                        </optgroup>

                        <optgroup label="International — USD">
                          <option value="USD - Under $500">Under $500</option>
                          <option value="USD - $500 to $2,000">
                            $500 – $2,000
                          </option>
                          <option value="USD - $2,000 to $5,000">
                            $2,000 – $5,000
                          </option>
                          <option value="USD - $5,000 to $15,000">
                            $5,000 – $15,000
                          </option>
                          <option value="USD - $15,000 to $50,000">
                            $15,000 – $50,000
                          </option>
                          <option value="USD - $50,000+">
                            $50,000+ (Enterprise)
                          </option>
                        </optgroup>

                        <option value="Flexible Budget - Need Guidance">
                          Not Sure — Need Budget Guidance
                        </option>
                      </select>

                      <span className="material-symbols-outlined text-on-surface-variant absolute right-3 top-3 pointer-events-none text-headline-sm">
                        expand_more
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <span className="block font-label-sm text-label-sm text-on-surface mb-2">
                    Primary Core Capabilities Needed (Select all that apply)
                  </span>
                  <div className="flex flex-wrap gap-2" id="service-pills">
                    <label className="cursor-pointer">
                      <input
                        defaultChecked={true}
                        className="peer sr-only"
                        name="services"
                        type="checkbox"
                        value={"Web & Headless Commerce"}
                      />
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container-low text-on-surface-variant peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                        Web & Headless Commerce
                      </span>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        className="peer sr-only"
                        name="services"
                        type="checkbox"
                        value={"Custom ERP & Systems"}
                      />
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container-low text-on-surface-variant peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                        Custom ERP & Systems
                      </span>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        className="peer sr-only"
                        name="services"
                        type="checkbox"
                        value={"Native / Cross Mobile"}
                      />
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container-low text-on-surface-variant peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                        Native / Cross Mobile
                      </span>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        defaultChecked={true}
                        className="peer sr-only"
                        name="services"
                        type="checkbox"
                        value={"Enterprise AI & Automation"}
                      />
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container-low text-on-surface-variant peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                        Enterprise AI & Automation
                      </span>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        className="peer sr-only"
                        name="services"
                        type="checkbox"
                        value={"Cloud & DevOps"}
                      />
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container-low text-on-surface-variant peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                        Cloud & DevOps
                      </span>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        className="peer sr-only"
                        name="services"
                        type="checkbox"
                        value={"Dedicated Tech Squads"}
                      />
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container-low text-on-surface-variant peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                        Dedicated Tech Squads
                      </span>
                    </label>
                  </div>
                </div>
                <div>
                  <label
                    className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                    htmlFor="project-scope"
                  >
                    Project Scope & Architecture Notes
                  </label>
                  <textarea
                    className="w-full p-4 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 transition-all"
                    id="project-scope"
                    name="message"
                    placeholder="Briefly describe key objectives, legacy integrations (SAP, Salesforce, custom DBs), scale expectations, or specific compliance mandates..."
                    rows="4"
                  ></textarea>
                </div>
                <div className="rounded-xl p-5 bg-surface-container-low border border-outline-variant">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-2xl">
                      attach_file
                    </span>
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        Project documents
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                        This form does not upload attachments. If you have a
                        project brief or RFP, mention that in the message and
                        the team can discuss a suitable way to share it.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-surface-container-low/70">
                  <input
                    className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary/30"
                    id="nda-checkbox"
                    name="nda_requested"
                    value="Yes"
                    type="checkbox"
                  />
                  <label
                    className="font-body-sm text-body-sm text-on-surface select-none cursor-pointer"
                    htmlFor="nda-checkbox"
                  >
                    <strong>Request pre-signed Mutual NDA (MNDA).</strong> We
                    will counter-sign or execute your company's NDA standard
                    prior to sharing confidential codebase access or sensitive
                    architectural blueprints.
                  </label>
                </div>
                <div>
                  <button
                    className={`w-full py-4 px-6 rounded-lg ${
                      submitted
                        ? "bg-primary"
                        : "bg-primary hover:bg-primary-container"
                    } text-white font-label-lg text-label-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group disabled:opacity-100 disabled:cursor-default`}
                    id="submit-button"
                    disabled={isSubmitting || submitted}
                    type="submit"
                  >
                    <span id="button-label">
                      {submitted
                        ? "Submission received"
                        : isSubmitting
                          ? "Sending your request..."
                          : formCopy.button}
                    </span>

                    <span className="material-symbols-outlined text-body-lg">
                      {submitted
                        ? "check_circle"
                        : isSubmitting
                          ? "hourglass_top"
                          : "arrow_forward"}
                    </span>
                  </button>

                  <div className="flex items-center justify-center gap-4 text-center mt-3">
                    <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px] text-secondary">
                        shield
                      </span>{" "}
                      Your details are used to respond to your enquiry
                    </span>
                    <span className="text-outline-variant">•</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px] text-primary">
                        schedule
                      </span>{" "}
                      We’ll review your project details
                    </span>
                  </div>
                </div>
                {submitted && (
                  <p
                    role="status"
                    className="text-center text-sm text-secondary font-medium"
                  >
                    Thank you! Your request has been sent successfully. Our team
                    will contact you soon.
                  </p>
                )}
              </form>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">
                      contact_support
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Direct Escalations
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Immediate routing to senior leads
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <a
                    className="flex items-center justify-between p-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group"
                    href="mailto:trionce.in@gmail.com"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="material-symbols-outlined text-primary text-headline-sm shrink-0">
                        mark_email_read
                      </span>
                      <div className="min-w-0">
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Email Enquiries
                        </p>
                        <p className="font-label-lg text-label-lg text-on-surface truncate group-hover:text-primary transition-colors">
                          trionce.in@gmail.com
                        </p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant text-body-lg group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    className="flex items-center justify-between p-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group"
                    href="mailto:trionce.in@gmail.com"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="material-symbols-outlined text-primary text-headline-sm shrink-0">
                        business_center
                      </span>
                      <div className="min-w-0">
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Project Discussions
                        </p>
                        <p className="font-label-lg text-label-lg text-on-surface truncate group-hover:text-primary transition-colors">
                          trionce.in@gmail.com
                        </p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant text-body-lg group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                  <div className="p-3.5 rounded-lg bg-surface-container-low flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-headline-sm shrink-0">
                        call
                      </span>
                      <div>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Phone
                        </p>
                        <p className="font-label-lg text-label-lg text-on-surface">
                          +91 73043 91115
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-surface-container-lowest text-[11px] font-label-sm text-primary">
                      Mon - Fri
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-7 shadow-sm border border-outline-variant/50">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Where We Work
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Connecting businesses with digital possibilities
                      worldwide.
                    </p>
                  </div>

                  <span className="material-symbols-outlined text-primary text-[26px]">
                    public
                  </span>
                </div>

                <div className="space-y-4">
                  {/* India */}
                  <div className="p-4 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                        India
                      </span>
                    </div>

                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      TRIONCE works with businesses in India on websites,
                      software and digital solutions.
                    </p>
                  </div>

                  {/* International */}
                  <div className="p-4 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                        International Markets
                      </span>
                    </div>

                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Project discussions can also cover remote collaboration
                      with businesses in international markets.
                    </p>
                  </div>

                  {/* Remote Collaboration */}
                  <div className="p-4 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                        Remote-First Collaboration
                      </span>
                    </div>

                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Communication methods, project updates and meeting times
                      can be agreed based on the project.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-surface-container-high shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    security
                  </span>
                </div>
                <div>
                  <h4 className="font-label-lg text-label-lg text-on-surface font-semibold">
                    Your Enquiry
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Please avoid submitting passwords, payment details or other
                    sensitive information through this form. If a project
                    requires confidential information, discuss a suitable
                    sharing process with the team first.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-surface-container-lowest py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14">
            <span className="text-primary font-label-sm text-label-sm uppercase tracking-wider block mb-2 font-semibold">
              What Happens Next
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              What happens after you submit?
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-3">
              A simple overview of how a project enquiry can move from an
              initial conversation to a defined scope and delivery plan.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  01
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  Enquiry received
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                Review Your Enquiry
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                We review the information you share, identify the main goals and
                note any questions that need clarification.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  02
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  Next step
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                Initial Discussion
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                If the project is a potential fit, we can discuss requirements,
                priorities, constraints and possible approaches.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  03
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  Scope planning
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                Scope & Proposal
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Depending on the project, the next step may be a written scope,
                estimated timeline and proposal for your review.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  04
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  After agreement
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                Project Kickoff
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Once the scope, terms and working arrangements are agreed, the
                project can move into planning and development.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-surface py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-primary font-label-sm text-label-sm uppercase tracking-wider block mb-2 font-semibold">
              Project Enquiry FAQs
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2">
              A few helpful answers about project discussions, requirements and
              working arrangements.
            </p>
          </div>
          <div className="space-y-4" id="faq-container">
            <div
              className="bg-surface-container-lowest rounded-xl p-5 shadow-sm transition-all duration-200 cursor-pointer"
              onClick={() => toggleFaq(0)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-headline-sm text-headline-sm text-on-surface ">
                  What is your typical turnaround time for complex RFP
                  responses?
                </h3>
                <span
                  className={`material-symbols-outlined text-primary text-[22px] transition-transform ${openFaq === 0 ? "rotate-180" : ""}`}
                >
                  expand_more
                </span>
              </div>
              <div
                className={`faq-content mt-3 pt-3 border-t border-surface-container-low font-body-md text-body-md text-on-surface-variant ${openFaq === 0 ? "block" : "hidden"}`}
              >
                Response and proposal timelines depend on the project details
                and current workload. Share your target date in the enquiry form
                so the team can review it.
              </div>
            </div>
            <div
              className="bg-surface-container-lowest rounded-xl p-5 shadow-sm transition-all duration-200 cursor-pointer"
              onClick={() => toggleFaq(1)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-headline-sm text-headline-sm text-on-surface ">
                  Can we execute our own corporate NDA before sharing
                  proprietary codebase access or PRDs?
                </h3>
                <span
                  className={`material-symbols-outlined text-primary text-[22px] transition-transform ${openFaq === 1 ? "rotate-180" : ""}`}
                >
                  expand_more
                </span>
              </div>
              <div
                className={`faq-content mt-3 pt-3 border-t border-surface-container-low font-body-md text-body-md text-on-surface-variant ${openFaq === 1 ? "block" : "hidden"}`}
              >
                You can mention your NDA requirements in the form. Any agreement
                would need to be reviewed and mutually accepted before
                confidential information is shared.
              </div>
            </div>
            <div
              className="bg-surface-container-lowest rounded-xl p-5 shadow-sm transition-all duration-200 cursor-pointer"
              onClick={() => toggleFaq(2)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Do you support flexible engagement models (Fixed Price vs.
                  Dedicated Team Pods)?
                </h3>
                <span
                  className={`material-symbols-outlined text-primary text-[22px] transition-transform ${openFaq === 2 ? "rotate-180" : ""}`}
                >
                  expand_more
                </span>
              </div>
              <div
                className={`faq-content mt-3 pt-3 border-t border-surface-container-low font-body-md text-body-md text-on-surface-variant ${openFaq === 2 ? "block" : "hidden"}`}
              >
                Engagement options can be discussed after understanding the
                scope. Depending on the work, this may include a defined project
                scope or ongoing development support.
              </div>
            </div>
            <div
              className="bg-surface-container-lowest rounded-xl p-5 shadow-sm transition-all duration-200 cursor-pointer"
              onClick={() => toggleFaq(3)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Where are your engineering teams located and how do you handle
                  time-zone alignment?
                </h3>
                <span
                  className={`material-symbols-outlined text-primary text-[22px] transition-transform ${openFaq === 3 ? "rotate-180" : ""}`}
                >
                  expand_more
                </span>
              </div>
              <div
                className={`faq-content mt-3 pt-3 border-t border-surface-container-low font-body-md text-body-md text-on-surface-variant ${openFaq === 3 ? "block" : "hidden"}`}
              >
                TRIONCE is based in India and can discuss remote collaboration
                with businesses in other locations. Working hours and
                communication arrangements can be agreed during project
                discussions.
              </div>
            </div>
            <div
              className="bg-surface-container-lowest rounded-xl p-5 shadow-sm transition-all duration-200 cursor-pointer"
              onClick={() => toggleFaq(4)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  How do you handle IP transfer and codebase ownership?
                </h3>
                <span
                  className={`material-symbols-outlined text-primary text-[22px] transition-transform ${openFaq === 4 ? "rotate-180" : ""}`}
                >
                  expand_more
                </span>
              </div>
              <div
                className={`faq-content mt-3 pt-3 border-t border-surface-container-low font-body-md text-body-md text-on-surface-variant ${openFaq === 4 ? "block" : "hidden"}`}
              >
                Ownership, repository access, deliverables and infrastructure
                arrangements should be defined in the project agreement before
                work begins.
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
