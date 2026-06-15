import AnimateSection from "./AnimateSection";
import cocoa from "../assets/cocoa.png";
import animals from "../assets/animals.png";
import hostel from "../assets/hostel.png";
import ecom from "../assets/ecom.png";
import inventory from "../assets/inventory.png";


const projects = [
  {
    image: cocoa,
    title: "Cocoa Pod Ripeness Detection",
    description:
      "Final Year AI project using CNN model to detect cocoa pod ripeness using image classification.",
    tags: ["AI", "CNN", "Python"],
  },
  {
    image: ecom,  
      title: "Online Shopping Store",
    description:
      "Full stack e-commerce platform with real order system, cart and payments.",
    tags: ["MERN", "React", "Node.js"],
  },
  {
    image: hostel,
    title: "Hostel Management System",
    description:
      "Student registration, room allocation and admin dashboard system.",
    tags: ["Web App", "Database", "PHP"],
  },
  {
    image: inventory,
        title: "Inventory System (C++)",
    description:
      "Desktop-based system for product stock management using C++ OOP.",
    tags: ["C++", "OOP", "Desktop"],
  },
  {
    image: animals,
    title: "Animal Cattle System",
    description:
      "OOP-based livestock management system for farm tracking.",
    tags: ["OOP", "C++", "System"],
  },
];

const Project = () => {
  return (
    <section
      id="projects"
      className="relative py-28 bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white overflow-hidden"
    >
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-400/10 blur-3xl rounded-full"></div>

      <div className="section-container relative z-10">
        {/* HEADER */}
        <AnimateSection className="mb-14 text-center">
          <h2 className="text-4xl font-bold sm:text-5xl">
            My Latest Projects
          </h2>
          <p className="mt-3 text-gray-400">
            Some of my recent work
          </p>

          <button
            type="button"
            className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600
            text-white font-semibold hover:scale-105 transition shadow-lg shadow-emerald-500/20"
          >
            View All Projects
          </button>
        </AnimateSection>

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <AnimateSection key={project.title} delay={index * 0.1}>
              <article
                className="group rounded-2xl overflow-hidden border border-white/10
                bg-white/5 backdrop-blur-md hover:bg-white/10
                transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-xl font-bold group-hover:text-emerald-400 transition">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* TAGS */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </AnimateSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;