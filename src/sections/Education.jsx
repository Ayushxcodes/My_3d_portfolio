import TitleHeader from "../components/TitleHeader";
import { educationList, personalInfo } from "../constants";

const Education = () => {
  return (
    <section id="education" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Education & Background"
          sub="🎓 Academic Foundation & Profile"
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {educationList.map((edu) => (
            <div
              key={edu.institution}
              className="card-border rounded-xl p-8 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-sm text-white-50">{edu.period}</span>
                  <span className="px-3 py-1 text-xs md:text-sm rounded-full bg-black-200 border border-black-50 text-white">
                    {edu.score}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  {edu.institution}
                </h3>
                <p className="text-lg text-blue-50 mt-1">{edu.degree}</p>
                <p className="text-sm text-white-50 mt-1">{edu.location}</p>
                <ul className="list-disc ms-5 mt-4 space-y-2 text-white-50">
                  {edu.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 card-border rounded-xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <h3 className="text-xl font-semibold text-white mb-2">
              Professional Summary
            </h3>
            <p className="text-white-50 leading-relaxed">
              {personalInfo.summary}
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <div>
              <p className="text-xs uppercase tracking-wider text-white-50">
                Languages
              </p>
              <p className="text-white font-medium">
                {personalInfo.languages.join(", ")}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-white-50">
                Interests
              </p>
              <p className="text-white font-medium">
                {personalInfo.interests.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
