import { Github, Linkedin } from "lucide-react";
import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { ...socials.github, Icon: Github },
  { ...socials.linkedin, Icon: Linkedin },
];

/** GitHub/LinkedIn logo + name links, shared by the Hero and the mobile
 *  menu. The name sits next to the logo so the links read at a glance
 *  instead of as two small grey glyphs. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2", className)}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors duration-150"
        >
          <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
          <span className="link-grow">{label}</span>
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      ))}
    </div>
  );
}
