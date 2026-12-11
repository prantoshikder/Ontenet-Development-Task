import HeroInfo from "./HeroInfo";
import HeroTitle from "./HeroTitle";
import ProductCan from "./ProductCan";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex w-full max-w-480 flex-1 flex-col justify-between gap-12 px-5 pb-12 sm:px-10 lg:px-12 xl:px-20 2xl:px-22.5 lg:pb-[max(4rem,14dvh)]"
    >
      <div className="flex flex-1 items-center justify-center py-10 lg:py-0">
        <div className="relative">
          <HeroTitle />
          <ProductCan />
        </div>
      </div>
      <HeroInfo />
    </section>
  );
}
