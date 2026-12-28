import { useState } from "react";
import { faqCategories } from "../../../data/dataConfig";
import { Scan } from "../../common/Reveal";

const FAQSection = () => {
  const [activeCategory, setActiveCategory] = useState("general");
  const [activeQuestion, setActiveQuestion] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const currentCategory = faqCategories.find(
    (category) => category.id === activeCategory,
  );

  const questions = currentCategory?.questions ?? [];

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setActiveQuestion(0);
  };

  const handleQuestionClick = (index: number) => {
    setActiveQuestion((current) => (current === index ? null : index));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("support@biocipher.com");
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      window.location.href = "mailto:support@biocipher.com";
    }
  };

  const contact = (
    <div className="flex flex-col gap-5">
      <div className="flex -space-x-3">
        {[1, 2, 3].map((item) => (
          <img
            key={item}
            src={`/trust/avatar-${item}.png`}
            alt=""
            className="h-16 w-16 rounded-full border-[3px] border-mist bg-line object-cover"
          />
        ))}
      </div>
      <div className="min-w-0">
        <p className="text-base text-ink-2">
          More questions? Reach out anytime.
        </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="title group mt-1.5 flex max-w-full cursor-pointer items-center gap-3 text-xl text-ink transition-colors duration-300 hover:text-primary md:text-2xl"
              aria-label="Copy support@biocipher.com"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px_3px] bg-primary text-white">
                {copied ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                  </svg>
                )}
              </span>

              <span className="truncate">
                {copied ? "Email copied!" : "support@biocipher.com"}
              </span>
            </button>
      </div>
    </div>
  );

  return (
    <section className="under-sheet w-full pt-28 text-ink md:pt-40">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-12 lg:sticky lg:top-32 lg:self-start">
          <Scan className="display">Common Questions</Scan>

          {/* Contact */}
          <div className="hidden lg:block">{contact}</div>
        </div>

        <div className="min-w-0">
          {/* Category Navigation */}
          <div
            className="process-mobile-carousel -mx-1 flex gap-1 overflow-x-auto px-1 py-1"
            role="tablist"
            aria-label="FAQ categories"
          >
            {faqCategories.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`faq-tab-${category.id}`}
                  aria-selected={isActive}
                  aria-controls={`faq-panel-${category.id}`}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`min-h-12 shrink-0 cursor-pointer px-4 text-[15px] font-semibold transition-[border-radius,background-color,color] duration-500 sm:px-6 ${
                    isActive
                      ? "rounded-[22px_5px] bg-primary text-white"
                      : "rounded-[5px_22px] text-ink-2 hover:bg-white hover:text-ink"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Questions */}
          <div
            id={`faq-panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`faq-tab-${activeCategory}`}
            className="mt-6 border-t border-line"
          >
            {questions.map((item, index) => {
              const isOpen = activeQuestion === index;

              return (
                <article
                  key={`${activeCategory}-${index}`}
                  className="border-b border-line"
                >
                  <button
                    type="button"
                    onClick={() => handleQuestionClick(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${activeCategory}-${index}`}
                    className="group flex min-h-[84px] w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="title text-lg text-ink md:text-[22px]">
                      {item.question}
                    </span>

                    {/* The ring fills once its question is open */}
                    <span
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[5px] transition-colors duration-500 ${
                        isOpen
                          ? "border-primary bg-primary text-white"
                          : "border-[#c3cfe2] text-ink group-hover:border-primary"
                      }`}
                    >
                      <span className="absolute h-0.5 w-3 bg-current" />
                      <span
                        className={`absolute h-3 w-0.5 bg-current transition-transform duration-500 ${
                          isOpen ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${activeCategory}-${index}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[42em] pb-8 text-base leading-relaxed text-ink-2 md:text-[17px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="lg:hidden">{contact}</div>
      </div>
    </section>
  );
};

export default FAQSection;
