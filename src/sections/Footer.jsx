import { personalInfo, socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-white transition-colors"
          >
            {personalInfo.email}
          </a>
        </div>
        <div className="socials">
          {socialImgs.map((socialImg) => (
            <a
              key={socialImg.name}
              href={socialImg.url}
              target={socialImg.url.startsWith("http") ? "_blank" : undefined}
              rel={socialImg.url.startsWith("http") ? "noreferrer" : undefined}
              aria-label={socialImg.label || socialImg.name}
              className="icon"
            >
              <img
                src={socialImg.imgPath}
                alt={socialImg.label || socialImg.name}
                className="size-5 object-contain"
              />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            &copy; {new Date().getFullYear()} {personalInfo.name} ·{" "}
            {personalInfo.location}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
