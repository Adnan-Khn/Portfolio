import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  "React",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "Redux",
  "Tailwind CSS",
  "GSAP",
  "HTML",
  "CSS",
  "Git",
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills-heading", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      gsap.from(".skill-item", {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-list",
          start: "top 90%",
        },
      });

      gsap.to(".skills-track", {
        xPercent: -20,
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
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden py-32 md:py-44"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="skills-heading mb-16 flex items-end justify-between">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-[#39FF88]" />
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                Skills & tools
              </p>
            </div>
            <h2 className="max-w-2xl text-4xl font-medium tracking-tight text-white md:text-6xl">
              Technologies I use to
              <span className="text-zinc-600"> build things.</span>
            </h2>
          </div>
        </div>
      </div>
      <div className="skills-list relative mt-10 overflow-hidden border-y border-zinc-900 py-8">
        <div className="skills-track flex w-max items-center gap-8">
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={`${skill}-${index}`}
              className="skill-item flex items-center gap-8"
            >
              <span className="whitespace-nowrap text-3xl font-medium tracking-tight text-zinc-300 md:text-5xl">
                {skill}
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#39FF88] shadow-[0_0_10px_#39FF88]" />
            </div>
          ))}
        </div>        
      </div>
          <div className="pointer-events-none absolute right-[-15%] top-[20%] z-0 h-125 w-125 rounded-full bg-[#39FF88]/5 blur-[140px]"/>
      <div className="mx-auto mt-20 grid max-w-7xl gap-8 px-6 md:grid-cols-3 md:px-10">
        <div className="border-t border-zinc-800 pt-6">
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-600">
            Frontend
          </p>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            React, JavaScript, TypeScript, Next.js, HTML, CSS and
            responsive UI development.
          </p>
        </div>
        <div className="border-t border-zinc-800 pt-6">
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-600">
            UI & Animation
          </p>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Tailwind CSS, GSAP, animations, interactions and
            component-driven interfaces.
          </p>
        </div>
        <div className="border-t border-zinc-800 pt-6">
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-600">
            Workflow
          </p>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Git, REST APIs, Redux Toolkit, React Query and modern
            frontend development workflows.
          </p>
        </div>
        <div className="border-t border-zinc-800 pt-6">
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-600">
            Backend
          </p>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Still Learning ...
          </p>
        </div>
      </div>
      
    </section>
  );
};

export default Skills;