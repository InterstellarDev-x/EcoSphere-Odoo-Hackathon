import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { registerUser } from "@/lib/auth";

export default function RegisterForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim(); const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? ""); const confirmPassword = String(form.get("confirmPassword") ?? "");
    if (password.length < 8) return setError("Your password must be at least 8 characters.");
    if (password !== confirmPassword) return setError("Passwords do not match.");
    setError(""); setIsSubmitting(true);
    const result = registerUser({ name, email, password });
    if (!result.ok) { setError(result.error); setIsSubmitting(false); return; }
    navigate({ to: "/dashboard" });
  }
  return <div className="w-full max-w-md">
    <h1 className="text-4xl font-bold text-white">Create your account</h1><p className="mt-3 text-gray-400">Start managing your enterprise ESG portfolio.</p>
    <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
      <div><label htmlFor="name" className="mb-2 block text-sm text-gray-300">Full name</label><input id="name" name="name" required autoComplete="name" placeholder="Alex Morgan" className="w-full rounded-xl border border-zinc-700 bg-[#18181B] px-5 py-4 text-white outline-none focus:border-green-500" /></div>
      <div><label htmlFor="email" className="mb-2 block text-sm text-gray-300">Corporate email</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="name@company.com" className="w-full rounded-xl border border-zinc-700 bg-[#18181B] px-5 py-4 text-white outline-none focus:border-green-500" /></div>
      <div><label htmlFor="password" className="mb-2 block text-sm text-gray-300">Password</label><div className="relative"><input id="password" name="password" type={showPassword ? "text" : "password"} required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" className="w-full rounded-xl border border-zinc-700 bg-[#18181B] px-5 py-4 pr-12 text-white outline-none focus:border-green-500" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-4 top-4 text-gray-400 hover:text-white">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button></div></div>
      <div><label htmlFor="confirmPassword" className="mb-2 block text-sm text-gray-300">Confirm password</label><input id="confirmPassword" name="confirmPassword" type={showPassword ? "text" : "password"} required minLength={8} autoComplete="new-password" placeholder="Repeat your password" className="w-full rounded-xl border border-zinc-700 bg-[#18181B] px-5 py-4 text-white outline-none focus:border-green-500" /></div>
      {error && <p role="alert" className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
      <button disabled={isSubmitting} className="w-full rounded-xl bg-green-500 py-4 font-bold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-70">{isSubmitting ? "Creating account..." : "Create account"}</button>
    </form>
    <p className="mt-8 text-center text-gray-500">Already have an account? <Link to="/login" className="ml-1 text-green-400 hover:text-green-300">Log in</Link></p>
  </div>;
}
