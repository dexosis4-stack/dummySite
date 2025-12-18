import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef(null);
  const quotesRef = useRef([]);

  useEffect(() => {
    // Section fade-in
    gsap.fromTo(
      sectionRef.current,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );

    // Quotes animation (gentle rise)
    gsap.set(quotesRef.current, {
      y: 40,
      autoAlpha: 0,
      force3D: true,
    });

    gsap.to(quotesRef.current, {
      y: 0,
      autoAlpha: 1,
      duration: 1.2,
      stagger: 0.25,
      ease: "power3.out",
      scrollTrigger: {
        trigger: quotesRef.current,
        start: "top 70%",
      },
    });
  }, []);

  const testimonials = [
    {
      quote:
        "The gift felt deeply personal. It wasn’t just something I gave — it was something they truly felt.",
      name: "Ananya",
      context: "Anniversary Gift",
    },
    {
      quote:
        "Every detail was thoughtful. From the packaging to the experience, it felt quietly luxurious.",
      name: "Rohit",
      context: "Personal Celebration",
    },
    {
      quote:
        "Our corporate gifting finally felt intentional. Clients noticed — and remembered.",
      name: "Neha",
      context: "Corporate Gifting",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-40 bg-[#FAF8F6] overflow-hidden"
    >
      {/* Ambient accent */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-[#E8C07D]/20 blur-[200px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs tracking-[0.35em] uppercase text-black/50">
            Words from our clients
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-serif leading-tight text-black">
            Moments
            <br />
            <span className="text-black/50">
              that meant something.
            </span>
          </h2>
        </div>

        {/* Testimonials */}
        <div className="mt-24 grid md:grid-cols-3 gap-12">
          {testimonials.map((item, i) => (
            <div
              key={i}
              ref={(el) => (quotesRef.current[i] = el)}
              className="will-change-transform p-10 rounded-3xl bg-white/70 backdrop-blur border border-black/5 shadow-[0_20px_60px_rgba(0,0,0,0.06)]"
            >
              <p className="text-lg leading-relaxed text-black/70 font-light">
                “{item.quote}”
              </p>

              <div className="mt-8">
                <p className="text-black font-medium">
                  {item.name}
                </p>
                <p className="text-sm text-black/50">
                  {item.context}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle trust line */}
        <p className="mt-20 text-center text-sm tracking-wide text-black/40">
          Trusted by thoughtful givers who value meaning over noise.
        </p>
      </div>
    </section>
  );
}
