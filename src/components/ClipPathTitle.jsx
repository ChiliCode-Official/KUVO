const ClipPathTitle = ({ title, color, bg, className, borderColor }) => {
  return (
    <div className="general-title">
      <div
        style={{
          clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
          borderColor: borderColor,
        }}
        className={`${className} border-[.5vw] text-nowrap opacity-0`}
      >
        <div
          className="pb-5 md:px-14 px-5 md:pt-0 pt-3"
          style={{ backgroundColor: bg }}
        >
          <h2
            style={{
              color: color,
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              letterSpacing: "0.12em",
            }}
          >
            {title}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ClipPathTitle;
