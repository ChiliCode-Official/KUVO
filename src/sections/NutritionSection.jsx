import { useMediaQuery } from "react-responsive";
import { nutrientLists } from "../constants";
import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { splitChars, splitWords } from "../utils/splitText";

const NutritionSection = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const [lists, setLists] = useState(nutrientLists);

  useEffect(() => {
    setLists(isMobile ? nutrientLists.slice(0, 3) : nutrientLists);
  }, [isMobile]);

  useGSAP(() => {
    const { chars: titleChars } = splitChars(".nutrition-title");
    const { words: paraWords } = splitWords(".nutrition-section .nutrition-para");

    const contentTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".nutrition-section",
        start: "top center",
      },
    });

    contentTl
      .from(titleChars, {
        yPercent: 100,
        stagger: 0.018,
        ease: "power3.out",
        duration: 0.8,
      })
      .from(paraWords, {
        yPercent: 200,
        rotate: 2,
        ease: "power1.inOut",
        duration: 0.8,
        stagger: 0.01,
      }, "-=0.3");

    gsap.timeline({
      scrollTrigger: {
        trigger: ".nutrition-section",
        start: "top 80%",
      },
    }).to(".nutrition-text-scroll", {
      duration: 1.2,
      opacity: 1,
      clipPath: "polygon(100% 0, 0 0, 0 100%, 100% 100%)",
      ease: "power1.inOut",
    });
  });

  return (
    <section className="nutrition-section">
      {/* Separador superior */}
      <img
        src={`${import.meta.env.BASE_URL}images/slider-dip.png`}
        alt=""
        className="w-full object-cover opacity-30"
      />

      {/* Imagen de artesanía */}
      <img
        src={`${import.meta.env.BASE_URL}images/big-img.png`}
        alt="KUVO Artesanía"
        className="big-img"
      />

      <div className="flex md:flex-row flex-col justify-between md:px-10 px-5 mt-14 md:mt-0 relative z-10">
        {/* Título principal */}
        <div className="relative inline-block md:translate-y-20">
          <div className="general-title relative flex flex-col justify-center items-center gap-24">
            <div className="overflow-hidden place-self-start">
              <h1 className="nutrition-title">Calidad Eterna</h1>
            </div>
            <div
              style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              className="nutrition-text-scroll place-self-start"
            >
              <div className="bg-charcoal pb-5 md:pt-0 pt-3 md:px-8 px-4">
                <h2
                  className="text-ivory"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300 }}
                >
                  Origen Noble
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Párrafo descriptivo */}
        <div className="flex md:justify-center items-center translate-y-5">
          <div className="md:max-w-xs max-w-md overflow-hidden">
            <p className="nutrition-para text-base md:text-right text-balance font-paragraph font-light text-charcoal/80 leading-relaxed tracking-wide">
              Cada creación de KUVO se elabora exclusivamente con insumos puros
              de origen natural: extractos perfumistas botánicos, seda orgánica
              y cueros curtidos artesanalmente.
            </p>
          </div>
        </div>

        {/* Métricas de calidad */}
        <div className="nutrition-box">
          <div className="list-wrapper">
            {lists.map((metric, index) => (
              <div key={index} className="relative flex-1 col-center">
                <div>
                  <p className="md:text-xs text-[10px] font-paragraph text-charcoal/50 uppercase tracking-[0.2em]">
                    {metric.label}
                  </p>
                  <p className="font-paragraph text-[10px] mt-1 text-charcoal/40 tracking-widest uppercase">
                    {metric.sub || "Certificado"}
                  </p>
                  <p
                    className="text-2xl md:text-4xl tracking-wider font-light mt-2"
                    style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                  >
                    {metric.amount}
                  </p>
                </div>
                {index !== lists.length - 1 && (
                  <div className="spacer-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionSection;
