import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { FaArrowLeft } from "react-icons/fa6";

export default function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <div className="flex items-center mb-4">
        <button onClick={() => navigate("/")} className="flex items-center text-green-400 hover:text-green-300">
          <FaArrowLeft className="mr-2" /> Voltar
        </button>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-center text-green-500">Recuperar Senha</h2>

      <form className="flex flex-col gap-4">
        <input type="email" placeholder="Email cadastrado" className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500" required />
        <button type="submit" className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition">
          Enviar Email de Recuperação
        </button>
      </form>
    </AuthLayout>
  );
}
