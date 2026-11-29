import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { featuredProjects, otherProjects } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const ProjectBadges = ({ items }) => (
  <div className="flex flex-wrap gap-2 mt-3">
    {items.map((item) => (
      <span
        key={item}
        className="px-3 py-1 text-xs md:text-sm rounded-full bg-black-200 border border-black-50 text-white-50"
      >
        {item}
      </span>
    ))}
  </div>
);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    const cards = [firstRef.current, secondRef.current, thirdRef.current];

    cards.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const [primaryProject, secondProject, thirdProject] = featuredProjects;

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={firstRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src={primaryProject.imgPath} alt={primaryProject.title} />
            </div>
            <div className="text-content">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-white-50">
                  {primaryProject.period}
                </span>
                {primaryProject.liveUrl && (
                  <a
                    href={primaryProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-50 underline underline-offset-4 hover:text-white transition-colors"
                  >
                    Live: {primaryProject.liveLabel} ↗
                  </a>
                )}
              </div>
              <h2>{primaryProject.title}</h2>
              <p className="text-white-50 md:text-xl">
                {primaryProject.description}
              </p>
              <ProjectBadges items={primaryProject.tech} />
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            {[
              { project: secondProject, ref: secondRef },
              { project: thirdProject, ref: thirdRef },
            ].map(({ project, ref }) => (
              <div className="project" ref={ref} key={project.id}>
                <div className={`image-wrapper ${project.bgClass || ""}`}>
                  <img src={project.imgPath} alt={project.title} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
                  <span className="text-xs md:text-sm text-white-50">
                    {project.period}
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs md:text-sm text-blue-50 underline underline-offset-4 hover:text-white transition-colors"
                    >
                      {project.liveLabel} ↗
                    </a>
                  )}
                </div>
                <h2>{project.title}</h2>
                <p className="text-white-50 text-sm md:text-base mt-2">
                  {project.description}
                </p>
                <ProjectBadges items={project.tech} />
              </div>
            ))}
          </div>
        </div>

        {/* Additional Key Projects */}
        <div className="mt-16">
          <h3 className="text-2xl md:text-3xl font-semibold mb-8">
            More Full-Stack &amp; AI Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((project) => (
              <div
                key={project.title}
                className="card-border rounded-xl p-6 md:p-8 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs md:text-sm text-white-50">
                      {project.period}
                    </span>
                    {project.linkUrl && (
                      <a
                        href={project.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs md:text-sm text-blue-50 underline underline-offset-4 hover:text-white transition-colors"
                      >
                        {project.linkLabel} ↗
                      </a>
                    )}
                  </div>
                  <h4 className="text-xl md:text-2xl font-semibold text-white">
                    {project.title}
                  </h4>
                  <ul className="list-disc ms-5 mt-3 space-y-2 text-white-50 text-sm md:text-base">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <ProjectBadges items={project.tech} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
