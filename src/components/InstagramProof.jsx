import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import insta1 from "../assets/insta1.png";
import insta2 from "../assets/insta2.png";
import insta3 from "../assets/insta3.png";
import insta4 from "../assets/insta4.png";

gsap.registerPlugin(ScrollTrigger);

export default function InstagramProof() {
  const sectionRef = useRef(null);
  const imagesRef = useRef([]);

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

    // Images reveal
    gsap.set(imagesRef.current, {
      y: 40,
      autoAlpha: 0,
      force3D: true,
    });

    gsap.to(imagesRef.current, {
      y: 0,
      autoAlpha: 1,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 5%",
      },
    });
  }, []);

  const instaImages = [insta1, insta2, insta3, insta4];

  return (
    <section
      ref={sectionRef}
      className="relative py-36 bg-white overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute -top-40 right-20 w-[420px] h-[420px] bg-[#B76E79]/15 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs tracking-[0.35em] uppercase text-black/50">
            Follow the Story
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-serif leading-tight text-black">
            Moments,
            <br />
            <span className="text-black/50">
              shared beyond the box.
            </span>
          </h2>

          <p className="mt-6 text-lg text-black/60 max-w-md">
            A glimpse into the stories, celebrations, and moments we’ve been
            part of — as shared by our community.
          </p>
        </div>

        {/* Image Grid */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6">
          {instaImages.map((img, i) => (
            <div
              key={i}
              ref={(el) => (imagesRef.current[i] = el)}
              className="will-change-transform group relative aspect-square overflow-hidden rounded-2xl"
            >
              <img
                src={img}
                alt={`Instagram moment ${i + 1}`}
                className="w-full h-full object-cover scale-[1.02] group-hover:scale-[1.08] transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>

        {/* Subtle CTA */}
        <div className="mt-20 text-center">
          <a
            href="https://instagram.com/yourhandle"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm tracking-wide text-black/70 hover:text-black transition"
          >
            View more on Instagram →
          </a>
        </div>
      </div>
    </section>
  );
}
