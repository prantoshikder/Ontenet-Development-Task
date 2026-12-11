import { socialLinks } from "@/src/data/site";
import SocialIcon from "@/src/components/icons/SocialIcon";

export default function SocialLinks() {
  return (
    <ul className="flex shrink-0 items-center gap-4 sm:gap-5 lg:gap-3 xl:gap-6">
      {socialLinks.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="flex size-9 items-center justify-center rounded-full border border-accent text-accent transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-black"
          >
            <SocialIcon name={social.name} />
          </a>
        </li>
      ))}
    </ul>
  );
}
