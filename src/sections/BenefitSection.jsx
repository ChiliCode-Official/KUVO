import { useGSAP } from "@gsap/react";
import ClipPathTitle from "../components/ClipPathTitle";
import gsap from "gsap";
import VideoPinSection from "../components/VideoPinSection";

const BenefitSection = () => {
  useGSAP(() => {
    const revealTl = gsap.timeline({
      delay: 0.5,
      scrollTrigger: {
        trigger: ".benefit-section",
        start: "top 60%",
        end: "top top",
        scrub: 1.5,
      },
    });

    revealTl
      .to(".benefit-section .first-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .second-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .third-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .fourth-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      });
  });

  return (
    <section className="benefit-section">
      <div className="container mx-auto pt-20">
        <div className="col-center">
          {/* Intro text */}
          <p className="font-paragraph text-ivory/40 text-xs tracking-[0.3em] uppercase">
            Curaduría Exclusiva
          </p>
          <p className="font-paragraph text-ivory/60 text-center text-base mt-2 tracking-wider max-w-sm">
            Explora las columnas que fundamentan<br />la Experiencia KUVO
          </p>

          {/* Pillars: 4 ClipPath badges */}
          <div className="mt-20 col-center gap-2">
            <ClipPathTitle
              title={"Diseño de Autor"}
              color={"#F5F0E8"}
              bg={"#2C2C2C"}
              className={"first-title"}
              borderColor={"#111111"}
            />
            <ClipPathTitle
              title={"Materiales Nobles"}
              color={"#111111"}
              bg={"#F5F0E8"}
              className={"second-title"}
              borderColor={"#111111"}
            />
            <ClipPathTitle
              title={"Producción Limitada"}
              color={"#F5F0E8"}
              bg={"#B8960C"}
              className={"third-title"}
              borderColor={"#111111"}
            />
            <ClipPathTitle
              title={"Sustentabilidad"}
              color={"#111111"}
              bg={"#E8E4DD"}
              className={"fourth-title"}
              borderColor={"#111111"}
            />
          </div>

          <div className="md:mt-0 mt-10">
            <p className="font-paragraph text-ivory/30 text-xs tracking-[0.3em] uppercase">
              Y mucho más por descubrir ...
            </p>
          </div>
        </div>
      </div>

      {/* Video pinneado que se abre en círculo */}
      <div className="relative overlay-box">
        <VideoPinSection />
      </div>
    </section>
  );
};

export default BenefitSection;
