export default function Footer() {
  return (
    <footer className="bg-[#09090B] border-t border-zinc-800 pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-5 gap-10">

          {/* Logo */}

          <div className="md:col-span-2">

            <h2 className="text-3xl font-bold text-green-500">
              EcoSphere
            </h2>

            <p className="mt-5 text-gray-400 leading-7">
              Enterprise ESG platform helping organizations
              monitor sustainability, compliance and governance
              through intelligent analytics.
            </p>

          </div>

          {/* Product */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Product
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Features</li>

              <li>Analytics</li>

              <li>Compliance</li>

              <li>API</li>

            </ul>

          </div>

          {/* Resources */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Resources
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Documentation</li>

              <li>Blog</li>

              <li>Whitepapers</li>

              <li>Case Studies</li>

            </ul>

          </div>

          {/* Company */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>About</li>

              <li>Careers</li>

              <li>Contact</li>

              <li>Privacy</li>

            </ul>

          </div>

        </div>

        <div className="border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">
            © 2026 EcoSphere. All rights reserved.
          </p>

          <p className="text-green-400 mt-4 md:mt-0">
            ● Systems Operational
          </p>

        </div>

      </div>

    </footer>
  );
}