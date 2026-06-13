import { motion } from "framer-motion";

const certifications = [
  "Linux Administration",
  "RHEL 9 Administration",
  "Shell Scripting",
  "Networking Fundamentals",
  "Machine Learning",
  "Python Programming",
  "Git & Version Control",
  "Ansible Automation",
  "Data Science",
  "Federated Learning Research",
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">

          {certifications.map((cert) => (
            <div
              key={cert}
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
              "
            >
              <h3 className="text-lg font-semibold">
                {cert}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;