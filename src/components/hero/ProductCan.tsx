import Image from "next/image";

const can = { src: "/images/can.png", width: 2180, height: 865 };

// Placement measured from the 1920px Figma frame, as a % of the title box:
// - the can body covers ~23%–74% of the "NITRO" letters → image starts at
//   19.7% and is 64.3% wide (the PNG has transparent margin + shadow);
// - the body's centre (40% down the image) sits on the letters' optical
//   centre, which is 52% down the title's line box for Kanit.
export default function ProductCan() {
  return (
    <div className="pointer-events-none absolute top-[52%] left-[19.7%] z-10 w-[64.3%] translate-y-[-40%]">
      <div className="animate-can-in">
        <Image
          src={can.src}
          width={can.width}
          height={can.height}
          alt="NITRO energy drink can"
          preload
          sizes="(min-width: 1920px) 1100px, 58vw"
          className="h-auto w-full animate-float drop-shadow-[2.5vw_1.5vw_2vw_rgba(0,0,0,0.85)] [animation-delay:1.2s]"
        />
      </div>
    </div>
  );
}
