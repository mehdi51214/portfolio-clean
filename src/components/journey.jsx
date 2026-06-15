import AnimateSection from "./AnimateSection";

const education = [
  {
    period: "2021 - 2025",
    title: "Arid Agriculture University Rawalpindi",
    detail: "Bachelor in Software Engineering",
  },
  {
    period: "2018 - 2020",
    title: "AIMS College Islamabad",
    detail: "ICS",
  },
  {
    period: "2016 - 2018",
    title: "High School",
    detail: "AIMS College Islamabad",
  },
];

const experience = [
  {
    period: "2025 - Present",
    title: "Remote Work",
    detail: "MERN Stack Developer",
  },
  {
    period: "2024 - 2025",
    title: "Freelance",
    detail: "MERN Stack Developer",
  },
  {
    period: "2023 - 2024",
    title: "Morosoft Labs",
    detail: "MERN Stack Developer Intern (6 months)",
  },
];

const Journey = () => {
  return (
    <section id="journey" className="bg-white py-24">
      <div className="section-container">
        <AnimateSection className="mb-14 text-center">
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Education & Work
          </h2>
          <p className="mt-3 text-gray-500">My Academic and Professional Journey</p>
        </AnimateSection>

        <div className="grid gap-10 lg:grid-cols-2">
          <AnimateSection>
            <h3 className="mb-6 text-2xl font-bold text-emerald-700">🎓 Education</h3>
            <div className="space-y-4">
              {education.map((item) => (
                <article
                  key={item.title + item.period}
                  className="card-hover rounded-2xl border-l-4 border-emerald-500 bg-gray-50 p-5"
                >
                  <span className="text-sm font-semibold text-emerald-600">
                    {item.period}
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-gray-900">{item.title}</h4>
                  <p className="mt-1 text-gray-600">{item.detail}</p>
                </article>
              ))}
            </div>
          </AnimateSection>

          <AnimateSection delay={0.15}>
            <h3 className="mb-6 text-2xl font-bold text-emerald-700">💼 Work Experience</h3>
            <div className="space-y-4">
              {experience.map((item) => (
                <article
                  key={item.title + item.period}
                  className="card-hover rounded-2xl border-l-4 border-emerald-500 bg-gray-50 p-5"
                >
                  <span className="text-sm font-semibold text-emerald-600">
                    {item.period}
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-gray-900">{item.title}</h4>
                  <p className="mt-1 text-gray-600">{item.detail}</p>
                </article>
              ))}
            </div>
          </AnimateSection>
        </div>
      </div>
    </section>
  );
};

export default Journey;
