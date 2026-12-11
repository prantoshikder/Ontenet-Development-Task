import Button from "@/src/components/ui/Button";

export default function HeroActions() {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-center gap-4 sm:flex-nowrap xl:gap-7">
      <Button href="#shop" variant="light">
        Buy Now
      </Button>

      <Button href="#about" variant="outline">
        More info
      </Button>
    </div>
  );
}
