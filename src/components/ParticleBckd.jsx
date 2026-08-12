import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ParticleBckd = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const particles = gsap.utils.toArray(".particle");
      //console.log(Math.random()* 10)
      particles.forEach((particle, index) => {
        const depth = 0.5 + Math.random() * 1.5;
        const movement = (100 + Math.random() * 250) * depth;

        gsap.to(particle, {
          y: movement,
          x: Math.random() * 80 - 40,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1 + depth,
          },
        });

        gsap.to(particle, {
          x: "+=20",
          duration: 3 + Math.random() * 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.02,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {Array.from({ length: 100}).map((_, index) => {
        const size = Math.random() > 0.85 ? 10 : 5;

        return (
          <span
            key={index}
            className="particle absolute rounded-full bg-[#39FF88] shadow-[0_0_8px_#39FF88]"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.08 + Math.random() * 0.5,
            }}
          />
        );
      })}
    </div>
  );
};

export default ParticleBckd;
