import React, { useState } from "react";
import PageHead from "../components/common/PageHead";
import { Scan } from "../components/common/Reveal";

interface Article {
  id: number;
  category: string;
  date: string;
  title: string;
  author?: string;
  authorRole?: string;
  image: string;
  featured?: boolean;
}

const articles: Article[] = [
  {
    id: 1,
    category: "Implementation",
    date: "March 2, 2026",
    title: "5 growth levers most companies ignore until it is too late.",
    image:
      "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?w=1000",
  },
  {
    id: 2,
    category: "Technology Selection",
    date: "March 2, 2026",
    title: "Hiring a growth team vs hiring a growth partner.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000",
  },
  {
    id: 3,
    category: "ROI & Strategy",
    date: "February 20, 2026",
    title: "What a growth audit actually reveals about your business.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
  },
  {
    id: 4,
    category: "Risk Management",
    date: "February 5, 2026",
    title: "Scaling too fast: the risks nobody talks about.",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1000",
  },
  {
    id: 5,
    category: "Risk Management",
    date: "January 24, 2026",
    title: "Why most growth strategies fail within 6 months.",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1000",
  },
  {
    id: 6,
    category: "ROI & Strategy",
    date: "January 15, 2026",
    title: "How to measure the real ROI of a growth engagement.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000",
  },
  {
    id: 7,
    category: "Implementation",
    date: "November 5, 2025",
    title: "Building a sales process that actually scales.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
  },
  {
    id: 8,
    category: "Technology Selection",
    date: "January 20, 2026",
    title: "When to invest in RevOps tooling and when to wait.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
  },
];

const featuredArticle: Article = {
  id: 0,
  category: "Technology Selection",
  date: "March 4, 2026",
  title: "Your CRM is not the problem. Your process is.",
  author: "Alex Tanaka",
  authorRole: "Growth Operations Lead",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600",
  featured: true,
};

const categories = [
  "All",
  "ROI & Strategy",
  "Implementation",
  "Technology Selection",
  "Risk Management",
];

const ArticleCard: React.FC<{ article: Article; flip: boolean }> = ({
  article,
  flip,
}) => {
  return (
    <article className={`group relative isolate aspect-[1.05/1] cursor-pointer overflow-hidden bg-mist text-ink sm:aspect-[1.3/1] ${flip ? "petal-flip" : "petal"}`}>
      {/* Background Image */}
      <img
        src={article.image}
        alt={article.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-white from-22% via-white/80 via-45% to-white/10 to-75%" />

      {/* Category */}
      <div className="absolute top-7 left-8 z-10 md:top-9 md:left-12">
        <span className="inline-flex items-center gap-2.5 rounded-[14px_4px] bg-white/85 px-4 py-2 text-base font-medium">
          <span className="h-3.5 w-3.5 rounded-full border-[3px] border-ring" />
          {article.category}
        </span>
      </div>

      {/* Article Content */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-7 md:p-10">
        <p className="mb-2 text-[15px] text-ink-2">{article.date}</p>

        <h3 className="title max-w-[19em] text-[22px] md:text-[clamp(1.5rem,2.1vw,2.1rem)]">
          {article.title}
        </h3>

        <div className="mt-4 flex items-center gap-2 text-azure">
          <span className="text-base font-semibold">Read article</span>
          <span className="text-lg transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
        </div>
      </div>
    </article>
  );
};

const Insights: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <main className="text-ink">
      <PageHead>
        <header>
          <Scan
            as="h1"
            className="display !text-[clamp(3.25rem,10vw,10.5rem)] !leading-[0.95]"
          >
            Insights.
          </Scan>

          <p className="lede mt-7 max-w-[26em] text-ink-2">
            Lessons, frameworks, and honest
            <br />
            takes on what it actually takes to grow.
          </p>
        </header>
      </PageHead>

      <div className="sheet bg-mist">
        <div className="shell pt-10 pb-28 md:pt-16 md:pb-40">
        {/* Featured Hero Article */}
        <article className="petal group relative isolate mb-10 min-h-[480px] cursor-pointer overflow-hidden bg-mist text-ink md:mb-14 md:aspect-[2/1] md:min-h-0">
          <img
            src={featuredArticle.image}
            alt={featuredArticle.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-white from-22% via-white/80 via-45% to-white/10 to-75%" />

          {/* Category */}
          <div className="absolute top-8 left-8 z-10 md:top-12 md:left-16">
            <span className="flex items-center gap-2.5 rounded-[14px_4px] bg-white/85 px-4 py-2 text-base font-medium">
              <span className="h-3.5 w-3.5 rounded-full border-[3px] border-ring" />
              {featuredArticle.category}
            </span>
          </div>

          {/* Featured Content */}
          <div className="absolute bottom-0 left-0 z-10 p-7 md:p-14">
            <p className="mb-3 text-base text-ink-2">
              {featuredArticle.date}
            </p>

            <h2 className="display max-w-[15em] !text-[clamp(1.75rem,4vw,4rem)]">
              {featuredArticle.title}
            </h2>

            <div className="mt-7 flex items-center gap-4">
              <div className="h-12 w-12 overflow-hidden rounded-[14px_4px] bg-white/30">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-base font-semibold">
                  {featuredArticle.author}
                </p>
                <p className="text-sm text-ink-2">
                  {featuredArticle.authorRole}
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Category Filter */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="process-mobile-carousel -mx-1 flex max-w-full items-center gap-1 overflow-x-auto px-1 py-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`flex min-h-12 shrink-0 cursor-pointer items-center gap-2.5 px-5 text-[15px] font-semibold transition-[border-radius,background-color,color] duration-500 ${
                  activeCategory === category
                    ? "rounded-[22px_5px] bg-ink text-white"
                    : "rounded-[5px_22px] text-ink-2 hover:bg-white hover:text-ink"
                }`}
              >
                {activeCategory === category && (
                  <span className="h-2 w-2 rounded-full bg-sky" />
                )}
                {category}
              </button>
            ))}
          </div>

          <div className="hidden min-h-12 shrink-0 items-center gap-2 border-b border-ink/40 focus-within:border-azure sm:flex">
            <span className="text-xl">⌕</span>
            <input
              placeholder="Search..."
              className="w-44 bg-transparent text-base outline-none placeholder:text-ink-2"
            />
          </div>
        </div>

        {/* Article Grid */}
        <section
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6"
          aria-label="Latest insights"
        >
          {filteredArticles.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              flip={index % 4 === 1 || index % 4 === 2}
            />
          ))}
        </section>
        </div>
      </div>
    </main>
  );
};

export default Insights;
