import { Copy, Check } from "lucide-react";
import { useState } from "react";
import ContactSection from "../components/sections/CaseStudy/ContactSection";
import PageHead from "../components/common/PageHead";
import EditorialHeroTitle from "../components/common/EditorialHeroTitle";
import FAQSection from "../components/sections/Home/FAQSection";

const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@BioCipher.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      console.error("Unable to copy email address.");
    }
  };

  return (
    <main>
      <section id="contact">
        <PageHead fade>
          <EditorialHeroTitle
            lines={[
              { text: "Let's", tone: "muted" },
              { text: "Connect.", tone: "strong" },
            ]}
          />

          <p className="lede mt-7 max-w-[26em] text-ink-2">
            Book a 30-minute call or send us a
            <br className="hidden sm:block" />{" "}
            message. We respond within 24 hours.
          </p>

          {/* Contact Information */}
          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-20 md:grid-cols-[1.8fr_1fr_1fr]">
            {/* Email */}
            <div className="flex flex-col sm:col-span-2 md:col-span-1">
              <span className="text-base text-ink-2">(510) 895-6500</span>

              <button
                onClick={copyEmail}
                className="group mt-2 flex w-fit cursor-pointer items-center gap-3 text-left"
                aria-label="Copy hello@BioCipher.com"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[14px_4px] bg-[#e6e2f3] text-night transition-[border-radius] duration-500 group-hover:rounded-[4px_14px]">
                  {copied ? <Check size={19} /> : <Copy size={18} />}
                </span>

                <span className="title text-[22px] md:text-[28px]">
                  {copied ? "Copied!" : "hello@BioCipher.com"}
                </span>
              </button>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-base text-ink-2">Address</h3>
              <address className="mt-2 text-lg leading-normal not-italic">
                2847 Mission Street
                <br />
                San Francisco, CA 94110
              </address>
            </div>

            {/* Office Hours */}
            <div>
              <h3 className="text-base text-ink-2">Office Hours</h3>
              <p className="mt-2 text-lg leading-normal">
                Monday to Friday:
                <br />
                9:00 AM – 6:00 PM
              </p>
            </div>
          </div>
        </PageHead>
      </section>
      <ContactSection />
      <div className="sheet bg-mist">
        <FAQSection />
      </div>
    </main>
  );
};

export default ContactPage;
