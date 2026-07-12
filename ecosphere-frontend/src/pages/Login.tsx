import LeftPanel from "../components/login/LeftPanel";
import LoginForm from "../components/login/LoginForm";
export default function Login() {
  return (
    <main className="min-h-screen bg-[#09090B] flex">

      {/* Left Side */}
      <LeftPanel />

      {/* Right Side */}
      <section className="flex-1 flex items-center justify-center px-8 py-10">

        <LoginForm />

      </section>

    </main>
  );
}