import SocialLinks from "@/src/components/common/SocialLinks";
import HeroActions from "./HeroActions";

// Layout by screen size:
// - mobile: everything stacked and centred
// - md:     text on its own row, then buttons (left) + socials (right)
// - lg:     one row; each part takes only the width it needs (flex)
// - xl:     one row with the buttons exactly centred, as in the design
export default function HeroInfo() {
  return (
    <div className="flex animate-rise flex-col items-center gap-8 text-center [animation-delay:0.4s] md:flex-row md:flex-wrap md:justify-between md:gap-y-6 md:text-left lg:flex-nowrap xl:grid xl:grid-cols-[1fr_auto_1fr]">
      <p className="max-w-sm text-sm uppercase leading-relaxed text-white/90 md:w-full md:max-w-none lg:w-auto lg:max-w-sm xl:max-w-md">
        Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
        libero et velit interdum, ac.
      </p>

      <HeroActions />

      <div className="flex justify-center xl:justify-end">
        <SocialLinks />
      </div>
    </div>
  );
}
