import { useRef } from "react";
import { cards } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TestimonialSection = () => {
  const vdRef = useRef([]);

  useGSAP(() => {
    gsap.set(".testimonials-section", {
      marginTop: "-140vh",
    });

    // Títulos que se mueven en parallax horizontal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "top bottom",
        end: "200% top",
        scrub: true,
      },
    });

    tl.to(".testimonials-section .first-title", { xPercent: 70 })
      .to(".testimonials-section .sec-title",   { xPercent: 25 }, "<")
      .to(".testimonials-section .third-title",  { xPercent: -50 }, "<");

    // Cards que entran desde abajo al hacer pin
    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "10% top",
        end: "200% top",
        scrub: 1.5,
        pin: true,
      },
    });

    pinTl.from(".vd-card", {
      yPercent: 150,
      stagger: 0.2,
      ease: "power1.inOut",
    });
  });

  const handlePlay = (index) => {
    const video = vdRef.current[index];
    if (video) video.play();
  };

  const handlePause = (index) => {
    const video = vdRef.current[index];
    if (video) video.pause();
  };

  return (
    <section className="testimonials-section">
      {/* Títulos de fondo con parallax */}
      <div className="absolute size-full flex flex-col items-center pt-[5vw] pointer-events-none">
        <h1 className="text-black/5 first-title">Colección</h1>
        <h1 className="text-gold/20 sec-title">Limitada</h1>
        <h1 className="text-black/5 third-title">De Autor</h1>
      </div>

      {/* Cards de video showcase */}
      <div className="pin-box">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card ${card.translation ?? ""} ${card.rotation}`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => (vdRef.current[index] = el)}
              src={card.src}
              playsInline
              muted
              loop
              className="size-full object-cover"
            />
            {/* Label del nombre */}
            <div className="absolute bottom-0 left-0 w-full px-3 py-2 bg-gradient-to-t from-black/60 to-transparent">
              <p className="font-paragraph text-ivory text-xs tracking-[0.2em] uppercase font-light">
                {card.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
