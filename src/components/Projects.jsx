const projects = [
  {
    title: "Quantum Secure Federated Learning",
    desc: "Privacy-preserving healthcare prediction using federated learning.",
  },
  {
    title: "AI Travel Recommendation System",
    desc: "Route-aware tourist recommendation platform.",
  },
  {
    title: "Disease Prediction System",
    desc: "Machine learning healthcare prediction platform.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">

      <h2 className="text-5xl font-bold text-center mb-16">
        Projects
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              {project.title}
            </h3>

            <p className="text-slate-300">
              {project.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Projects;