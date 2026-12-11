import { navLinks } from "@/src/data/site";
import Link from "next/link";

export default function NavLinks() {
  return (
    <ul className="hidden items-center gap-10 lg:flex xl:gap-20">
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-sm text-white/90 transition-colors hover:text-accent"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
