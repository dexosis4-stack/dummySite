import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      contentRef.current,
      { y: 60, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 20%",
        },
      }
    );
  }, []);

  return (
    <footer
    id="contact"
      ref={sectionRef}
      className="relative py-40 bg-[#0F0F0F] text-white overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#E8C07D]/20 blur-[220px] rounded-full" />

      <div
        ref={contentRef}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <span className="text-xs tracking-[0.35em] uppercase text-white/50">
          Ready when you are
        </span>

        <h2 className="mt-8 text-5xl md:text-6xl font-serif leading-tight">
          Let’s create
          <br />
          <span className="text-white/60">
            something meaningful.
          </span>
        </h2>

        <p className="mt-8 text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
          Whether it’s a celebration, a personal moment, or a bespoke gifting
          experience — we’re here to help you do it beautifully.
        </p>

        {/* CTAs */}
        <div className="mt-14 flex flex-col sm:flex-row justify-center gap-6">
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="px-10 py-4 rounded-full bg-white text-black text-sm tracking-wide hover:bg-white/90 transition"
          >
            Start on WhatsApp
          </a>

          <a
            href="mailto:hello@yourbrand.com"
            className="px-10 py-4 rounded-full border border-white/30 text-sm tracking-wide text-white hover:bg-white/10 transition"
          >
            Email Us
          </a>
        </div>

        {/* Divider */}
        <div className="mt-24 border-t border-white/10" />

        {/* Bottom */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Your Brand Name. All rights reserved.</p>

          <div className="flex gap-6">
            <a
              href="https://instagram.com/yourhandle"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Instagram
            </a>
            <a href="#" className="hover:text-white transition">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
