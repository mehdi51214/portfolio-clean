import { motion } from "framer-motion";

const highlights = [
  {
    icon: "💻",
    title: "Full Stack Development",
    desc: "End-to-end solutions from UI to backend systems",
  },
  {
    icon: "✨",
    title: "Clean & Scalable Code",
    desc: "Maintainable architecture and best practices",
  },
  {
    icon: "⚡",
    title: "Modern Tech Stack",
    desc: "React, Node, databases, and cloud deployments",
  },
  {
    icon: "🚀",
    title: "Delivery on Time",
    desc: "Fast and reliable project delivery",
  },
];

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "15+", label: "Technologies Mastered" },
  { value: "3+", label: "Years Experience" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <section
      id="about"
      className="relative py-28 text-white bg-gradient-to-br from-green-950 via-green-900 to-black overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-400/10 blur-3xl rounded-full"></div>

      <div className="section-container grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-bold mb-10"
          >
            About Me
          </motion.h2>

          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5
                hover:bg-white/10 hover:border-yellow-400/30 hover:scale-[1.03]
                transition-all duration-300"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition">
                  {item.icon}
                </div>

                <h3 className="font-semibold text-lg text-white group-hover:text-yellow-300 transition">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-300 mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl font-bold leading-tight">
            Who is{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
              Mehdi Hassan?
            </span>
          </h3>

          <p className="mt-5 text-gray-300 leading-relaxed text-lg">
            I am a passionate Full Stack Developer with expertise in modern web
            technologies. I create digital experiences with clean architecture,
            scalable solutions, and modern UI/UX design.
          </p>

          {/* STATS */}
          <div className="mt-10 flex gap-6 flex-wrap">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-5 py-4
                hover:scale-105 hover:border-yellow-400/30 transition"
              >
                <h4 className="text-3xl font-bold text-yellow-300">
                  {stat.value}
                </h4>
                <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-10 relative overflow-hidden bg-gradient-to-r from-yellow-400 to-yellow-500
            text-black px-7 py-3 rounded-full font-semibold
            hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300"
          >
            Get in Touch →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;