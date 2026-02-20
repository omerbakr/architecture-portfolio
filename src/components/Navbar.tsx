import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "../../constants";

const Navbar = () => {
  const container = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const hamMenuIcon = useRef<HTMLButtonElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useGSAP(() => {
    gsap.from(hamMenuIcon.current, { opacity: 0, delay: 3 });
  });

  useGSAP(
    () => {
      const tl = gsap.timeline();

      if (isMenuOpen) {
        tl.to(backdrop.current, {
          opacity: 1,
          pointerEvents: "auto",
          duration: 1.2,
          ease: "power3.inOut",
        });
        tl.to(
          container.current,
          {
            x: 0,
            duration: 1.2,
            ease: "power3.inOut",
          },
          0,
        )
          .fromTo(
            ".nav-item-text",
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.2,
              ease: "power3.out",
            },
            "-=0.4",
          )
          .fromTo(
            ".nav-item-line",
            { x: "-100%", opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              stagger: 0.2,
            },
            "-=0.9",
          )
          .fromTo(
            ".nav-item-icon",
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: "power1.out",
            },
            "-=1.2",
          );
      } else {
        tl.to(backdrop.current, {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.8,
          ease: "power2.inOut",
        });
        tl.to(
          container.current,
          {
            x: "-100%",
            duration: 0.8,
            ease: "power2.inOut",
          },
          0,
        );
      }
    },
    { dependencies: [isMenuOpen], scope: container },
  );

  return (
    <>
      <div
        ref={backdrop}
        onClick={() => setIsMenuOpen(false)}
        className="pointer-events-none fixed inset-0 z-40 bg-black/30 opacity-0"
        aria-hidden="true"
      />

      <div className="fixed top-8 right-8 z-30 mix-blend-difference">
        <button
          ref={hamMenuIcon}
          type="button"
          aria-label="Menüyü aç"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
          className="group flex h-12 w-12 flex-col items-end justify-center gap-1.5"
        >
          <div className="bg-primary h-[2px] w-6 transition-all duration-300 group-hover:w-8" />
          <div className="bg-primary h-[2px] w-8" />
        </button>
      </div>

      <aside
        ref={container}
        className="bg-primary fixed top-[env(safe-area-inset-top,0px)] left-0 z-50 h-[calc(100dvh-env(safe-area-inset-top,0px))] w-full -translate-x-full will-change-transform lg:max-w-1/2"
        inert={!isMenuOpen ? true : undefined}
      >
        <img
          src="/images/marble.avif"
          alt=""
          width="730"
          height="1095"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-15 max-sm:opacity-20"
          loading="lazy"
          decoding="async"
        />
        <nav className="text-dark-brown/90 relative z-10 flex h-full flex-col items-center">
          <ul className="flex h-full w-full flex-col">
            {NAV_LINKS.map(({ href, name }, index) => (
              <li key={href} className="flex flex-1 flex-col items-center">
                <a
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-cormorant-garamond flex w-full flex-1 items-center justify-between px-10 text-4xl max-sm:px-6 xl:text-5xl"
                >
                  <div className="flex items-start gap-4 overflow-hidden">
                    <span className="text-sm leading-[1.8]">({index + 1})</span>
                    <p className="nav-item-text">{name}</p>
                  </div>

                  <div className="overflow-hidden">
                    <ArrowUpRight
                      size={32}
                      strokeWidth={1.5}
                      className="nav-item-icon"
                    />
                  </div>
                </a>

                {index !== NAV_LINKS.length - 1 && (
                  <div className="bg-dark-brown/20 nav-item-line h-px w-[90%]" />
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
