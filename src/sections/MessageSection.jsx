import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { splitWords } from "../utils/splitText";

const MessageSection = () => {
  useGSAP(() => {
    // Split de palabras con helper gratuito
    const { words: firstWords } = splitWords(".first-message");
    const { words: secondWords } = splitWords(".second-message");

    // Animación de palabras — se iluminan al hacer scroll
    gsap.to(firstWords, {
      color: "#F5F0E8",
      ease: "power1.in",
      stagger: 0.8,
      scrollTrigger: {
        trigger: ".message-content",
        start: "top center",
        end: "30% center",
        scrub: true,
      },
    });

    gsap.to(secondWords, {
      color: "#F5F0E8",
      ease: "power1.in",
      stagger: 0.8,
      scrollTrigger: {
        trigger: ".second-message",
        start: "top center",
        end: "bottom center",
        scrub: true,
      },
    });

    // Reveal del badge central
    const revealTl = gsap.timeline({
      delay: 0.5,
      scrollTrigger: {
        trigger: ".msg-text-scroll",
        start: "top 60%",
      },
    });
    revealTl.to(".msg-text-scroll", {
      duration: 1.2,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "circ.inOut",
    });

    // Animación del párrafo
    const { words: paraWords } = splitWords(".message-content p");
    const paragraphTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".message-content p",
        start: "top center",
      },
    });
    paragraphTl.from(paraWords, {
      yPercent: 200,
      rotate: 2,
      ease: "power1.inOut",
      duration: 0.8,
      stagger: 0.015,
    });
  });

  return (
    <section className="message-content">
      <div className="container mx-auto flex-center py-28 relative">
        <div className="w-full h-full">
          <div className="msg-wrapper">
            {/* Primera frase — palabras que se iluminan */}
            <h1 className="first-message" style={{ color: "#F5F0E805" }}>
              Curamos cada material para dar
            </h1>

            {/* Badge reveal central */}
            <div
              style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              className="msg-text-scroll"
            >
              <div className="bg-ivory md:pb-5 pb-3 px-8">
                <h2 style={{ color: "#111111", fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300 }}>
                  Identidad Única
                </h2>
              </div>
            </div>

            {/* Segunda frase */}
            <h1 className="second-message" style={{ color: "#F5F0E805" }}>
              a tu estilo de vida una distinción atemporal
            </h1>
          </div>

          {/* Párrafo de filosofía */}
          <div className="flex-center md:mt-20 mt-10">
            <div className="max-w-md px-10 flex-center overflow-hidden">
              <p
                className="font-paragraph text-ivory/60 text-sm tracking-wider leading-relaxed text-center font-light"
              >
                Nuestra filosofía se basa en el minimalismo absoluto: la eliminación
                de detalles superfluos para dar paso a la pureza del diseño y a la
                nobleza de la artesanía de autor. Cada pieza es una obra curada.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
