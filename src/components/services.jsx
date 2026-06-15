import { Link } from "react-router-dom";
import AnimateSection from "./AnimateSection";
import { services } from "../data/services";

const Services = () => {
  return (
    <section id="services" className="relative py-28 bg-gradient-to-br from-white via-gray-50 to-white">
      <div className="section-container">

        {/* HEADER */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Services I Provide
          </h2>
          <p className="text-gray-500 mt-2">
            High quality development solutions for modern applications
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service, index) => (
            <AnimateSection key={service.id} delay={index * 0.1}>

              <article
                className="group relative p-8 rounded-2xl border border-gray-200 bg-white
                hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >

                {/* ICON */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* TAG */}
                <p className="text-emerald-600 text-sm font-semibold uppercase tracking-wide">
                  {service.tag}
                </p>

                {/* TITLE */}
                <h3 className="text-xl font-bold mt-2 text-gray-900 group-hover:text-emerald-600 transition">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-gray-600 mt-3 leading-relaxed">
                  {service.description}
                </p>

                {/* LINK BUTTON */}
                <Link
                  to={`/service/${service.id}`}
                  className="mt-6 inline-flex items-center gap-2 text-emerald-600 font-semibold
                  hover:gap-3 transition-all duration-300"
                >
                  Learn more
                  <span className="group-hover:translate-x-1 transition">→</span>
                </Link>

                {/* HOVER GLOW EFFECT */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-emerald-50 -z-10"></div>

              </article>

            </AnimateSection>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;