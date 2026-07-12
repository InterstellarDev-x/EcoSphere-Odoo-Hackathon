const modules = [
  {
    title: "Environmental",
    icon: "🌿",
    color: "text-green-400",
    description:
      "Carbon footprint tracking, energy audits and emissions monitoring.",
  },
  {
    title: "Social",
    icon: "👥",
    color: "text-blue-400",
    description:
      "DEI metrics, employee wellbeing and community engagement insights.",
  },
  {
    title: "Governance",
    icon: "⚖️",
    color: "text-purple-400",
    description:
      "Compliance workflows, board transparency and ethics reporting.",
  },
  {
    title: "Gamification",
    icon: "🏆",
    color: "text-orange-400",
    description:
      "Employee challenges, rewards and sustainability achievements.",
  },
  {
    title: "Analytics",
    icon: "📊",
    color: "text-cyan-400",
    description:
      "AI-powered insights and automated ESG report generation.",
  },
];

export default function Modules() {
  return (
    <section className="bg-[#09090B] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white">
            Comprehensive Pillars of ESG
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Five integrated modules designed to unify your corporate
            sustainability strategy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">

          {modules.map((item) => (
            <div
              key={item.title}
              className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 hover:border-green-500 transition-all duration-300"
            >
              <div className={`text-4xl mb-6 ${item.color}`}>
                {item.icon}
              </div>

              <h3 className="text-white text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}