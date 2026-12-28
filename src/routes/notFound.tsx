import PageHead from "../components/common/PageHead";
import { Scan } from "../components/common/Reveal";

/** Shown for any address without a page, including articles still to be published. */
const NotFoundPage: React.FC = () => {
  return (
    <main>
      <PageHead fade>
        <Scan as="h1" className="display !text-[clamp(2.5rem,7vw,7.5rem)]">
          This page isn't published yet.
        </Scan>
        <p className="lede mt-7 max-w-[28em] text-ink-2">
          Head back to the homepage, or contact us and we'll send you what you
          were looking for.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="/" className="btn btn-night">
            Go to homepage
          </a>
          <a href="/contact" className="btn btn-ghost">
            Contact us
          </a>
        </div>
      </PageHead>
    </main>
  );
};

export default NotFoundPage;
