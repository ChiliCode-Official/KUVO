const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 md:p-8 p-4 flex items-center justify-between w-full">
      {/* Logo KUVO */}
      <a href="#" aria-label="KUVO — Inicio">
        <img
          src="https://i.imgur.com/Tfqqtla.png"
          alt="KUVO Logo"
          className="md:h-8 h-6 object-contain"
        />
      </a>

      {/* Nav links — ocultos en mobile, visible en desktop */}
      <ul className="hidden md:flex gap-10 font-paragraph text-xs tracking-[0.25em] uppercase text-ivory/60 hover:text-ivory transition-colors">
        <li className="hover:text-ivory cursor-pointer transition-colors duration-300">Colección</li>
        <li className="hover:text-ivory cursor-pointer transition-colors duration-300">Atelier</li>
        <li className="hover:text-ivory cursor-pointer transition-colors duration-300">Contacto</li>
      </ul>
    </nav>
  );
};

export default NavBar;
