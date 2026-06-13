import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 text-lg mb-4">
            Hello, I'm
          </p>

          <h1 className="text-6xl md:text-7xl font-bold leading-tight">
            Vikas <span className="text-cyan-400">R</span>
          </h1>

          <h2 className="text-2xl md:text-3xl mt-6 text-slate-300">
            Machine Learning Engineer
          </h2>

          <p className="text-slate-400 mt-6 leading-8 max-w-xl">
            MCA Graduate passionate about Machine Learning,
            Data Science, Linux Administration, Shell
            Scripting, DevOps, and Site Reliability
            Engineering.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="public\VikasrResume.pdf"
              download
              className="
                flex items-center gap-2
                px-8 py-4
                bg-cyan-500
                text-black
                rounded-full
                font-semibold
                hover:scale-105
                transition
              "
            >
              <FaDownload />
              Download Resume
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-10">

            <a
              href="https://github.com/vikas288"
              target="_blank"
              rel="noreferrer"
              className="
                text-3xl
                hover:text-cyan-400
                transition
              "
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/vikas-r-6ab688352"
              target="_blank"
              rel="noreferrer"
              className="
                text-3xl
                hover:text-cyan-400
                transition
              "
            >
              <FaLinkedin />
            </a>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <div
            className="
              relative
              p-2
              rounded-full
              bg-linear-to-r
              from-cyan-400
              to-purple-500
            "
          >
            <img
              src="/photo.jpg"
              alt="Vikas R"
              className="
                w-80
                h-80
                md:w-96
                md:h-96
                rounded-full
                object-cover
                border-4
                border-slate-950
              "
            />
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;