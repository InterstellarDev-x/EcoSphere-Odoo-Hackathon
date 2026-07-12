export default function TrustedCompanies() {
  const companies = [
    "AEROFLUX",
    "TERRANORD",
    "QUANTUM",
    "GREENLINE",
    "SPHERA",
  ];

  return (
    <section className="bg-[#0D1117] border-y border-zinc-800 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center uppercase tracking-[0.3em] text-sm text-gray-500 mb-12">
          Trusted by Global Enterprises
        </p>

        <div className="flex flex-wrap justify-center items-center gap-14">

          {companies.map((company) => (
            <span
              key={company}
              className="text-2xl font-bold tracking-widest text-gray-500 hover:text-green-400 transition duration-300"
            >
              {company}
            </span>
          ))}

        </div>

      </div>
    </section>
  );
}
