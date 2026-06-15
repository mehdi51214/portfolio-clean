import { useState } from "react"; // state bnanae ka tool
import { motion, AnimatePresence } from "framer-motion"; //Animation Library import hoi ha 
//Array ha links ka 
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Pricing", href: "#pricing" },
  { label: "Projects", href: "#projects" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);//state bn rhi ha 

  return (
    <motion.nav  //yee animations ha navbar ki
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 z-50 w-full bg-brand-800 shadow-lg shadow-emerald-950/20"
    >
      <div className="section-container flex items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400 text-sm font-bold text-brand-900">
            MH
          </span>
          <h2 className="text-lg font-semibold text-white">Mehdi Hassan.</h2>
        </a>

        <ul className="hidden items-center gap-6 text-[15px] font-medium text-white/90 lg:flex">
          {navLinks.map((link) => ( //array loop ho rha ha 
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-emerald-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn-primary hidden text-sm lg:inline-flex">
          Contact Me
        </a>

        <button
          type="button"
          className="rounded-lg p-2 text-2xl text-white lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-emerald-700/40 bg-brand-800 lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4 text-white">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-lg px-3 py-2 transition hover:bg-emerald-700/40"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  className="btn-primary w-full text-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
