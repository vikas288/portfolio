const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold text-cyan-400">
          Vikas R
        </h1>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">

          <a
            href="#about"
            className="hover:text-cyan-400 transition"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-cyan-400 transition"
          >
            Skills
          </a>

          <a
            href="#education"
            className="hover:text-cyan-400 transition"
          >
            Education
          </a>

          <a
            href="#certifications"
            className="hover:text-cyan-400 transition"
          >
            Certifications
          </a>

          <a
            href="#projects"
            className="hover:text-cyan-400 transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-400 transition"
          >
            Contact
          </a>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;