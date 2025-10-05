import { Parallax } from "react-parallax";

const Cover = ({ img, title, description }) => {
  return (
    <Parallax
      blur={{ min: -50, max: 50 }}
      bgImage={img}
      bgImageAlt="The Menu"
      strength={-200}
    >
      <div className="hero md:min-h[400px] lg:min-h-[700px]">
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold uppercase">{title}</h1>
            <p className="mb-5 uppercase">{description}</p>
          </div>
        </div>
      </div>
      <div style={{ height: "50px", maxWidth: "75px", opacity: ".5" }} />
    </Parallax>
  );
};

export default Cover;
