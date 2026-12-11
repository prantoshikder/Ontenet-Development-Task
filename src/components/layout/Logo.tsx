import logoImage from "@/public/images/logo/brand-logo.png";
import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  onClick?: () => void;
  preload?: boolean;
};

export default function Logo({ onClick, preload = true }: LogoProps) {
  return (
    <Link
      href="#home"
      aria-label="NITRO home"
      onClick={onClick}
      className="inline-flex shrink-0"
    >
      <Image
        src={logoImage}
        alt="NITRO"
        preload={preload}
        className="h-4 w-auto lg:h-4.5"
      />
    </Link>
  );
}
