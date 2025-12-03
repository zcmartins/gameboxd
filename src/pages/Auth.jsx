import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/usersData";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    username: "",
    phone: "",
    email: "",
    birthdate: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn") === "true";
    if (loggedIn) navigate("/");
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔹 CADASTRO
    if (mode === "signup") {
      const age =
        new Date().getFullYear() - new Date(form.birthdate).getFullYear();
      if (age < 16) {
        alert("Você precisa ter pelo menos 16 anos para criar uma conta.");
        return;
      }

      const newUser = {
        username: form.username,
        email: form.email,
        phone: form.phone,
        birthdate: form.birthdate,
        password: form.password,
        accountType: "normal", // 👉 Tipo padrão para quem cria conta
      };

      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("loggedIn", "true");
      navigate("/");
      return;
    }

    // 🔹 LOGIN
    if (mode === "login") {
      // 1️⃣ Verifica se usuário existe no usersData.js
      const userFromData = users.find(
        (u) => u.email === form.email && u.senha === form.password
      );

      if (userFromData) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...userFromData,
            accountType: userFromData.accountType || "normal",
          })
        );

        localStorage.setItem("loggedIn", "true");
        navigate("/");
        return;
      }

      // 2️⃣ Usuário de teste
      if (form.email === "teste@gboxd.com" && form.password === "1234") {
        const testUser = {
          username: "Usuário de Teste",
          email: "teste@gboxd.com",
          accountType: "tester",
        };

        localStorage.setItem("user", JSON.stringify(testUser));
        localStorage.setItem("loggedIn", "true");
        navigate("/");
        return;
      }

      // 3️⃣ Verifica se há conta criada localmente via signup
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed.email === form.email && parsed.password === form.password) {
          localStorage.setItem(
            "user",
            JSON.stringify({
              ...parsed,
              accountType: parsed.accountType || "normal",
            })
          );

          localStorage.setItem("loggedIn", "true");
          navigate("/");
          return;
        }
      }

      alert("Credenciais inválidas. Tente novamente.");
    }

    // 🔹 RECUPERAÇÃO DE SENHA
    if (mode === "forgot") {
      alert("Link de recuperação enviado para o seu email!");
    }
  };

  return (
    <div className="flex min-h-screen text-white bg-gradient-to-b from-zinc-950 to-zinc-900">
      {/* Lado esquerdo */}
      <div className="hidden lg:flex flex-col justify-center items-center w-1/2 bg-zinc-950 border-r border-zinc-800 p-12">
        <h1 className="text-5xl font-bold mb-10">
          <span className="text-green-500">Game</span>
          <span className="text-white">Boxd</span>
        </h1>
        <p className="text-gray-400 text-center mb-12 max-w-md text-lg">
          Avalie jogos, escreva críticas e compartilhe sua vida gamer com o mundo.
        </p>

        <div className="grid grid-cols-2 gap-4 w-[80%]">
          {[
            ["🎮", "Avalie seus jogos favoritos"],
            ["📝", "Escreva críticas detalhadas"],
            ["📋", "Crie listas personalizadas"],
            ["🤝", "Siga e descubra novos gamers"],
            ["⭐", "Compartilhe suas notas"],
            ["💬", "Interaja com a comunidade"],
          ].map(([emoji, text], i) => (
            <div
              key={i}
              className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 text-center"
            >
              <div className="text-3xl mb-2">{emoji}</div>
              <p className="text-gray-300 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lado direito */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-8 sm:p-16">
        <div className="w-full max-w-sm bg-zinc-900/70 p-8 rounded-2xl border border-zinc-800 shadow-xl">
          <h2 className="text-2xl font-semibold text-center mb-6">
            {mode === "login"
              ? "Entrar"
              : mode === "signup"
              ? "Criar Conta"
              : "Recuperar Senha"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <input
                  type="text"
                  name="username"
                  placeholder="Nome de usuário"
                  value={form.username}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefone com DDD"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                />
                <input
                  type="date"
                  name="birthdate"
                  value={form.birthdate}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                />
              </>
            )}

            {(mode === "login" || mode === "signup") && (
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            )}

            {mode !== "forgot" && (
              <input
                type="password"
                name="password"
                placeholder="Senha"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            )}

            {mode === "signup" && (
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirmar Senha"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            )}

            {mode === "forgot" && (
              <input
                type="email"
                name="email"
                placeholder="Digite seu email para recuperar"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-md bg-zinc-800 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            )}

            <button
              type="submit"
              className="w-full py-2 bg-green-600 hover:bg-green-500 rounded-md text-white font-medium mt-4 transition-colors"
            >
              {mode === "login"
                ? "Entrar"
                : mode === "signup"
                ? "Cadastrar"
                : "Enviar link"}
            </button>
          </form>

          <div className="text-center text-sm text-gray-400 mt-5">
            {mode === "login" && (
              <>
                <p>
                  Não tem conta?{" "}
                  <button
                    onClick={() => setMode("signup")}
                    className="text-green-500 hover:underline"
                  >
                    Criar conta
                  </button>
                </p>
                <p className="mt-2">
                  Esqueceu a senha?{" "}
                  <button
                    onClick={() => setMode("forgot")}
                    className="text-green-500 hover:underline"
                  >
                    Recuperar
                  </button>
                </p>
              </>
            )}

            {mode === "signup" && (
              <p>
                Já tem uma conta?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="text-green-500 hover:underline"
                >
                  Entrar
                </button>
              </p>
            )}

            {mode === "forgot" && (
              <p>
                Lembrou da senha?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="text-green-500 hover:underline"
                >
                  Entrar
                </button>
              </p>
            )}
          </div>

          <div className="text-xs text-gray-500 mt-6 text-center">
            <p>
              Usuário de teste:{" "}
              <span className="text-gray-300">teste@gboxd.com</span>
            </p>
            <p>
              Senha: <span className="text-gray-300">1234</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
