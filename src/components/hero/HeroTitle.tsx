// Sized from the 1920px Figma frame: the "NITRO" letters span ~91% of the
// frame (1753px) with a 400px cap height. In Kanit ExtraBold Italic with
// tight tracking the ink is 2.822em wide, so 32vw ≈ the design at any width
// (capped at the 1920px value, 38.4rem = 614px).
export default function HeroTitle() {
  return (
    <h1
      aria-label="NITRO"
      className="block select-none font-display text-[33vw] font-extrabold italic leading-none tracking-tight text-accent sm:text-[min(32vw,38.4rem)]"
    >
      NITRO
    </h1>
  );
}
