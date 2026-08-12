import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current.children, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
      gsap.from(infoRef.current.children, {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: infoRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-[#05050569] px-6 py-32 text-white md:px-12 md:py-44"
    >
      <div className="pointer-events-none absolute left-0 top-10 select-none">
        <h2 className="text-[20vw] font-black uppercase leading-none text-white/2.5">
          Contact
        </h2>
      </div>
      <div className="relative mx-auto max-w-7xl flex gap-20">
        <div ref={titleRef} className="mb-20">
          <div className="about-label mb-16 flex items-center gap-4">
            <span className="h-px w-10 bg-[#39FF88]" />
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              Contact
            </p>
          </div>
          <h2 className="text-5xl font-bold uppercase leading-[0.9] tracking-tight sm:text-6xl md:text-8xl">
            Let's build
          </h2>
          <h2 className="text-5xl font-bold uppercase leading-[0.9] tracking-tight text-[#39ff88] sm:text-6xl md:text-8xl">
            something.
          </h2>
        </div>
        <div className="flex flex-col">
          <div ref={infoRef} className="flex items-center justify-between">
            <div>
              <p className="mb-8 max-w-md text-base leading-7 text-gray-400 md:text-lg">
                Have a project in mind, an interesting idea, or simply want to
                talk about technology and development? Drop me a message.
              </p>
              <div>
                <a
                  href="mailto:addy.khn.dev.7@gmail.com"
                  className="group mb-6 flex w-fit items-center gap-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-[#39ff88] group-hover:bg-[#39ff88] group-hover:text-black">
                    <Mail size={20} />
                  </div>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-gray-500">
                      Email
                    </p>

                    <p className="mt-1 text-sm transition-colors duration-300 group-hover:text-[#39ff88] md:text-base">
                      addy.khn.dev.7@gmail.com
                    </p>
                  </div>
                </a>
                <div className="flex w-fit items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-gray-500">
                      Location
                    </p>

                    <p className="mt-1 text-sm md:text-base">
                      Available Worldwide
                    </p>
                  </div>
                </div>
                <div className="mt-16">
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-gray-500">
                Find me online
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  {
                    social: "GitHub",
                    link: "https://github.com/Adnan-Khn",
                  },
                  {
                    social: "LinkedIn",
                    link: "https://www.linkedin.com/in/addy-khn-dev7",
                  },
                ].map(({ social, link }) => (
                  <a
                    key={social}
                    href={link}
                    target="blank"
                    className="group flex items-center gap-2 border rounded-2xl border-white/10 px-5 py-3 text-sm transition-all duration-300 hover:border-[#39ff88] hover:text-[#39ff88]"
                  >
                    {social}
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>
                ))}
              </div>
            </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
