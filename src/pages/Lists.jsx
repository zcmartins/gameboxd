import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { listsData } from "../data/listsData";
import { users } from "../data/usersData";
import { gamesData } from "../data/gamesData";
import { useNavigate } from "react-router-dom";
import ListCard from "../components/ListCard";

function shortenText(text, max = 35) {
  if (!text) return "";
  return text.length > max ? text.substring(0, max) + "..." : text;
}

export default function Lists() {
  const navigate = useNavigate();
  const featuredRef = useRef(null);
  const popularRef = useRef(null);

  const scroll = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction === "left" ? -600 : 600,
        behavior: "smooth",
      });
    }
  };

  const [loggedUser, setLoggedUser] = useState(null);
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setLoggedUser(user);
  }, []);

  const [allLists, setAllLists] = useState(listsData);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({});
  const [error, setError] = useState(false);
  const [gameSearch, setGameSearch] = useState("");

  const listsWithImages = allLists.map((list) => {
    const creator = users.find((u) => u.id === list.userId);
    return {
      ...list,
      creatorName: creator ? creator.nome : "Usuário desconhecido",
      creatorPhoto: creator ? creator.foto : null,
    };
  });

  const myLists = loggedUser
    ? listsWithImages.filter((l) => l.userId === loggedUser.id)
    : [];

  const featuredLists = listsWithImages
    .filter((l) => l.games.length >= 4)
    .slice(0, 6);

  const popularLists = [...listsWithImages]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 12);

  const [search, setSearch] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);

  const filteredSearch = listsWithImages.filter((list) => {
    const titleMatch = list.title.toLowerCase().includes(search.toLowerCase());
    const userMatch = list.creatorName.toLowerCase().includes(search.toLowerCase());
    return titleMatch || userMatch;
  });

  const openFromSearch = (list) => {
    setSearch("");
    navigate(`/user/${list.userId}`);
  };

  // ===================================================
  // Modal Functions
  // ===================================================
  const openModal = () => {
    setForm({ userId: loggedUser.id, title: "", description: "", games: [] });
    setError(false);
    setGameSearch("");
    setModalOpen(true);
  };

  const saveModal = () => {
    if (!form.title || !form.games || form.games.length === 0) {
      setError(true);
      return;
    }
    const newList = { ...form, id: Date.now(), likes: 0 };
    setAllLists([newList, ...allLists]);
    setModalOpen(false);
  };

  const addGame = (game) => {
    if (!form.games) form.games = [];
    if (!form.games.includes(game.id)) {
      setForm({ ...form, games: [...form.games, game.id] });
    }
    setGameSearch("");
  };

  const removeGame = (gameId) => {
    setForm({ ...form, games: form.games.filter((id) => id !== gameId) });
  };

  const getGameTitle = (id) => {
    const g = gamesData.find((game) => game.id === id);
    return g ? g.title : "Desconhecido";
  };

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-[10%] py-32">
      {/* Barra de pesquisa */}
      <div className="relative w-full mb-10">
        <div className="flex items-center bg-zinc-900/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-zinc-700 shadow-[0_0_20px_rgba(0,0,0,0.4)]">
          <Search size={18} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setTimeout(() => setSearchFocus(false), 150)}
            className="bg-transparent w-full outline-none text-white ml-3 placeholder-gray-500 tracking-wide"
            placeholder="Buscar listas ou criadores..."
          />
        </div>

        {search.length > 0 && searchFocus && (
          <div className="absolute w-full mt-2 bg-zinc-900/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-zinc-700 z-50">
            {filteredSearch.length === 0 && (
              <p className="p-3 text-gray-400 text-sm">Nenhuma lista encontrada.</p>
            )}
            {filteredSearch.slice(0, 7).map((list) => (
              <div
                key={list.id}
                onClick={() => openFromSearch(list)}
                className="flex flex-col px-4 py-3 cursor-pointer hover:bg-zinc-800"
              >
                <span className="font-semibold text-sm">{list.title}</span>
                <span className="text-xs text-gray-400">por {list.creatorName}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-semibold mb-2">Colecione, organize e compartilhe</h1>
        <p className="text-gray-400">
          As listas são a forma perfeita de reunir e mostrar seus jogos favoritos.
        </p>
        {loggedUser && (
          <button
            onClick={openModal}
            className="mt-4 bg-green-600 hover:bg-green-500 px-4 py-2 rounded-md font-semibold"
          >
            Criar Lista
          </button>
        )}
      </div>

      {/* Minhas Listas */}
      {loggedUser && myLists.length > 0 && (
        <div className="mb-16">
          <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Minhas Listas</h2>
          <div className="flex space-x-5 overflow-x-auto scrollbar-hide pb-2">
            {myLists.map((list) => (
              <ListCard key={list.id} list={list} />
            ))}
          </div>
        </div>
      )}

      {/* Listas em Destaque */}
      <Section title="Listas em Destaque" lists={featuredLists} refProp={featuredRef} scroll={scroll} />

      {/* Populares da Semana */}
      <Section title="Populares da Semana" lists={popularLists} refProp={popularRef} scroll={scroll} />

      {/* ================== MODAL ================== */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-6 z-50">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 w-full max-w-lg">
            <h2 className="text-xl font-semibold mb-4">Adicionar Lista</h2>
            {error && <div className="mb-4 p-2 bg-red-900/40 border border-red-700 text-red-300 rounded">Preencha todos os campos obrigatórios</div>}

            <div className="space-y-4">
              {/* Título */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-zinc-400">Título</label>
                <input
                  type="text"
                  value={form.title || ""}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  className={`w-full px-3 py-2 bg-zinc-800 border rounded-lg ${error && !form.title ? "border-red-500" : "border-zinc-700"}`}
                />
              </div>

              {/* Descrição */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-zinc-400">Descrição</label>
                <textarea
                  value={form.description || ""}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-800 border rounded-lg border-zinc-700"
                />
              </div>

              {/* Jogos */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-zinc-400">Jogos</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {form.games?.map(id => (
                    <span key={id} className="bg-green-600 px-2 py-1 rounded-full flex items-center gap-1">
                      {shortenText(getGameTitle(id), 20)}
                      <button className="text-xs text-red-200 hover:text-red-400" onClick={() => removeGame(id)}>×</button>
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Digite o nome do jogo"
                  value={gameSearch}
                  onChange={(e) => setGameSearch(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg"
                />
                {gameSearch && (
                  <div className="bg-zinc-800 border border-zinc-700 rounded mt-1 max-h-32 overflow-y-auto">
                    {gamesData.filter(g => g.title.toLowerCase().includes(gameSearch.toLowerCase()) && !form.games?.includes(g.id))
                      .map(g => (
                        <div key={g.id} className="px-3 py-1 cursor-pointer hover:bg-zinc-700" onClick={() => addGame(g)}>
                          {g.title}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end mt-6 gap-3">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600">Cancelar</button>
              <button onClick={saveModal} className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700">Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, lists, refProp, scroll }) {
  const user = JSON.parse(localStorage.getItem("user")) || { accountType: "normal" };
  const isNormalUser = user.accountType === "normal";

  return (
    <div className="mb-16">
      <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">{title}</h2>
      <div className="relative">
        <button
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full"
          onClick={() => scroll(refProp, "left")}
        >
          <ChevronLeft size={22} />
        </button>

        <div ref={refProp} className="flex space-x-5 overflow-x-auto scrollbar-hide pb-3">
          {lists.map((list, index) => {
            // 🔹 Para usuários normais, adiciona anúncio a cada 4º card
            if (isNormalUser && index % 4 === 2) {
              return (
                <div
                  key={`ad-${index}`}
                  className="flex-shrink-0 w-[250px] h-[180px] bg-green-600 rounded-lg border border-green-500 flex items-center justify-center text-white font-bold text-center p-2"
                >
                  📢 Anúncio de Lista Fictícia
                </div>
              );
            }

            return <ListCard key={list.id} list={list} />;
          })}
        </div>

        <button
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full"
          onClick={() => scroll(refProp, "right")}
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

