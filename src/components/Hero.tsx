import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import { Instagram, Linkedin } from "lucide-react";
import Navbar from "./Navbar";
import { HERO_TEXT } from "../../constants";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".animated-text",
        {
          strokeDasharray: 800,
          strokeDashoffset: 1300,
          fill: "rgba(251, 241, 218, 0)",
        },
        {
          strokeDashoffset: 0,
          duration: 3.2,
          ease: "expo.inOut",
        },
      )
        .to(
          ".animated-text",
          {
            fill: "rgba(251, 241, 218, 1)",
            ease: "power1.inOut",
            duration: 1,
          },
          "-=1.4",
        )
        .to(
          ".bg",
          {
            opacity: 0.1,
            duration: 0.8,
            ease: "power1.inOut",
          },
          "-=0.8",
        )
        .from(".subtext", {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: "power1.inOut",
        })
        .from(
          ".socials a",
          {
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power1.inOut",
          },
          "-=0.4",
        );
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className="text-primary relative flex min-h-dvh w-screen flex-col justify-between overflow-hidden bg-black p-8"
    >
      <img
        src={isMobile ? "/images/bg-mobile.avif" : "/images/bg.avif"}
        alt="Background"
        className="bg pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0"
        aria-hidden="true"
        fetchPriority="high"
      />

      <Navbar />

      <div className="z-10 flex flex-col gap-8 pb-8 lg:flex-row lg:gap-8">
        <div className="flex max-w-sm flex-col justify-end gap-4 max-lg:self-end max-lg:text-right lg:pl-4">
          <p className="subtext text-sm max-sm:pl-12 lg:text-[16px]">
            {HERO_TEXT}
          </p>

          <div className="socials flex gap-2 max-lg:self-end">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/gzdmimarlik_/"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a>
              <Linkedin size={24} />
            </a>
          </div>
        </div>

        <svg
          viewBox="0 0 1000 220"
          className="pointer-events-none h-auto w-full"
          preserveAspectRatio="xMaxYMax slice"
        >
          <text
            textAnchor="end"
            x="1000"
            y="215"
            className="animated-text font-cormorant-garamond text-[260px] leading-none opacity-100"
            stroke="var(--color-primary)"
            strokeWidth="1"
            dominant-baseline="alphabetic"
          >
            GZD
          </text>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
