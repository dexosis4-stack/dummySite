import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import collection1 from "../assets/collection1.png";
import collection2 from "../assets/collection2.png";
import collection3 from "../assets/collection3.png";

gsap.registerPlugin(ScrollTrigger);

export default function SignatureCollections() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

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

    // Header animation
    gsap.fromTo(
      ".header",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    // Preset cards (alternate directions)
    cardsRef.current.forEach((card, i) => {
      gsap.set(card, {
        y: 60,
        x: i % 2 === 0 ? -80 : 80,
        autoAlpha: 0,
        force3D: true,
      });
    });

    // Animate cards
    gsap.to(cardsRef.current, {
      y: 0,
      x: 0,
      autoAlpha: 1,
      duration: 1,
      stagger: 0.25,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".header",
        start: "top 60%",
      },
    });
  }, []);

  const collections = [
    {
      title: "Celebrations",
      desc: "Birthdays, anniversaries, milestones — gifts that mark the moment.",
      image: collection1,
    },
    {
      title: "Personal Moments",
      desc: "Thoughtful gestures, just because.",
      image: collection2,
    },
    {
      title: "Bespoke & Corporate",
      desc: "Tailored gifting experiences for teams and brands.",
      image: collection3,
    },
  ];

  return (
    <section
    id="collections"
      ref={sectionRef}
      className="relative py-40 bg-[#F7F5F2] overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#E8C07D]/25 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl header">
          <span className="text-xs tracking-[0.35em] uppercase text-black/50">
            Signature Collections
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-serif leading-tight text-black">
            Moments,
            <br />
            <span className="text-black/50">
              curated for every story.
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-24 grid md:grid-cols-3 gap-10">
          {collections.map((item, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="will-change-transform group relative h-[420px] rounded-[2.5rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.08)]"
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover scale-[1.02] group-hover:scale-[1.06] transition-transform duration-700"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />

              {/* CONTENT */}
              <div className="relative z-10 h-full flex flex-col justify-end p-10">
                <h3 className="text-2xl font-serif text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-white/80 leading-relaxed">
                  {item.desc}
                </p>

                <span className="mt-6 inline-block text-sm tracking-wide text-white/90">
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
