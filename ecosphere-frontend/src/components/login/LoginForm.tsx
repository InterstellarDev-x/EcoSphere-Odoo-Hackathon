import { useState } from "react";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-md">

      {/* Heading */}

      <h1 className="text-4xl font-bold text-white">
        Welcome Back
      </h1>

      <p className="text-gray-400 mt-3">
        Sign in to manage your enterprise ESG portfolio.
      </p>

      {/* Form */}

      <form className="mt-10 space-y-6">

        {/* Email */}

        <div>
          <label className="block text-sm text-gray-300 mb-2">
            Corporate Email
          </label>

          <input
            type="email"
            placeholder="name@company.com"
            className="w-full bg-[#18181B] border border-zinc-700 rounded-xl px-5 py-4 text-white outline-none focus:border-green-500"
          />
        </div>

        {/* Password */}

        <div>

          <div className="flex justify-between mb-2">

            <label className="text-sm text-gray-300">
              Password
            </label>

            <button
              type="button"
              className="text-green-400 text-sm"
            >
              Forgot Password?
            </button>

          </div>

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full bg-[#18181B] border border-zinc-700 rounded-xl px-5 py-4 text-white outline-none focus:border-green-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-400"
            >
              {showPassword ? "🙈" : "👁"}
            </button>

          </div>

        </div>

        {/* Remember */}

        <div className="flex items-center justify-between">

          <label className="flex items-center gap-3 text-gray-400">

            <input
              type="checkbox"
              className="accent-green-500"
            />

            Remember Me

          </label>

        </div>

        {/* Button */}

        <button
          className="w-full bg-green-500 hover:bg-green-400 transition rounded-xl py-4 font-bold text-black"
        >
          Login to Dashboard
        </button>

      </form>

      {/* Divider */}

      <div className="flex items-center my-10">

        <div className="flex-1 border-t border-zinc-700"></div>

        <span className="mx-4 text-gray-500 text-sm">
          OR
        </span>

        <div className="flex-1 border-t border-zinc-700"></div>

      </div>

      {/* Google */}

      <button
        className="w-full border border-zinc-700 rounded-xl py-4 text-white hover:bg-[#18181B] transition"
      >
        Continue with Google
      </button>

      {/* Footer */}

      <p className="mt-10 text-center text-gray-500">

        Don't have an account?

        <button className="text-green-400 ml-2">
          Request Access
        </button>

      </p>

    </div>
  );
}