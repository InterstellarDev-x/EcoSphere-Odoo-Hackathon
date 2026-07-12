import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { loginUser } from "@/lib/auth";

export default function LoginForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    const result = loginUser(String(form.get("email") ?? ""), String(form.get("password") ?? ""));
    if (!result.ok) return setError(result.error);
    navigate({ to: "/dashboard" });
  }
  return <div className="w-full max-w-md">
    <h1 className="text-4xl font-bold text-white">Welcome Back</h1><p className="mt-3 text-gray-400">Sign in to manage your enterprise ESG portfolio.</p>
    <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
      <div><label htmlFor="email" className="mb-2 block text-sm text-gray-300">Corporate Email</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="name@company.com" className="w-full rounded-xl border border-zinc-700 bg-[#18181B] px-5 py-4 text-white outline-none focus:border-green-500" /></div>
      <div><div className="mb-2 flex justify-between"><label htmlFor="password" className="text-sm text-gray-300">Password</label><button type="button" className="text-sm text-green-400">Forgot Password?</button></div><div className="relative"><input id="password" name="password" type={showPassword ? "text" : "password"} required autoComplete="current-password" placeholder="Enter your password" className="w-full rounded-xl border border-zinc-700 bg-[#18181B] px-5 py-4 pr-12 text-white outline-none focus:border-green-500" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-4 top-4 text-gray-400 hover:text-white">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button></div></div>
      {error && <p role="alert" className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
      <label className="flex items-center gap-3 text-gray-400"><input type="checkbox" className="accent-green-500" />Remember Me</label>
      <button type="submit" className="w-full rounded-xl bg-green-500 py-4 font-bold text-black transition hover:bg-green-400">Login to Dashboard</button>
    </form>
    <div className="my-10 flex items-center"><div className="flex-1 border-t border-zinc-700" /><span className="mx-4 text-sm text-gray-500">OR</span><div className="flex-1 border-t border-zinc-700" /></div>
    <button type="button" className="w-full rounded-xl border border-zinc-700 py-4 text-white transition hover:bg-[#18181B]">Continue with Google</button>
    <p className="mt-10 text-center text-gray-500">Don't have an account? <Link to="/register" className="ml-2 text-green-400 hover:text-green-300">Create an account</Link></p>
  </div>;
}
