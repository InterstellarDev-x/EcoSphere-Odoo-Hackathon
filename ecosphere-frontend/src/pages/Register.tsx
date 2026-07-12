import LeftPanel from "../components/login/LeftPanel";
import RegisterForm from "../components/login/RegisterForm";

export default function Register() {
  return <main className="flex min-h-screen bg-[#09090B]"><LeftPanel /><section className="flex flex-1 items-center justify-center px-8 py-10"><RegisterForm /></section></main>;
}
