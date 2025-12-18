import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const tl = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  const links = ["Philosophy", "Collections", "Bespoke", "Contact"];

  // Navbar entrance animation
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -40, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        delay: 1.2,
        duration: 1,
        ease: "power3.out",
      }
    );

    // Mobile menu animation timeline
    tl.current = gsap.timeline({ paused: true });

    tl.current
      .fromTo(
        mobileMenuRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.35, ease: "power2.out" }
      )
      .fromTo(
        ".mobile-link",
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.12,
        },
        "-=0.15"
      );
  }, []);

  // Open / Close mobile menu
  useEffect(() => {
    if (!tl.current) return;
    isOpen ? tl.current.play() : tl.current.reverse();
  }, [isOpen]);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        ref={navRef}
        className="
          fixed
          top-3 md:top-6
          left-1/2 -translate-x-1/2
          z-50
          w-[94%] md:w-[92%]
          max-w-6xl
        "
      >
        <div
          className="
            flex items-center justify-between
            px-5 md:px-8
            py-3 md:py-4
            rounded-full
            bg-white/70 backdrop-blur-xl
            border border-black/10
            shadow-[0_20px_60px_rgba(0,0,0,0.08)]
            transition-all duration-300
            hover:bg-white/80
          "
        >
          {/* Logo */}
          <div className="text-lg font-serif tracking-wide text-black">
            YourBrand
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10 text-sm text-black/70">
            {links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group/navlink transition-colors hover:text-black"
              >
                {item}
                <span
                  className="
                    absolute -bottom-1 left-0
                    h-[1.5px] w-full
                    scale-x-0
                    bg-gradient-to-r from-[#B76E79] to-[#E8C07D]
                    origin-left
                    transition-transform duration-300
                    group-hover/navlink:scale-x-100
                  "
                />
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-black"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* ================= MOBILE MENU OVERLAY ================= */}
      <div
        ref={mobileMenuRef}
        className="
          fixed inset-0 z-40
          flex items-center justify-center
          bg-white/60 backdrop-blur-2xl
          opacity-0
          pointer-events-none
        "
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
      >
        <div className="flex flex-col items-center gap-10 text-xl font-serif">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="
                mobile-link
                text-black/80
                transition
                hover:text-black
              "
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
