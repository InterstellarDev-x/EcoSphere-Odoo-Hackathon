export default function CTA() {
  return (
    <section className="bg-[#09090B] py-28 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="bg-[#18181B] border border-zinc-800 rounded-3xl p-16 text-center">

          <h2 className="text-5xl font-bold text-white">
            Ready to Lead the Transition?
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-8">
            Join thousands of organizations building a transparent,
            sustainable future with EcoSphere ESG Platform.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">

            <button className="bg-green-500 hover:bg-green-400 transition text-black px-8 py-4 rounded-xl font-semibold">
              Start Free Trial
            </button>

            <button className="border border-zinc-700 hover:bg-zinc-800 transition text-white px-8 py-4 rounded-xl">
              Talk to Sales
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}