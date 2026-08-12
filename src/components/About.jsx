import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-label", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".about-image", {
        y: 80,
        opacity: 0,
        scale: 0.94,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".about-content", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.to(".about-image", {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative px-6 py-32 md:px-10 md:py-44"
    >
      <div className="mx-auto max-w-7xl">
        <div className="about-label mb-16 flex items-center gap-4">
          <span className="h-px w-10 bg-[#39FF88]" />
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            About me
          </p>
        </div>
        <div className="grid items-center gap-16 md:grid-cols-2 md:gap-24">
          <div className="relative">
            <div className="about-image relative mx-auto aspect-4/5 max-w-md overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
              <img
                src="/profile.jpg"
                alt="Adnan Khan"
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </div>
          <div className="about-content">
            <p className="mb-6 text-sm uppercase tracking-[0.25em] text-[#39FF88]">
              Frontend Developer
            </p>
            <h2 className="max-w-xl text-4xl font-medium leading-tight tracking-tight text-white md:text-6xl">
              A developer who
              <span className="text-zinc-500"> cares about the details.</span>
            </h2>
            <div className="mt-8 max-w-xl space-y-5 text-sm leading-7 text-zinc-400 md:text-base">
              <p>
                I build modern web interfaces with a focus on performance,
                usability, and thoughtful interaction design.
              </p>
              <p>
                My main focus is frontend development with React and
                JavaScript, while continuously expanding into full-stack
                development and modern web technologies.
              </p>
              <p>
                I enjoy turning ideas into interfaces that feel simple,
                responsive, and intentional.
              </p>
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-8 border-t border-zinc-800 pt-8">
              <div>
                <p className="text-3xl font-medium text-white">
                  3+
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-zinc-600">
                  Years experience
                </p>
              </div>
              <div>
                <p className="text-3xl font-medium text-white">
                  React
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-zinc-600">
                  Primary stack
                </p>
              </div>
              <a href="#skills">
                <p className="text-3xl font-medium text-white">
                  Skills
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-zinc-600">
                  Tech stack
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute right-[-15%] top-[20%] z-0 h-125 w-125 rounded-full bg-[#39FF88]/5 blur-[140px]"/>
    </section>
  );
};

export default About;