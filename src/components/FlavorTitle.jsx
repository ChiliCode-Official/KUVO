import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { splitChars } from "../utils/splitText";

const FlavorTitle = () => {
  useGSAP(() => {
    // Animar cada letra del primer y segundo texto
    const { chars: firstChars } = splitChars(".first-text-split h1");
    const { chars: secondChars } = splitChars(".second-text-split h1");

    gsap.from(firstChars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "power2.inOut",
      duration: 0.7,
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 30%",
      },
    });

    gsap.to(".flavor-text-scroll", {
      duration: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 10%",
      },
    });

    gsap.from(secondChars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "power2.inOut",
      duration: 0.7,
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 1%",
      },
    });
  });

  return (
    <div className="general-title col-center h-full 2xl:gap-32 xl:gap-24 gap-16">
      {/* "Diseñamos 4" */}
      <div className="overflow-hidden 2xl:py-0 py-3 first-text-split">
        <h1>Diseñamos 4</h1>
      </div>

      {/* Badge reveal */}
      <div
        style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
        className="flavor-text-scroll"
      >
        <div className="bg-charcoal pb-5 2xl:pt-0 pt-3 2xl:px-8 px-4">
          <h2
            className="text-ivory"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300 }}
          >
            piezas
          </h2>
        </div>
      </div>

      {/* "de colección" */}
      <div className="overflow-hidden 2xl:py-0 py-3 second-text-split">
        <h1>de colección</h1>
      </div>
    </div>
  );
};

export default FlavorTitle;
