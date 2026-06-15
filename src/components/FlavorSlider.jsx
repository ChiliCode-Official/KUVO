import { useGSAP } from "@gsap/react";
import { flavorlists } from "../constants";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

// Paleta KUVO por pieza de colección
const kuvoCardStyles = {
  black:  { bg: "#111111", text: "#F5F0E8", border: "#2C2C2C" },
  brown:  { bg: "#F5F0E8", text: "#111111", border: "#E8E4DD" },
  blue:   { bg: "#2C2C2C", text: "#F5F0E8", border: "#444444" },
  orange: { bg: "#B8960C", text: "#111111", border: "#A07C00" },
  white:  { bg: "#FAFAFA", text: "#111111", border: "#E8E4DD" },
  red:    { bg: "#1A1A1A", text: "#F5F0E8", border: "#333333" },
};

const FlavorSlider = () => {
  const sliderRef = useRef();
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(() => {
    const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth;

    // Scroll horizontal pinneado (solo desktop)
    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "2% top",
          end: `+=${scrollAmount + 1500}px`,
          scrub: true,
          pin: true,
        },
      });
      tl.to(".flavor-section", {
        x: `-${scrollAmount + 1500}px`,
        ease: "power1.inOut",
      });
    }

    // Parallax del título
    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });
    titleTl
      .to(".first-text-split", { xPercent: -30, ease: "power1.inOut" })
      .to(".flavor-text-scroll", { xPercent: -22, ease: "power1.inOut" }, "<")
      .to(".second-text-split", { xPercent: -10, ease: "power1.inOut" }, "<");
  });

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {flavorlists.map((item) => {
          const style = kuvoCardStyles[item.color] || kuvoCardStyles.black;
          return (
            <div
              key={item.name}
              className={`relative z-30 lg:w-[50vw] w-96 lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${item.rotation} kuvo-card-hover`}
              style={{
                backgroundColor: style.bg,
                border: `1px solid ${style.border}`,
              }}
            >
              {/* Imagen del producto (usa asset Spylt temporalmente) */}
              <img
                src={`${import.meta.env.BASE_URL}images/${item.color}-drink.webp`}
                alt={item.name}
                className="drinks"
              />

              {/* Elementos decorativos */}
              <img
                src={`${import.meta.env.BASE_URL}images/${item.color}-elements.webp`}
                alt=""
                className="elements opacity-60"
              />

              {/* Etiqueta de categoría */}
              <div
                className="absolute top-5 right-5 font-paragraph text-xs tracking-[0.2em] uppercase opacity-60"
                style={{ color: style.text }}
              >
                {item.category}
              </div>

              {/* Nombre del producto */}
              <h1 style={{ color: style.text }}>{item.name}</h1>

              {/* Precio */}
              <div
                className="absolute bottom-5 right-5 font-paragraph text-sm font-light tracking-wider"
                style={{ color: style.text, opacity: 0.7 }}
              >
                {item.price}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FlavorSlider;
