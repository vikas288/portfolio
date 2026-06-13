import { motion } from "framer-motion";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Education
        </motion.h2>

        <div className="space-y-8">

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-cyan-400">
              Master of Computer Applications (MCA)
            </h3>

            <p className="text-slate-300 mt-2">
              MCA Graduate
            </p>

            <p className="text-slate-400 mt-2">
              Specialization in Computer Science,
              Machine Learning, Data Science,
              Linux Administration and Software Development.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-cyan-400">
              Bachelor Degree
            </h3>

            <p className="text-slate-400 mt-2">
              Undergraduate Studies
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;