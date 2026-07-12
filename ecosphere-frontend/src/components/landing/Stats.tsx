const stats = [
  {
    value: "40%",
    label: "Avg. Carbon Reduction",
  },
  {
    value: "15K+",
    label: "Companies Managed",
  },
  {
    value: "$2.4B",
    label: "Green Capital Managed",
  },
];

export default function Stats() {
  return (
    <section className="bg-[#09090B] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {stats.map((item) => (
            <div
              key={item.label}
              className="text-center border border-zinc-800 rounded-2xl bg-[#18181B] p-10"
            >
              <h2 className="text-5xl font-bold text-green-400 mb-4">
                {item.value}
              </h2>

              <p className="uppercase tracking-widest text-sm text-gray-400">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}