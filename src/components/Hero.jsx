import { useEffect, useRef } from "react";
import gsap from "gsap";
import heroImage from "../assets/hero.png"

export default function Hero() {
  const textRef = useRef(null);
  const imageRef = useRef(null);
  const orb1 = useRef(null);
  const orb2 = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      textRef.current.children,
      { y: 80, opacity: 0, filter: "blur(6px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.3,
        stagger: 0.18,
      }
    ).fromTo(
      imageRef.current,
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.4 },
      "-=0.9"
    );

    gsap.to(orb1.current, {
      y: -40,
      x: 20,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(orb2.current, {
      y: 30,
      x: -20,
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F7F5F2] flex items-center">

      {/* Ambient Orbs */}
      <div
        ref={orb1}
        className="absolute top-24 left-16 w-[320px] h-[320px] rounded-full bg-gradient-to-br from-[#FFD6A5]/60 to-[#FFAFCC]/40 blur-[140px]"
      />
      <div
        ref={orb2}
        className="absolute bottom-32 right-20 w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-[#CDB4DB]/40 to-[#BDE0FE]/50 blur-[160px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

        {/* TEXT */}
        <div ref={textRef}>
          <span className="inline-block mb-5 px-5 py-2 rounded-full text-xs tracking-[0.2em] uppercase bg-white/60 backdrop-blur border border-black/5 text-black/70">
            A New Way to Gift
          </span>

          <h1 className="text-5xl md:text-7xl font-serif leading-tight text-[#1C1C1C]">
            Curated Gifts
            <br />
            <span className="bg-gradient-to-r from-[#B76E79] to-[#E8C07D] bg-clip-text text-transparent">
              Designed to Feel
            </span>
          </h1>

          <p className="mt-7 text-lg text-black/60 max-w-md leading-relaxed">
            Where emotion meets elegance. Each gift is crafted to leave a lasting
            impression — not just exchanged, but remembered.
          </p>

          <div className="mt-12 flex items-center gap-6">
            <button className="group relative px-10 py-4 rounded-full bg-black text-white text-sm tracking-wide overflow-hidden">
              <span className="relative z-10">Explore Collection</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#B76E79] to-[#E8C07D] opacity-0 group-hover:opacity-100 transition" />
            </button>

            <button className="px-10 py-4 rounded-full border border-black/20 text-black/80 hover:bg-black/5 transition">
              Bespoke Gifting
            </button>
          </div>
        </div>

        {/* IMAGE */}
        <div className="relative">
          <div className="absolute -inset-10 rounded-[3rem] bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_40px_120px_rgba(0,0,0,0.15)]" />

          <img
            ref={imageRef}
            src={heroImage}
            alt="Luxury Gift"
            className="relative rounded-[2.5rem] object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
