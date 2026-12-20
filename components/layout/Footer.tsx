import { BackToTop } from "@/components/layout/BackToTop";
import { site } from "@/data/site";

/** One slim line under Contact. Contact already carries the links, so
 *  the footer doesn't repeat them.
 *
 *  A server component on purpose: the page is prerendered, so the year is
 *  the build's year. Computed in a client component it re-ran on hydration
 *  and, once the calendar year changed after a deploy, the text no longer
 *  matched the HTML (React error #418). It updates on the next deploy. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-5 sm:px-8">
      <div className="max-w-6xl mx-auto border-t border-border py-6 flex items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © {year} {site.name}
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
