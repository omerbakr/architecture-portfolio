import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SplitText from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, SplitText);

const About = () => {
  const container = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!textRef.current) return;

      document.fonts.ready.then(() => {
        const aboutSplit = new SplitText(textRef.current, {
          type: "lines",
          lineThreshold: 0.5,
        });

        gsap.from(aboutSplit.lines, {
          yPercent: 100,
          opacity: 0,
          duration: 1.4,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 60%",
            end: "bottom 20%",
          },
        });

        return () => {
          aboutSplit.revert();
        };
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="container mx-auto flex min-h-screen flex-col justify-center px-10 py-24"
    >
      <div
        ref={textRef}
        className="about-text font-cormorant-garamond text-dark-brown max-w-6xl text-left text-3xl leading-[1.3] font-medium tracking-tight md:text-5xl xl:text-6xl"
      >
        Architecture is the art of{" "}
        <span
          className="relative mx-2 inline-block bg-cover bg-clip-text bg-center pb-1 text-transparent italic transition-all duration-700"
          style={{
            backgroundImage: "url('/images/bg.avif')",
            WebkitBackgroundClip: "text",
            backgroundSize: "200% auto",
          }}
        >
          structuring light
        </span>{" "}
        and space.{" "}
        <span className="mx-2 inline-block -rotate-2 transform align-middle transition-all duration-1000 ease-out hover:rotate-0 md:mx-4">
          <img
            src="/images/bg.avif"
            className="border-gold/20 hover:shadow-gold/30 h-[0.9em] w-[2.5em] rounded-full border object-cover shadow-md md:w-[4.5em]"
            alt="Architectural detail"
          />
        </span>{" "}
        I believe that every detail{" "}
        <span className="mx-2 text-3xl font-light italic opacity-60 md:text-5xl">
          — from first sketch to construction detail —
        </span>{" "}
        contributes to a larger{" "}
        <span className="border-gold/40 border-b-2 pb-1 font-bold">
          human story
        </span>{" "}
        inscribed within the walls.
      </div>
    </section>
  );
};

export default About;
