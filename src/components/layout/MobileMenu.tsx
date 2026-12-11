"use client";

import Button from "@/src/components/ui/Button";
import Drawer from "@/src/components/ui/Drawer";
import { navLinks } from "@/src/data/site";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="flex size-10 cursor-pointer flex-col items-center justify-center gap-1.5"
      >
        <span className="h-0.5 w-6 bg-white" />
        <span className="h-0.5 w-6 bg-white" />
        <span className="h-0.5 w-6 bg-white" />
      </button>

      <Drawer open={open} onClose={close} side="right" label="Menu">
        <div className="flex h-20 shrink-0 items-center px-10">
          <Logo onClick={close} preload={false} />
        </div>

        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col justify-center gap-10 px-10"
        >
          <ul className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                // Links slide in one after another once the panel is open.
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
                className={`transition-[opacity,translate] duration-500 ease-out ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
              >
                <Link
                  href={link.href}
                  onClick={close}
                  className="font-display text-3xl font-extrabold italic text-white transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div
            style={{
              transitionDelay: open ? `${150 + navLinks.length * 60}ms` : "0ms",
            }}
            className={`transition-[opacity,translate] duration-500 ease-out ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
          >
            <Button href="#shop" onClick={close}>
              Buy Now
            </Button>
          </div>
        </nav>
      </Drawer>
    </div>
  );
}
