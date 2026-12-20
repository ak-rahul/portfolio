import { BackToTop } from "@/components/layout/BackToTop";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { site } from "@/data/site";

/** One slim line under Contact. Contact already carries the links, so
 *  the footer doesn't repeat them. */
export default function Footer() {
  return (
    <footer className="px-5 sm:px-8">
      <div className="max-w-6xl mx-auto border-t border-border py-6 flex items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © <CopyrightYear buildYear={new Date().getFullYear()} /> {site.name}
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
