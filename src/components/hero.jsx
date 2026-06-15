import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";
import ShootingStars from "./ShootingStars";

// Typing roles
const roles = [
  "Full Stack Developer",
  "MERN Developer",
  "React Developer",
  "Freelancer",
];

const Hero = () => {
  const [imageError, setImageError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");

  // ROLE SWITCHER + TYPING EFFECT
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let i = 0;

    const typing = setInterval(() => {
      setTypedRole(currentRole.slice(0, i));
      i++;

      if (i > currentRole.length) {
        clearInterval(typing);

        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1500);
      }
    }, 100);

    return () => clearInterval(typing);
  }, [roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-white via-emerald-50/40 to-white pt-24"
    >
      <ShootingStars />

      <div className="section-container relative z-10 grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">

        {/* LEFT SIDE */}
        <div>

          {/* INTRO */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-lg text-gray-500"
          >
            Hello There 👋
          </motion.p>

          {/* NAME */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold sm:text-5xl lg:text-6xl text-gray-900"
          >
            I&apos;m <span className="gradient-text">Mehdi</span>
          </motion.h1>

          {/* TYPING ROLE */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-2xl font-semibold text-emerald-600"
          >
            {typedRole}
            <span className="animate-pulse">|</span>
          </motion.h2>

          {/* LOCATION */}
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-2 text-xl text-gray-600"
          >
            Based in Pakistan 🇵🇰
          </motion.h3>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-gray-600 leading-relaxed"
          >
            I’m a passionate MERN Stack Developer with hands-on experience in
            building modern web applications and scalable UI systems.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex gap-4"
          >
            <a href="#projects" className="btn-primary">
              View Projects
            </a>

            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center"
        >
          <div className="absolute inset-0 m-auto h-72 w-72 rounded-full border border-emerald-300/40 animate-pulse" />

          <div className="animate-float">
            {!imageError ? (
              <img
                src={profile}
                alt="Profile"
                onError={() => setImageError(true)}
                className="h-72 w-72 sm:h-80 sm:w-80 rounded-full border-4 border-emerald-500 object-cover shadow-2xl"
              />
            ) : (
              <div className="h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-emerald-600 flex items-center justify-center text-white text-6xl font-bold">
                MH
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;