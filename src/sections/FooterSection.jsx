import { useMediaQuery } from "react-responsive";

const FooterSection = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  return (
    <section className="footer-section">
      {/* Separador superior */}
      <img
        src={`${import.meta.env.BASE_URL}images/footer-dip.png`}
        alt=""
        className="w-full object-cover -translate-y-1 opacity-20"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        {/* Hashtag de marca */}
        <div className="overflow-hidden z-10">
          <h1
            className="general-title text-center text-ivory py-5 opacity-80"
            style={{ letterSpacing: "0.15em", fontWeight: 300 }}
          >
            #KUVOLUXURY
          </h1>
        </div>

        {/* Video o imagen splash */}
        {isMobile ? (
          <img
            src={`${import.meta.env.BASE_URL}images/footer-drink.png`}
            className="absolute top-0 object-contain opacity-20"
            alt="KUVO"
          />
        ) : (
          <video
            src={`${import.meta.env.BASE_URL}videos/splash.mp4`}
            autoPlay
            playsInline
            muted
            loop
            className="absolute top-0 w-full object-contain mix-blend-lighten opacity-30"
          />
        )}

        {/* Botones de redes sociales */}
        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
          {/* YouTube */}
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label="YouTube KUVO"
          >
            <svg viewBox="0 0 24 24" className="md:w-5 w-4 h-auto fill-ivory">
              <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label="Instagram KUVO"
          >
            <svg viewBox="0 0 24 24" className="md:w-5 w-4 h-auto fill-ivory">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          {/* TikTok */}
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label="TikTok KUVO"
          >
            <svg viewBox="0 0 24 24" className="md:w-5 w-4 h-auto fill-ivory">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.86a8.27 8.27 0 004.84 1.56V6.97a4.84 4.84 0 01-1.07-.28z" />
            </svg>
          </a>
        </div>

        {/* Links y newsletter */}
        <div className="mt-16 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-ivory font-paragraph md:text-sm text-xs font-light">
          {/* Menú de navegación */}
          <div className="flex items-start md:gap-16 gap-8">
            <div className="flex flex-col gap-2">
              <p className="text-ivory/30 text-[10px] tracking-[0.3em] uppercase mb-1">Colección</p>
              <p className="opacity-60 hover:opacity-100 transition-all cursor-pointer tracking-wider">Fragancias</p>
              <p className="opacity-60 hover:opacity-100 transition-all cursor-pointer tracking-wider">Joyería</p>
              <p className="opacity-60 hover:opacity-100 transition-all cursor-pointer tracking-wider">Cuero</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-ivory/30 text-[10px] tracking-[0.3em] uppercase mb-1">Atelier</p>
              <p className="opacity-60 hover:opacity-100 transition-all cursor-pointer tracking-wider">Filosofía</p>
              <p className="opacity-60 hover:opacity-100 transition-all cursor-pointer tracking-wider">Artesanía</p>
              <p className="opacity-60 hover:opacity-100 transition-all cursor-pointer tracking-wider">Contacto</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:max-w-lg w-full">
            <p className="text-ivory/60 leading-relaxed tracking-wider text-sm">
              Suscríbase a nuestro boletín editorial para recibir invitaciones
              exclusivas a lanzamientos, ventas privadas y exhibiciones conceptuales.
            </p>
            <div className="flex justify-between items-center border-b border-[#F5F0E820] py-4 md:mt-8 mt-4">
              <input
                type="email"
                placeholder="Su correo electrónico"
                className="w-full text-sm font-paragraph font-light placeholder:text-ivory/25 tracking-wider"
                aria-label="Correo electrónico newsletter"
              />
              <span className="text-ivory/40 hover:text-ivory transition-colors cursor-pointer text-lg ml-4">
                →
              </span>
            </div>
          </div>
        </div>

        {/* Línea dorada decorativa */}
        <div className="kuvo-gold-line mt-12 md:mx-10 mx-5" />

        {/* Copyright */}
        <div className="copyright-box">
          <p>Copyright © 2026 KUVO Luxury — Todos los derechos reservados</p>
          <div className="flex items-center gap-7">
            <p className="cursor-pointer hover:opacity-60 transition-opacity">Política de Privacidad</p>
            <p className="cursor-pointer hover:opacity-60 transition-opacity">Términos del Servicio</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
