import Hero from "@/src/components/hero/Hero";
import Navbar from "@/src/components/layout/Navbar";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_at_center,#1c1c1c_0%,#0a0a0a_55%,#000_100%)]">
      <Navbar />
      <Hero />
    </main>
  );
}
