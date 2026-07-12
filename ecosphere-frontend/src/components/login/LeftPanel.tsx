export default function LeftPanel() {
  return (
    <section className="hidden lg:flex w-1/2 bg-[#0E150E] relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-green-500/10 blur-[140px] -left-40 -top-40" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[120px] bottom-0 right-0" />

      <div className="relative z-10 flex flex-col justify-between w-full p-16">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
            🌿
          </div>

          <h1 className="text-3xl font-bold text-green-400">
            EcoSphere
          </h1>
        </div>

        {/* Center */}

        <div>

          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOBqQfyE2vWuC_ATwDGXnsizuHFdkp33bATCkSVShXTl5HOAlrYX2Tb2jg_QUGr4KMsrOGZ8WZiVrFfAKJfV6BQzRktlFlZ0hdRDc6HZe3ClEtg9NVOrapI90-5tOJ1Hfd8fD3sla0rMoYtshv6sXPaAdwNNvpoS_sPcWJ_StDC3nruLaBa6K3J-puvLMZX78OLTydlwSM4Ytrqo-qvfNts0FgfL9WYNfbKyya1GuaUFEVkwSSoZa4vn9MXMxH1IBT0bWJNrw60TU"
            alt="Earth"
            className="w-[350px] mx-auto"
          />

          <h2 className="text-4xl font-bold text-white mt-12 leading-tight">
            Advancing global sustainability through precision data.
          </h2>

          <p className="text-gray-400 mt-6 text-lg leading-8">
            Access enterprise-grade ESG analytics,
            automated reporting and compliance monitoring
            from one platform.
          </p>

        </div>

        {/* Bottom */}

        <div className="bg-[#18181B] border border-zinc-700 rounded-2xl p-6">

          <p className="text-gray-400 mb-3">
            Environmental Impact Score
          </p>

          <h3 className="text-white text-2xl font-bold">
            Trend Analysis FY24
          </h3>

          <div className="flex gap-2 mt-8">

            <div className="w-full bg-green-500 rounded-t h-12"></div>
            <div className="w-full bg-green-500 rounded-t h-16"></div>
            <div className="w-full bg-green-500 rounded-t h-20"></div>
            <div className="w-full bg-green-500 rounded-t h-28"></div>
            <div className="w-full bg-green-500 rounded-t h-36"></div>

          </div>

        </div>

      </div>

    </section>
  );
}