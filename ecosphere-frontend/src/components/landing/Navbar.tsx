export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E150E]/80 backdrop-blur-xl border-b border-[#2F372E]">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-[#4BE277] tracking-tight">
          EcoSphere
        </h1>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <a
            href="#"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            Features
          </a>

          <a
            href="#"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            Solutions
          </a>

          <a
            href="#"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            Analytics
          </a>

          <a
            href="#"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            FAQ
          </a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">

          <button className="text-white hover:text-[#4BE277] transition">
            Log In
          </button>

          <button className="bg-[#4BE277] text-black font-semibold px-6 py-3 rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300">
            Get Started
          </button>

        </div>
      </div>
    </nav>
  );
}