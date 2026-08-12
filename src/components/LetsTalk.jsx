import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const LetsTalk = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const button = buttonRef.current;

    const ctx = gsap.context(() => {
      gsap.from(heading.children, {
        y: 120,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
        },
      });
      gsap.to(button, {
        rotation: 360,
        ease: "none",
        scrollTrigger: {
          trigger: button,
          start: "top 75%",
          end: "top 25%",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lets-talk"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05050595] px-6 py-32 text-white"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#39ff88]/5 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="whitespace-nowrap text-[25vw] font-black uppercase leading-none text-white/2">
          TALK
        </span>
      </div>
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.5em] text-[#39ff88]">
          Have an idea?
        </p>
        <div
          ref={headingRef}
          className="overflow-hidden font-bold uppercase tracking-tight"
        >
          <div className="text-6xl leading-[0.85] sm:text-7xl md:text-8xl lg:text-[9rem]">
            Let's
          </div>

          <div className="text-6xl leading-[0.85] text-[#39ff88] sm:text-7xl md:text-8xl lg:text-[9rem]">
            Talk.
          </div>
        </div>
        <p className="mt-10 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
          Whether you have a project in mind, a collaboration opportunity, or
          just want to say hello, I'm always open to a good conversation.
        </p>
        <a
          ref={buttonRef}
          href="#contact"
          className="group mt-12 flex h-36 w-36 items-center justify-center rounded-full border border-[#39ff88] text-sm font-bold uppercase tracking-widest text-[#39ff88] transition-all duration-500 hover:bg-[#39ff88] hover:text-black sm:h-44 sm:w-44"
        >
          <span className="flex items-center gap-2">
            Get in touch
            <ArrowUpRight
              size={20}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </span>
        </a>
        <div className="mt-24 flex w-full items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-600">
            Available for opportunities
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>
      </div>
      <div className="pointer-events-none absolute right-[-15%] top-[20%] z-0 h-125 w-125 rounded-full bg-[#39FF88]/5 blur-[140px]" />
    </section>
  );
};

export default LetsTalk;
