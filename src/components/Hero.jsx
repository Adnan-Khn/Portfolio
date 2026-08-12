import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      timeline
        .from(".hero-small", {
          y: 30,
          opacity: 0,
          duration: 0.8,
        })
        .from(
          ".hero-line",
          {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.12,
          },
          "-=0.4",
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.7",
        )
        .from(
          ".hero-actions",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5",
        )
        .from(
          ".hero-scroll",
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
          },
          "-=0.3",
        );

      gsap.to(".hero-content", {
        y: -120,
        opacity: 0.35,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen overflow-hidden px-6 pt-32 md:px-10"
    >
      <div className="hero-content mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl flex-col justify-center">
        <div className="hero-small mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#39FF88] shadow-[0_0_12px_#39FF88]" />
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Frontend Developer · India
          </p>
        </div>

        <div className="overflow-hidden">
          <h1 className="hero-line text-[16vw] font-semibold leading-[0.78] tracking-[-0.07em] text-white sm:text-[14vw] md:text-[12vw] lg:text-[10.5vw]">
            FRONTEND
          </h1>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="overflow-hidden">
            <h1 className="hero-line text-[16vw] font-semibold leading-[0.78] tracking-[-0.07em] text-[#39FF88] sm:text-[14vw] md:text-[12vw] lg:text-[10.5vw]">
              DEVELOPER
            </h1>
          </div>
          <div className="hero-description mt-10 max-w-sm md:mb-2 md:mt-0">
            <p className="text-sm leading-7 text-zinc-400 md:text-base">
              I design and build modern digital experiences where thoughtful
              interfaces meet clean, scalable frontend engineering.
            </p>
          </div>
        </div>

        <div className="hero-actions mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="rounded-full border bg-[#39ff88] px-6 py-3 text-sm text-zinc-800 shadow-[0_0_20px_#39ff8866] transition-all duration-300 hover:shadow-[0_0_30px_#39ff88] hover:text-black"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-zinc-800 px-6 py-3 text-sm text-zinc-300 transition-all duration-300 hover:border-zinc-600 hover:text-white"
          >
            Let's talk
          </a>
        </div>
        <div className="hero-scroll absolute bottom-8 left-6 flex items-center gap-3 text-zinc-600 md:left-10">
          <ArrowDown size={16} />
          <span className="text-[10px] uppercase tracking-[0.3em]">
            Scroll to explore
          </span>
        </div>
      </div>
      <div className="pointer-events-none absolute right-[-15%] top-[20%] z-0 h-125 w-125 rounded-full bg-[#39FF88]/5 blur-[140px]" />
    </section>
  );
};

export default Hero;
