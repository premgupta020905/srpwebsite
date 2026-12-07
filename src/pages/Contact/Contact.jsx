import { useState } from "react";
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
  const [activeTab, setActiveTab] = useState("discovery");
  const [openFaq, setOpenFaq] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const formCopy =
    activeTab === "discovery"
      ? {
          title: "Request an Architecture Discovery Session",
          description:
            "Connect directly with a Senior Solutions Architect to review architecture, timeline constraints, and delivery model options.",
          button: "Schedule Architecture Call",
        }
      : {
          title: "Submit Formal RFP / Scope Specification",
          description:
            "Provide your enterprise RFP document, requirements specification, or PRD for a detailed proposal and technical response.",
          button: "Submit RFP for Architecture Review",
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
    <div className="flex flex-col pt-7 w-full">
      <div className="relative w-full overflow-hidden bg-surface-container-lowest">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-250 h-112.5 bg-linear-to-b from-primary-fixed/30 via-secondary-fixed/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-14 w-full">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-space-xs px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary text-label-sm font-label-sm shadow-sm mb-6">
              <span className="inline-block w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
              <span>ENTERPRISE CONSULTATION & RFP SUBMISSION</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight leading-[1.1] mb-6">
              Let’s Architect Your{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary-container">
                Digital Future.
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mb-10 leading-relaxed">
              Whether you are scoping an enterprise modernization program,
              deploying a dedicated engineering pod, or issuing a formal
              competitive RFP, our Principal Solution Architects are prepared to
              evaluate technical requirements under mutual NDA.
            </p>
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  bolt
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  &lt; 4-Hr First SLA
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  verified_user
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  Mutual NDA Ready
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  groups
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  Principal Architects
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low shadow-sm">
                <span className="material-symbols-outlined text-primary text-headline-sm">
                  public
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  NA, EMEA & APAC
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
                id="trio-rfp-form"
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
                      placeholder="e.g. Katherine Vance"
                      required={true}
                      type="text"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-1.5"
                      htmlFor="work-email"
                    >
                      Corporate Email{" "}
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
                      placeholder="e.g. Horizon FinTech Corp"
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
                        RFP / PRD document
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                        File attachments are temporarily unavailable on the
                        current EmailJS plan. Please add a shareable document
                        link in the Project Scope field, or send the document
                        after our team replies.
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
                      Guaranteed zero spam
                    </span>
                    <span className="text-outline-variant">•</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px] text-primary">
                        schedule
                      </span>{" "}
                      SLA under 4 business hours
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
                          Enterprise RFP Desk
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
                          Strategic Partnerships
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
                          Executive Architect Line (US / Global)
                        </p>
                        <p className="font-label-lg text-label-lg text-on-surface">
                          +91 73043 91115-TRIONCE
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
                      Our home market — helping startups, small businesses and
                      growing companies build better digital experiences.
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
                      Working with businesses worldwide through flexible remote
                      collaboration and digital delivery.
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
                      Flexible communication, transparent project updates and
                      collaboration across different time zones.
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
                    Institutional Grade Data Protection
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Every RFP brief, schema design, and technical document is
                    ingested into air-gapped secure storage governed under ISO
                    27001, SOC 2 Type II, and GDPR compliance policies.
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
              Transparent Onboarding Protocol
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              What happens after you submit?
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-3">
              No generic sales gatekeeping. Here is our engineered 4-step intake
              timeline from inquiry submission to your first working sprint.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  01
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  Hours 0 – 4
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                Architectural Scoping Review
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Our Principal Solutions Architects dissect your functional
                requirements, legacy integrations, and verify standard or
                bespoke NDA requirements.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  02
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  Days 1 – 2
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                45-Min Discovery Session
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                A collaborative technical working session with lead architects
                to align on infrastructure scale, team topologies, and delivery
                cadence.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  03
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  Days 3 – 5
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                Blueprint & Fixed Proposal
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                You receive a comprehensive proposal: system blueprint,
                milestones, squad roles, transparent rate cards, and delivery
                guarantees.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display-lg text-headline-lg text-primary/30 font-bold">
                  04
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest text-primary text-[11px] font-label-sm font-semibold shadow-xs">
                  Week 2 Kickoff
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                Sprint 0 Initialization
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Contracts signed, direct shared Slack channels launched, Git
                repositories established, CI/CD pipeline set up, and delivery
                begins immediately.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-surface-container-high py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                  Enterprise Client Testimonial · FinTech Enterprise
                </span>
              </div>
              <blockquote className="font-headline-sm text-headline-sm text-on-surface italic leading-snug">
                "TRIO responded to our detailed 80-page core banking
                modernization RFP within 72 hours with a comprehensive
                cloud-native architecture blueprint. Their speed, direct
                engineering maturity, and transparency eliminated months of
                procurement friction."
              </blockquote>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary font-label-lg">
                  DV
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface font-semibold">
                    David Vance
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    VP of Technology Infrastructure, Apex Capital Group
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 bg-surface-container-lowest p-6 rounded-xl shadow-sm">
              <h4 className="font-label-lg text-label-lg text-on-surface font-bold mb-4 uppercase tracking-wider ">
                Procurement Assurance
              </h4>
              <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-body-lg">
                    verified
                  </span>
                  <span>100% IP & Codebase Ownership</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-body-lg">
                    verified
                  </span>
                  <span>SOC 2 Type II & ISO 27001 Compliant</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-body-lg">
                    verified
                  </span>
                  <span>Flexible Net 30 / Escrow Options</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-body-lg">
                    verified
                  </span>
                  <span>Zero Vendor Lock-in Infrastructure</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-surface py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-primary font-label-sm text-label-sm uppercase tracking-wider block mb-2 font-semibold">
              Procurement & Scoping Clarity
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2">
              Everything your legal, procurement, and technical committees need
              to know before initiating collaboration.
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
                For standard digital transformations and custom applications, we
                deliver an initial architectural response and scope evaluation
                within 48 to 72 hours. For comprehensive enterprise multi-vendor
                tenders, our solutions team operates under strict compliance
                with your stated deadline calendar.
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
                Yes, absolutely. While we maintain a pre-signed standard mutual
                NDA for rapid commencement, our legal and executive team
                routinely reviews and executes enterprise client-provided NDAs,
                security questionnaires, and vendor compliance frameworks.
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
                We adapt to your governance requirements. We offer three primary
                models: Milestone-based Fixed Price (ideal for defined PRDs and
                re-platforming), Dedicated Agile Engineering Pods
                (cross-functional squads scaled to your velocity), and Time &
                Materials Staff Augmentation under senior tech leadership.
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
                We operate across synchronized regional hubs in North America
                (New York), Europe (London), and Asia-Pacific (Bangalore). Our
                squads maintain minimum 4-5 hours of synchronous overlap with
                your core team hours, accompanied by transparent async reporting
                via Slack and Jira.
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
                100% full intellectual property and code ownership belongs to
                you from Day One. Every commit is pushed directly to your
                organization’s private repositories (GitHub, GitLab, or
                Bitbucket), and all cloud infrastructure keys are deployed
                directly into your own AWS, Azure, or GCP tenancy.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
