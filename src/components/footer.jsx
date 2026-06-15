import AnimateSection from "./AnimateSection";

const footerLinks = [
  "Home",
  "Services",
  "About",
  "Projects",
  "FAQ",
  "Contact",
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-950 py-20 text-white">
      <div className="section-container">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <AnimateSection>
            <h2 className="text-4xl font-bold text-emerald-400">MH</h2>
            <h3 className="mt-2 text-2xl font-semibold">Mehdi.</h3>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Passionate Full Stack Developer crafting modern, efficient,
              and exceptional digital experiences with the MERN stack.
              Let&apos;s build something amazing together!
            </p>
          </AnimateSection>

          <AnimateSection delay={0.1}>
            <h4 className="mb-4 font-semibold">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {footerLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="transition hover:text-emerald-400">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </AnimateSection>

          <AnimateSection delay={0.15}>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>+92 03488251576</p>
              <p>syedmehdihassankazmi77@gmail.com</p>
              <p>Rawalpindi, Pakistan</p>
            </div>
          </AnimateSection>

          <AnimateSection delay={0.2}>
            <h4 className="mb-4 font-semibold">Get the latest information</h4>
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500"
            />
            <button type="button" className="btn-primary mt-3 w-full text-sm">
              Subscribe
            </button>
          </AnimateSection>
        </div>

        <div className="mt-14 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>Copyright © 2026 Mehdi. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
