import React, { lazy, Suspense, useState } from "react";
import {
  TrendingUp,
  Users,
  ListChecks,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Scan } from "../../common/Reveal";

const ButterflyScene = lazy(() =>
  import("../Home/ButterflyScene").catch(() => ({
    default: ({
      align,
      className,
    }: {
      progress?: React.RefObject<number>;
      align?: "right" | "left";
      showHelix?: boolean;
      className?: string;
    }) => (
      <div
        aria-hidden="true"
        data-plain="true"
        data-align={align === "left" ? "left" : undefined}
        className={`butterfly ${className ?? ""}`}
      />
    ),
  })),
);

const services = [
  "Go-to-Market",
  "Growth Strategy",
  "Revenue Operations",
  "Sales Optimization",
  "Pricing & Packaging",
];

const revenues = ["Under ₹1M", "₹1M - ₹5M", "₹5M - ₹20M", "₹20M+"];

const features = [
  {
    icon: TrendingUp,
    label: "Actionable growth roadmap",
  },
  {
    icon: Users,
    label: "Channel & funnel diagnostics",
  },
  {
    icon: ListChecks,
    label: "Clear next steps & timeline",
  },
];

const ContactSection: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedRevenue, setSelectedRevenue] = useState("₹20M+");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    challenge: "",
    terms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const target = e.target;

    setFormData((prev) => ({
      ...prev,
      [target.name]:
        target instanceof HTMLInputElement && target.type === "checkbox"
          ? target.checked
          : target.value,
    }));

    if (submitStatus !== "idle") {
      setSubmitStatus("idle");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        throw new Error("Web3Forms access key is missing.");
      }

      const payload = {
        access_key: accessKey,
        subject: `New BioCipher Consultation Request - ${formData.name}`,
        from_name: "BioCipher Website",
        name: formData.name,
        email: formData.email,
        services:
          selectedServices.length > 0
            ? selectedServices.join(", ")
            : "Not specified",
        annual_revenue: selectedRevenue,
        growth_challenge: formData.challenge || "Not specified",
        terms_accepted: formData.terms ? "Yes" : "No",
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong.");
      }

      setSubmitStatus("success");

      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        challenge: "",
        terms: false,
      });

      setSelectedServices([]);
      setSelectedRevenue("₹20M+");
    } catch (error) {
      console.error("Web3Forms submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="sheet sheet-flip overflow-hidden bg-paper text-ink">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_18%_22%,#dff1fc_0%,transparent_70%),radial-gradient(50%_60%_at_34%_84%,#ece5f5_0%,transparent_70%)]" />
      <Suspense fallback={null}>
        <ButterflyScene
          align="left"
          showHelix={false}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-1000"
        />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/45 via-white/25 to-mist/85" />

      {/* Main Content */}
      <div className="shell relative z-10 grid grid-cols-1 gap-14 pt-28 pb-24 md:pt-40 md:pb-32 lg:grid-cols-[1fr_1fr] lg:gap-20">
        {/* Left Content */}
        <div className="flex flex-col justify-between gap-14">
          {/* Heading and Features */}
          <div>
            <Scan as="h1" className="display">
              Let's find
              <br />
              your next
              <br />
              growth lever.
            </Scan>

            <div className="mt-10 flex flex-col gap-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.label} className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px_4px] bg-primary text-white">
                      <Icon size={20} strokeWidth={2} />
                    </span>

                    <span className="text-lg font-medium">{feature.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Testimonial */}
          <div className="max-w-[520px]">
            <div className="mb-5 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((dot) => (
                <span key={dot} className="h-2 w-2 rounded-full bg-primary" />
              ))}
            </div>

            <blockquote className="title text-[22px] !leading-[1.3] sm:text-[26px]">
              "What sets BioCipher apart is their commitment to building our
              capabilities, not creating dependency."
            </blockquote>

            <div className="mt-7 flex items-center gap-3">
              <img
                src="/team/priya.png"
                alt="Jennifer Holland"
                className="h-12 w-12 rounded-[14px_4px] object-cover"
              />

              <div>
                <p className="text-base font-semibold">Jennifer Holland</p>
                <p className="text-sm text-ink-2">CEO, Elevance</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col items-center lg:items-end">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="petal w-full overflow-hidden bg-white/85 text-ink shadow-[0_30px_80px_-40px_rgb(33_26_66/0.45)] backdrop-blur-2xl"
          >
            {/* Form Body */}
            <div className="p-7 pt-12 sm:p-12">
              {/* Logo */}
              <div className="mb-5 flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white">
                  ✿
                </span>

                <span className="text-lg font-bold tracking-tight">
                  BioCipher<sup className="text-[9px]">™</sup>
                </span>
              </div>

              <h2 className="title mb-9 text-[22px] !leading-[1.25] sm:text-[26px]">
                No pitch decks, no pressure. Tell us where you are and we'll
                share how we can help.
              </h2>

              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-[15px] font-medium text-ink-2"
                  >
                    Name
                  </label>

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-[15px] font-medium text-ink-2"
                  >
                    Email
                  </label>

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="field"
                  />
                </div>
              </div>

              {/* Services */}
              <div className="mt-9">
                <label className="mb-3 block text-[15px] font-medium text-ink-2">
                  What services are you interested in?
                </label>

                <div className="flex flex-wrap gap-2">
                  {services.map((service) => {
                    const active = selectedServices.includes(service);

                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        aria-pressed={active}
                        className={`flex min-h-11 cursor-pointer items-center gap-2.5 px-4 text-sm font-medium transition-[border-radius,background-color,color] duration-500 ${
                          active
                            ? "rounded-[18px_4px] bg-primary text-white"
                            : "rounded-[4px_18px] bg-primary-soft text-ink hover:bg-primary-light"
                        }`}
                      >
                        <span
                          className={`h-3 w-3 rounded-full border-[3px] ${
                            active ? "border-sky" : "border-steel"
                          }`}
                        />
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Revenue */}
              <div className="mt-8">
                <label className="mb-3 block text-[15px] font-medium text-ink-2">
                  Annual revenue
                </label>

                <div className="flex flex-wrap gap-2">
                  {revenues.map((revenue) => {
                    const active = selectedRevenue === revenue;

                    return (
                      <button
                        key={revenue}
                        type="button"
                        onClick={() => setSelectedRevenue(revenue)}
                        aria-pressed={active}
                        className={`flex min-h-11 cursor-pointer items-center gap-2.5 px-4 text-sm font-medium transition-[border-radius,background-color,color] duration-500 ${
                          active
                            ? "rounded-[18px_4px] bg-primary text-white"
                            : "rounded-[4px_18px] bg-primary-soft text-ink hover:bg-primary-light"
                        }`}
                      >
                        <span
                          className={`h-3 w-3 rounded-full border-[3px] ${
                            active ? "border-sky" : "border-steel"
                          }`}
                        />
                        {revenue}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Challenge */}
              <div className="mt-8">
                <label
                  htmlFor="contact-challenge"
                  className="mb-1 block text-[15px] font-medium text-ink-2"
                >
                  Biggest growth challenge?
                </label>

                <textarea
                  id="contact-challenge"
                  name="challenge"
                  rows={3}
                  value={formData.challenge}
                  onChange={handleChange}
                  placeholder="We've plateaued at ₹8M ARR..."
                  className="field resize-y"
                />
              </div>

              {/* Terms */}
              <label className="mt-7 flex cursor-pointer items-center gap-3 text-sm text-ink-2">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  required
                  className="h-5 w-5 shrink-0 accent-[#574a8e]"
                />
                By submitting, you agree to our terms of service.
              </label>

              {/* Submission Feedback */}
              {submitStatus === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
                >
                  <CheckCircle2 size={16} className="shrink-0" />
                  Your request has been submitted successfully. We'll be in
                  touch soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  <AlertCircle size={16} className="shrink-0" />
                  Something went wrong. Please try again.
                </div>
              )}
            </div>

            {/* Form Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-line px-7 py-6 sm:px-12">
              <p className="max-w-[230px] text-sm leading-snug text-ink-2">
                We'll reach out within 24 hours to schedule your call.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-night shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    Sending...
                    <Loader2 size={14} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Book a call
                    <span className="h-2 w-2 rounded-full bg-sky" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Statistics */}
          <div className="mt-12 grid w-full grid-cols-2 gap-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span className="title text-[clamp(3rem,5.4vw,5.25rem)] !leading-none !tracking-[-0.055em]">
                40+
              </span>

              <span className="text-[15px] leading-snug text-ink-2">
                Long-term
                <br />
                partnerships.
              </span>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span className="title text-[clamp(3rem,5.4vw,5.25rem)] !leading-none !tracking-[-0.055em]">
                99%
              </span>

              <span className="text-[15px] leading-snug text-ink-2">
                Satisfaction
                <br />
                Rate.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
