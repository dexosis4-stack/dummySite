import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    // SECTION FADE (subtle, premium)
    gsap.fromTo(
      sectionRef.current,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    // LEFT COLUMN → FROM LEFT
    gsap.set(".philosophy-left", {
      x: -80,
      autoAlpha: 0,
      force3D: true,
    });

    gsap.to(".philosophy-left", {
      x: 0,
      autoAlpha: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      },
    });

    // RIGHT CARDS → FROM RIGHT
    gsap.set(itemsRef.current, {
      x: 10,
      opacity:0,
      autoAlpha: 0,
      force3D: true,
    });

    gsap.to(itemsRef.current, {
      x: 0,
      opacity:1,
      autoAlpha: 1,
      duration: 1,
      stagger: 0.25,
      ease: "power3.out",
      
      scrollTrigger: {
        trigger:".philosophy-left",
        start: "top 75%",
        toggleActions: "play none none none",
      },
    });
  }, []);

  return (
    <section
    id="philosophy"
      ref={sectionRef}
      className="relative py-36 bg-gradient-to-b from-white via-[#FAF8F6] to-white overflow-hidden"
    >
      {/* Ambient Accent */}
      <div className="absolute -top-32 right-20 w-[400px] h-[400px] bg-[#E8C07D]/30 blur-[160px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-start">
        
        {/* LEFT — BIG IDEA */}
        <div className="philosophy-left will-change-transform">
          <span className="text-xs tracking-[0.35em] uppercase text-black/50">
            Our Philosophy
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-serif leading-tight text-black">
            Gifting
            <br />
            <span className="text-black/50">
              should feel intentional.
            </span>
          </h2>

          <p className="mt-8 text-lg text-black/60 max-w-md leading-relaxed">
            We believe a gift is not a transaction —
            it’s a gesture, a memory, a story waiting to be told.
          </p>
        </div>

        {/* RIGHT — VALUES */}
        <div className="space-y-10">
          {[
            {
              title: "Thoughtfully Curated",
              desc: "Every item is selected with meaning, purpose, and emotional depth.",
            },
            {
              title: "Emotion-Led Design",
              desc: "Designed to evoke feeling — from the first glance to the final moment.",
            },
            {
              title: "Timeless Quality",
              desc: "No trends. No noise. Just pieces that endure.",
            },
          ].map((item, i) => (
            <div
              key={i}
              ref={(el) => (itemsRef.current[i] = el)}
              className="opacity-0 will-change-transform group relative p-8 rounded-3xl bg-white/60 backdrop-blur border border-black/5 hover:border-black/10 transition"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#E8C07D]/10 to-[#B76E79]/10 opacity-0 group-hover:opacity-100 transition" />

              <h3 className="relative z-10 text-xl font-medium text-black">
                {item.title}
              </h3>

              <p className="relative z-10 mt-4 text-black/60 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
