import { Github, Linkedin } from "lucide-react";
import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { ...socials.github, Icon: Github },
  { ...socials.linkedin, Icon: Linkedin },
];

/** Icon-only GitHub/LinkedIn row shared by Hero and Footer. */
export function SocialLinks({
  iconClassName = "h-5 w-5",
  className,
}: {
  iconClassName?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-5", className)}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="inline-flex items-center justify-center text-muted-foreground hover:text-primary transition-colors duration-150"
        >
          <Icon className={iconClassName} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
