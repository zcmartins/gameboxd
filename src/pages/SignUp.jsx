import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { FaArrowLeft } from "react-icons/fa6";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: "",
    email: "",
    nascimento: "",
    sexo: "",
    senha: "",
    confirmarSenha: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.nascimento || !form.sexo || !form.senha || !form.confirmarSenha) {
      setError("Por favor, preencha todos os campos.");
      return;
    }
    if (form.senha !== form.confirmarSenha) {
      setError("As senhas não coincidem.");
      return;
    }
    setError("");
    alert("Cadastro realizado com sucesso!");
    navigate("/");
  };

  return (
    <AuthLayout>
      <div className="flex items-center mb-4">
        <button onClick={() => navigate("/")} className="flex items-center text-green-400 hover:text-green-300">
          <FaArrowLeft className="mr-2" /> Voltar
        </button>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-center text-green-500">Criar Conta</h2>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500" required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500" required />
        <input type="date" name="nascimento" value={form.nascimento} onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500" required />
        <select name="sexo" value={form.sexo} onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500" required>
          <option value="">Selecione</option>
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
          <option value="outro">Outro</option>
        </select>
        <input type="password" name="senha" placeholder="Senha" value={form.senha} onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500" required />
        <input type="password" name="confirmarSenha" placeholder="Confirmar Senha" value={form.confirmarSenha} onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500" required />
        <button type="submit" className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition">Cadastrar</button>
      </form>
    </AuthLayout>
  );
}
