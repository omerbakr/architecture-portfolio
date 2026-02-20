import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import { Instagram, Linkedin } from "lucide-react";
import { useLenis } from "lenis/react";
import Navbar from "./Navbar";
import { HERO_TEXT } from "../../constants";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 1024 });
  const container = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);

  useEffect(() => {
    lenisRef.current = lenis;
    lenis?.stop();
  }, [lenis]);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        onComplete: () => {
          lenisRef.current?.start();
        },
      });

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
        .from(
          [".line-left", ".line-right"],
          {
            scaleX: 0,
            opacity: 0,
            duration: 1.45,
            ease: "power3.out",
            stagger: 0,
          },
          "-=1.25",
        )
        .from(
          ".subtitle",
          {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          "<",
        )
        .to(
          ".bg",
          {
            opacity: 0.2,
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
      className="text-primary relative flex min-h-svh w-screen flex-col-reverse justify-between overflow-hidden bg-black p-8"
    >
      <div
        style={{
          backgroundImage: `url(${isMobile ? "/images/bg-mobile.avif" : "/images/bg.avif"})`,
        }}
        className="bg pointer-events-none absolute inset-0 h-full w-full bg-cover bg-center opacity-0 sm:bg-fixed"
        aria-hidden="true"
      />

      <Navbar />

      <div className="z-10 flex flex-col justify-between pb-8 lg:flex-row lg:gap-8">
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

        <div className="flex w-full max-w-md flex-col items-center justify-end gap-2 pt-2 max-lg:self-end max-sm:max-w-[180px] xl:max-w-lg 2xl:max-w-xl">
          <svg
            viewBox="0 0 575 220"
            className="pointer-events-none h-auto max-sm:w-64"
            preserveAspectRatio="xMaxYMax meet"
          >
            <text
              textAnchor="middle"
              x="300"
              y="215"
              className="animated-text font-cormorant-garamond text-[260px] leading-none opacity-100 max-sm:text-[192px]"
              stroke="var(--color-primary)"
              strokeWidth="1"
              dominantBaseline="alphabetic"
            >
              GZD
            </text>
          </svg>

          <div className="subtitle relative flex w-[90%] items-center gap-4 max-sm:hidden">
            <div className="line-left bg-primary h-px flex-1 origin-right"></div>

            <p className="font-cormorant-garamond shrink-0 text-center text-lg tracking-wider lg:text-2xl">
              Mimarlık
            </p>

            <div className="line-right bg-primary h-px flex-1 origin-left"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
