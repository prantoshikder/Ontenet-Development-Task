export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export type SocialName = "facebook" | "instagram" | "x" | "linkedin";

export const socialLinks: { name: SocialName; label: string; href: string }[] =
  [
    { name: "facebook", label: "Facebook", href: "https://facebook.com" },
    { name: "instagram", label: "Instagram", href: "https://instagram.com" },
    { name: "x", label: "X (Twitter)", href: "https://x.com" },
    { name: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  ];
