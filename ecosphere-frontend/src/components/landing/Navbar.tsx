import { Link } from "@tanstack/react-router";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E150E]/80 backdrop-blur-xl border-b border-[#2F372E]">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-[#4BE277] tracking-tight"
        >
          EcoSphere
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <a
            href="#features"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            Features
          </a>

          <a
            href="#solutions"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            Solutions
          </a>

          <a
            href="#analytics"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            Analytics
          </a>

          <a
            href="#faq"
            className="text-[#BCCBB9] hover:text-[#4BE277] transition-all duration-300"
          >
            FAQ
          </a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="text-white hover:text-[#4BE277] transition duration-300"
          >
            Log In
          </Link>

          <Link
            to="/register"
            className="bg-[#4BE277] text-black font-semibold px-6 py-3 rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
          >
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}
