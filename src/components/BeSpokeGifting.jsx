import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BespokeGifting() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    // Section fade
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
        },
      }
    );

    // Left content → from left
    gsap.set(leftRef.current, {
      x: -80,
      autoAlpha: 0,
      force3D: true,
    });

    gsap.to(leftRef.current, {
      x: 0,
      autoAlpha: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    });

    // Steps → from right
    gsap.set(stepsRef.current, {
      x: 80,
      autoAlpha: 0,
      force3D: true,
    });

    gsap.to(stepsRef.current, {
      x: 0,
      autoAlpha: 1,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    });
  }, []);

  return (
    <section
      id="bespoke"
      ref={sectionRef}
      className="relative py-40 bg-white overflow-hidden"
    >
      {/* Ambient accent */}
      <div className="absolute -bottom-40 left-20 w-[420px] h-[420px] bg-[#B76E79]/15 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24 items-center">
        
        {/* LEFT — MESSAGE */}
        <div ref={leftRef} className="will-change-transform">
          <span className="text-xs tracking-[0.35em] uppercase text-black/50">
            Bespoke Gifting
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-serif leading-tight text-black">
            Designed
            <br />
            <span className="text-black/50">
              around your moment.
            </span>
          </h2>

          <p className="mt-8 text-lg text-black/60 max-w-md leading-relaxed">
            No two occasions are the same.
            We curate gifts that reflect your intent,
            your story, and the emotion behind it.
          </p>

          <button className="mt-12 px-10 py-4 rounded-full bg-black text-white text-sm tracking-wide hover:bg-black/90 transition">
            Start a Custom Order
          </button>
        </div>

        {/* RIGHT — STEPS */}
        <div className="space-y-10">
          {[
            {
              step: "01",
              title: "Share the Occasion",
              desc: "Tell us who it’s for, why it matters, and what you want them to feel.",
            },
            {
              step: "02",
              title: "We Curate with Intent",
              desc: "Our team designs a gifting experience tailored to your story.",
            },
            {
              step: "03",
              title: "Deliver the Moment",
              desc: "A beautifully crafted gift, ready to be remembered.",
            },
          ].map((item, i) => (
            <div
              key={i}
              ref={(el) => (stepsRef.current[i] = el)}
              className="will-change-transform flex gap-8 p-8 rounded-3xl bg-[#FAF8F6] border border-black/5"
            >
              <span className="text-3xl font-serif text-black/30">
                {item.step}
              </span>

              <div>
                <h3 className="text-xl font-medium text-black">
                  {item.title}
                </h3>
                <p className="mt-3 text-black/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
