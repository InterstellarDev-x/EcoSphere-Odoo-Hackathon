export default function Hero() {
  return (
    <section className="relative bg-[#09090B] pt-40 pb-28 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>

          <span className="text-sm text-gray-400">
            v4.0 Enterprise Intelligence Now Live
          </span>
        </div>

        {/* Heading */}

        <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">

          Manage Sustainability

          <br />

          <span className="text-green-500">

            with Intelligence

          </span>

        </h1>

        {/* Description */}

        <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-400 leading-8">

          The enterprise-grade ESG management platform built for the future of
          global compliance and high-impact environmental stewardship.

        </p>

        {/* Buttons */}

        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">

          <button className="px-8 py-4 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition">

            Get Started Free

          </button>

          <button className="px-8 py-4 rounded-xl border border-zinc-600 text-white hover:bg-zinc-800 transition">

            Live Demo

          </button>

        </div>

      </div>
    </section>
  );
}