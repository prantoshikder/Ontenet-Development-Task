import Button from "@/src/components/ui/Button";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <header className="relative z-30 animate-rise">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-480 items-center justify-between px-5 py-6 sm:px-10 lg:px-12 xl:px-20 2xl:px-22.5 lg:py-8"
      >
        <Logo />

        <NavLinks />

        <div className="hidden lg:block">
          <Button href="#shop">Buy Now</Button>
        </div>

        <MobileMenu />
      </nav>
    </header>
  );
}
