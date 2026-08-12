import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "SkyMart",
    category: "E-Commerce Interface",
    description:
      "A modern e-commerce frontend focused on clean product discovery, responsive layouts and a smooth shopping experience.",
    technologies: ["React", "Tailwind CSS", "React Query"],
    image: "../../public/SkyMart.png",
    link: "https://adnan-khn.github.io/SkyMart/",
  },
  {
    number: "02",
    title: "Productivity DashBoard",
    category: "Productivity",
    description:
      "A modern productivity experience built with solely JavaScript featuring API-driven content and a responsive editorial interface.",
    technologies: ["JavaScript, CSS, Weather API"],
    image: "../../public/PD.png",
    link: "https://productivity-dashboard-77wjc3lcw-adnan-khns-projects.vercel.app/",
  },
];

const Work = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".work-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.utils.toArray(".project-card").forEach((card) => {
        gsap.from(card, {
          y: 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative px-6 py-32 md:px-10 md:py-44"
    >
      <div className="mx-auto max-w-7xl">
        <div className="work-heading mb-20">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-[#39FF88]" />
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              Selected work
            </p>
          </div>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl text-5xl font-medium leading-[0.95] tracking-tight text-white md:text-7xl">
              A few things
              <span className="text-zinc-600"> I've built.</span>
            </h2>
            <p className="max-w-xs text-sm leading-6 text-zinc-500">
              A selection of projects that represent my approach to frontend
              development and interface design.
            </p>
          </div>
        </div>
        <div className="space-y-32">
          {projects.map((project) => (
            <article key={project.number} className="project-card group">
              <div className="grid gap-10 md:grid-cols-[0.35fr_1fr]">
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-[#39FF88]">{project.number}</p>
                    <p className="mt-5 text-xs uppercase tracking-[0.2em] text-zinc-600">
                      {project.category}
                    </p>
                    <h3 className="mt-4 text-4xl font-medium tracking-tight text-white md:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mt-6 max-w-sm text-sm leading-7 text-zinc-500">
                      {project.description}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={project.link}
                    className="mt-10 flex w-fit items-center gap-2 text-sm text-zinc-300 transition-colors duration-300 hover:text-[#39FF88]"
                  >
                    View project
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>
                </div>
                <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#39FF88]/40 hover:shadow-[0_0_40px_rgba(57,255,136,0.15)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 "
                  />
                  <div className="pointer-events-none absolute inset-1 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-60" />
                </div>
              </div>
              <div className="pointer-events-none absolute right-[-15%] top-[20%] z-0 h-125 w-125 rounded-full bg-[#39FF88]/5 blur-[140px]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
