// src/pages/Members.jsx
import { Film, List, MessageSquare, Search } from "lucide-react";
import { users } from "../data/usersData";
import { gamesData } from "../data/gamesData";
import { reviewData } from "../data/reviewData";
import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";

export default function Members() {
  const navigate = useNavigate();

  // ===============================
  // 🔐 Usuário logado
  // ===============================
  const loggedIn = localStorage.getItem("loggedIn") === "true";
  const storedUser = loggedIn ? JSON.parse(localStorage.getItem("user")) : null;
  const [currentUser, setCurrentUser] = useState(storedUser);

  const user = storedUser || { accountType: "normal" };
  const isNormalUser = user.accountType === "normal";

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("user", JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // ===============================
  // 🔁 Função seguir / deixar de seguir
  // ===============================
  const toggleFollow = (id) => {
    if (!currentUser) return;

    const jaSegue = currentUser.usuariosSeguidos.includes(id);
    const updatedUser = {
      ...currentUser,
      usuariosSeguidos: jaSegue
        ? currentUser.usuariosSeguidos.filter((u) => u !== id)
        : [...currentUser.usuariosSeguidos, id],
    };

    setCurrentUser(updatedUser);
  };

  // ============================================================
  // 🔎 BARRA DE PESQUISA — procurando usuários
  // ============================================================
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = (value) => {
    setSearch(value);

    if (value.trim() === "") {
      setResults([]);
      return;
    }

    const filtered = users.filter((u) =>
      u.usuario.toLowerCase().includes(value.toLowerCase())
    );

    setResults(filtered);
  };

  const handleEnter = (e) => {
    if (e.key === "Enter" && results.length > 0) {
      navigate(`/user/${results[0].id}`);
      setSearch("");
      setResults([]);
    }
  };

  // ===============================
  // 🎯 Usuários exibidos na última seção
  // ===============================
  const allMembers = useMemo(() => {
    if (currentUser) {
      return users
        .map((u) => ({
          ...u,
          reviews: reviewData.filter((r) => r.userId === u.id),
        }))
        .filter((u) => currentUser.usuariosSeguidos.includes(u.id));
    }

    return [...users]
      .map((u) => ({
        ...u,
        reviews: reviewData.filter((r) => r.userId === u.id),
      }))
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);
  }, [currentUser]);

  // ===============================
  // 🎯 Top 4 usuários com mais reviews
  // ===============================
  const featuredMembers = [...users]
    .map((u) => ({
      ...u,
      reviews: reviewData.filter((r) => r.userId === u.id),
    }))
    .sort((a, b) => b.reviews.length - a.reviews.length)
    .slice(0, 4);

  // ===============================
  // 🖼️ Capa do jogo
  // ===============================
  const getGameCover = (id) => {
    const game = gamesData.find((g) => g.id === id);
    return game ? game.cover : "https://via.placeholder.com/45x65?text=Jogo";
  };

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-[10%] py-32">

      {/* 🔎 BARRA DE PESQUISA */}
      <div className="relative w-full mb-16">
        <div className="flex items-center bg-zinc-900/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-zinc-700 shadow-[0_0_20px_rgba(0,0,0,0.4)]">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyDown={handleEnter}
            placeholder="Buscar membro..."
            className="bg-transparent w-full outline-none text-white ml-3 placeholder-gray-500 tracking-wide"
          />
        </div>

        {/* Dropdown de resultados */}
        {results.length > 0 && (
          <div className="absolute w-full mt-2 bg-zinc-900/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-zinc-700 z-50">
            {results.slice(0, 7).map((m) => (
              <div
                key={m.id}
                onClick={() => {
                  navigate(`/user/${m.id}`);
                  setSearch("");
                  setResults([]);
                }}
                className="px-4 py-3 hover:bg-zinc-800 cursor-pointer flex items-center gap-3 transition-colors"
              >
                <img src={m.foto} className="w-12 h-12 rounded-full object-cover" />
                <span className="text-white font-medium">{m.usuario}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🔹 Cabeçalho */}
      <div className="text-center mb-6">
        <h1 className="text-4xl font-semibold mb-2">Jogadores, críticos e amigos</h1>
        <p className="text-gray-400 text-lg">
          Encontre membros populares e descubra seus jogos favoritos.
        </p>
      </div>

      {/* Membros em Destaque */}
      <div className="mb-16">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-6">
          Membros com mais críticas
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredMembers.map((m, index) => {
            if (isNormalUser && index % 3 === 2) {
              return (
                <div
                  key={`ad-featured-${index}`}
                  className="bg-green-600 rounded-xl border border-green-500 p-4 flex flex-col justify-center items-center text-white font-bold text-center"
                >
                  📢 Anúncio de Membro
                </div>
              );
            }

            return (
              <div
                key={m.id}
                className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 text-center hover:bg-zinc-800/80 transition"
              >
                <Link to={`/user/${m.id}`}>
                  <img
                    src={m.foto}
                    alt={m.usuario}
                    className="w-24 h-24 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h3 className="text-lg font-semibold">{m.usuario}</h3>
                </Link>

                <p className="text-sm text-gray-400 mb-2">
                  {m.jogosGostados?.length || 0} jogos · {m.reviews.length} críticas
                </p>

                <div className="flex justify-center space-x-1 mb-3">
                  {m.jogosGostados?.slice(0, 4).map((gameId, i) => (
                    <img
                      key={i}
                      src={getGameCover(gameId)}
                      className="w-[45px] h-[65px] rounded-md object-cover"
                    />
                  ))}
                </div>

                {currentUser && currentUser.id !== m.id && (
                  <button
                    onClick={() => toggleFollow(m.id)}
                    className={`px-4 py-1 rounded-lg text-sm font-medium transition 
                    ${
                      currentUser.usuariosSeguidos.includes(m.id)
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {currentUser.usuariosSeguidos.includes(m.id)
                      ? "Deixar de seguir"
                      : "Seguir"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lista de membros */}
      <div>
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-6">
          {currentUser ? "Usuários que você segue" : "Todos os membros"}
        </h2>

        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          {allMembers.length === 0 ? (
            <p className="text-gray-400 text-center py-6">
              Você ainda não segue ninguém.
            </p>
          ) : (
            allMembers.map((m, index) => {
              if (isNormalUser && index % 5 === 4) {
                return (
                  <div
                    key={`ad-member-${index}`}
                    className="flex items-center justify-center bg-green-600 text-white font-bold rounded-xl p-4 mb-3"
                  >
                    📢 Anúncio de Membro
                  </div>
                );
              }

              return (
                <div
                  key={m.id}
                  className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-none"
                >
                  <div className="flex items-center space-x-4">
                    <Link to={`/user/${m.id}`}>
                      <img
                        src={m.foto}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    </Link>

                    <Link
                      to={`/user/${m.id}`}
                      className="font-medium hover:underline"
                    >
                      {m.usuario}
                    </Link>
                  </div>

                  <div className="flex items-center text-sm text-gray-400 space-x-6">
                    <span className="flex items-center space-x-1">
                      <MessageSquare size={14} />
                      <span>{m.reviews.length} críticas</span>
                    </span>

                    <span className="flex items-center space-x-1">
                      <Film size={14} />
                      <span>{m.jogosGostados?.length || 0} jogos</span>
                    </span>

                    {currentUser && currentUser.id !== m.id && (
                      <button
                        onClick={() => toggleFollow(m.id)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition 
                        ${
                          currentUser.usuariosSeguidos.includes(m.id)
                            ? "bg-red-600 hover:bg-red-700"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                      >
                        {currentUser.usuariosSeguidos.includes(m.id)
                          ? "Deixar de seguir"
                          : "Seguir"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
