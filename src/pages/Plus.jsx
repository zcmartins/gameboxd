// src/pages/Plus.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/usersData";

export default function Plus() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [form, setForm] = useState({
    fullName: "",
    cpf: "",
    cep: "",
    birthdate: "",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCVC: "",
    agreeTerms: false,
  });

  // 🚫 Apenas usuários normais podem acessar
  useEffect(() => {
    if (!storedUser || storedUser.accountType !== "normal") {
      navigate("/");
    }
  }, [navigate, storedUser]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.agreeTerms) {
      alert("Você precisa concordar com os termos para continuar.");
      return;
    }

    // Atualiza usuário na memória cache
    const updatedUser = { ...storedUser, accountType: "plus" };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Parabéns! Você agora é um GB+!");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen text-white bg-gradient-to-b from-zinc-950 to-zinc-900">
      {/* Lado esquerdo: Benefícios */}
      <div className="hidden lg:flex flex-col justify-center items-start w-1/2 bg-zinc-950 border-r border-zinc-800 p-12 space-y-8">
        <h1 className="text-5xl font-bold text-green-500">GB+</h1>
        <p className="text-gray-300 text-2xl font-semibold">R$ 9,90 / mês</p>
        <ul className="list-disc list-inside text-gray-400 space-y-2">
          <li>❌ Sem anúncios</li>
          <li>🎮 Conteúdos exclusivos</li>
          <li>📝 Acesso antecipado a matérias e atualizações</li>
          <li>⭐ E muito mais!</li>
        </ul>
      </div>

      {/* Lado direito: Formulário de cadastro */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-8 sm:p-16">
        <div className="w-full max-w-lg bg-zinc-900/70 p-8 rounded-2xl border border-zinc-800 shadow-xl">
          <h2 className="text-2xl font-semibold text-center mb-6">
            Torne-se GB+
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="fullName"
              placeholder="Nome completo"
              value={form.fullName}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="text"
              name="cpf"
              placeholder="CPF"
              value={form.cpf}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="text"
              name="cep"
              placeholder="CEP"
              value={form.cep}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="date"
              name="birthdate"
              placeholder="Data de nascimento"
              value={form.birthdate}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />

            <h3 className="text-white font-semibold mt-4">Dados do Cartão</h3>
            <input
              type="text"
              name="cardNumber"
              placeholder="Número do cartão"
              value={form.cardNumber}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="text"
              name="cardName"
              placeholder="Nome no cartão"
              value={form.cardName}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
            <div className="flex gap-4">
              <input
                type="text"
                name="cardExpiry"
                placeholder="MM/AA"
                value={form.cardExpiry}
                onChange={handleChange}
                required
                className="w-1/2 p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
              <input
                type="text"
                name="cardCVC"
                placeholder="CVC"
                value={form.cardCVC}
                onChange={handleChange}
                required
                className="w-1/2 p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <label className="flex items-center gap-2 text-gray-400 text-sm">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={form.agreeTerms}
                onChange={handleChange}
                className="w-4 h-4 accent-green-500"
              />
              Concordo com os termos de serviço
            </label>

            <button
              type="submit"
              className="w-full py-3 bg-green-600 hover:bg-green-500 rounded-md text-white font-medium mt-4 transition-colors"
            >
              Finalizar Assinatura
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
