import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
import { splitChars } from "../utils/splitText";

const HeroSection = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(() => {
    // Usamos splitChars propio (no requiere GSAP Club)
    const { chars } = splitChars(".hero-title");

    const tl = gsap.timeline({ delay: 0.6 });

    tl.to(".hero-content", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    })
      .to(
        ".hero-text-scroll",
        {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "circ.out",
        },
        "-=0.5"
      )
      .from(
        chars,
        {
          yPercent: 200,
          stagger: 0.02,
          ease: "power3.out",
          duration: 0.8,
        },
        "-=0.6"
      );

    // Scroll parallax — hero se inclina al hacer scroll
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container",
        start: "1% top",
        end: "bottom top",
        scrub: true,
      },
    });
    heroTl.to(".hero-container", {
      rotate: 5,
      scale: 0.9,
      yPercent: 30,
      ease: "power1.inOut",
    });
  });

  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        {/* Background: video en desktop, imagen en tablet/mobile */}
        {isTablet ? (
          <>
            {isMobile && (
              <img
                src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
                className="absolute inset-0 size-full object-cover opacity-30"
                alt=""
              />
            )}
            <img
              src={`${import.meta.env.BASE_URL}images/hero-img.png`}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto opacity-60"
              alt="KUVO Hero"
            />
          </>
        ) : (
          <video
            src={`${import.meta.env.BASE_URL}videos/hero-bg.mp4`}
            autoPlay
            muted
            playsInline
            loop
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
        )}

        {/* Overlay de gradiente luxury */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80 z-0" />

        {/* Contenido del hero */}
        <div className="hero-content opacity-0">
          {/* Título principal */}
          <div className="overflow-hidden">
            <h1 className="hero-title">Lujo Reimaginado</h1>
          </div>

          {/* Badge con clip-path reveal */}
          <div
            style={{ clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)" }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Edición de Autor</h1>
            </div>
          </div>

          {/* Subtítulo */}
          <h2>
            Una visión de elegancia sin precedentes, donde el minimalismo
            se une a materiales de la más alta calidad.
          </h2>

          {/* CTA */}
          <div
            className="hero-button"
            onClick={() => {
              document.querySelector(".flavor-section")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <p>Explorar la Colección</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
