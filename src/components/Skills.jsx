import { motion } from "framer-motion";
import {
  FaPython,
  FaLinux,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";

import {
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiAnsible,
} from "react-icons/si";

const skills = [
  {
    name: "Python",
    level: 90,
    icon: <FaPython className="text-4xl text-yellow-400" />,
  },
  {
    name: "Machine Learning",
    level: 85,
    icon: <SiScikitlearn className="text-4xl text-orange-400" />,
  },
  {
    name: "TensorFlow",
    level: 80,
    icon: <SiTensorflow className="text-4xl text-orange-500" />,
  },
  {
    name: "Pandas",
    level: 85,
    icon: <SiPandas className="text-4xl text-blue-400" />,
  },
  {
    name: "NumPy",
    level: 80,
    icon: <SiNumpy className="text-4xl text-cyan-400" />,
  },
  {
    name: "Linux",
    level: 85,
    icon: <FaLinux className="text-4xl text-yellow-300" />,
  },
  {
    name: "Git",
    level: 80,
    icon: <FaGitAlt className="text-4xl text-red-400" />,
  },
  {
    name: "Ansible",
    level: 70,
    icon: <SiAnsible className="text-4xl text-white" />,
  },
  {
    name: "SQL",
    level: 80,
    icon: <FaDatabase className="text-4xl text-green-400" />,
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center mb-16"
        >
          My Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.05,
              }}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
                hover:border-cyan-400/40
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >

              <div className="flex items-center gap-4 mb-5">
                {skill.icon}

                <div>
                  <h3 className="text-xl font-semibold">
                    {skill.name}
                  </h3>

                  <p className="text-slate-400">
                    {skill.level}% Proficiency
                  </p>
                </div>
              </div>

              <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${skill.level}%`,
                  }}
                  transition={{
                    duration: 1,
                    ease: "easeOut",
                  }}
                  className="
                    h-full
                    bg-linear-to-r
                    from-cyan-400
                    to-purple-500
                    rounded-full
                  "
                />

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;