import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import gamesData from "../data/gamesData";

export default function Games() {
  const navigate = useNavigate();

  // 🔹 Tipo de usuário
  const currentUser = JSON.parse(localStorage.getItem("user")) || { accountType: "normal" };
  const isNormalUser = currentUser.accountType === "normal";

  // -------------------------
  // 🔎 Pesquisa
  // -------------------------
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = (value) => {
    setSearch(value);
    if (value.trim() === "") return setResults([]);
    setResults(
      gamesData.filter((g) => g.title.toLowerCase().includes(value.toLowerCase()))
    );
  };

  const handleEnter = (e) => {
    if (e.key === "Enter" && results.length > 0) {
      navigate(`/game/${results[0].id}`);
      setSearch("");
      setResults([]);
    }
  };

  // -------------------------
  // Carrosséis
  // -------------------------
  const refs = {
    populares: useRef(null),
    recentes: useRef(null),
    jogados: useRef(null),
    indies: useRef(null),
  };

  const scroll = (sectionRef, direction) => {
    const container = sectionRef?.current;
    if (!container) return;

    const firstCard = container.querySelector("a, div");
    if (!firstCard) return;

    const cardStyles = getComputedStyle(firstCard);
    const cardWidth = firstCard.offsetWidth + parseInt(cardStyles.marginRight);

    container.scrollBy({
      left: direction === "left" ? -cardWidth * 3 : cardWidth * 3,
      behavior: "smooth",
    });
  };

  const popularGames = gamesData.slice(0, 5);
  const recentGames = gamesData.slice(5, 15);
  const trendingGames = gamesData.slice(15, 25);
  const indieGames = gamesData.slice(25, 35);

  const titleToRef = {
    "Jogos Populares": refs.populares,
    "Recentemente Avaliados": refs.recentes,
    "Mais Jogados": refs.jogados,
    "Indies Populares": refs.indies,
  };

  const Section = ({ title, games }) => {
    const sectionRef = titleToRef[title];
    const isPopular = title === "Jogos Populares";

    const cardWidth = isPopular
      ? "w-[300px] md:w-[340px] lg:w-[520px]"
      : "w-[180px] md:w-[200px] lg:w-[220px]";
    const cardHeight = isPopular
      ? "h-[360px] md:h-[400px] lg:h-[440px]"
      : "h-[135px] md:h-[150px] lg:h-[165px]";

    return (
      <div className="mb-16 relative">
        
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">
          {title}
        </h2>

        <button
          className="absolute -left-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10"
          onClick={() => scroll(sectionRef, "left")}
        >
          <ChevronLeft size={24} />
        </button>

        <div
          ref={sectionRef}
          className="flex space-x-1 overflow-x-auto scrollbar-hide scroll-smooth pb-3"
        >
          {games.map((game, index) => {
            // 🔹 Para usuários normais, adiciona anúncios a cada 4º card
            if (isNormalUser && index % 4 === 2) {
              return (
                <div
                  key={`ad-${index}`}
                  className={`${cardWidth} ${cardHeight} flex-shrink-0 rounded-md border-2 border-transparent bg-green-600 flex items-center justify-center text-white font-bold text-center p-2`}
                >
                  📢 Anúncio de Jogo Fictício
                </div>
              );
            }

            return (
              <Link
                key={game.id}
                to={`/game/${game.id}`}
                className={`relative flex-shrink-0 ${cardWidth} ${cardHeight} overflow-hidden border-2 border-transparent hover:border-green-500 transition-all duration-300`}
              >
                <img
                  src={game.cover}
                  alt={game.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-2 text-white bg-black/50">
                  <h2 className={`${isPopular ? "text-xl" : "text-sm"} font-semibold`}>
                    {game.title}
                  </h2>
                </div>
              </Link>
            );
          })}
        </div>

        <button
          className="absolute -right-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10"
          onClick={() => scroll(sectionRef, "right")}
        >
          <ChevronRight size={24} />
        </button>
      </div>
    );
  };

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-[10%] py-32">
      {/* 🔎 Barra de Pesquisa */}
      <div className="relative w-full mb-10">
        <div className="flex items-center bg-zinc-900/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-zinc-700 shadow-[0_0_20px_rgba(0,0,0,0.4)]">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyDown={handleEnter}
            placeholder="Buscar jogo..."
            className="bg-transparent w-full outline-none text-white ml-3 placeholder-gray-500 tracking-wide"
          />
        </div>
        

        {results.length > 0 && (
          <div className="absolute w-full mt-2 bg-zinc-900/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-zinc-700 z-50">
            {results.slice(0, 7).map((game) => (
              <div
                key={game.id}
                onClick={() => {
                  navigate(`/game/${game.id}`);
                  setSearch("");
                  setResults([]);
                }}
                className="px-4 py-3 hover:bg-zinc-800 cursor-pointer flex items-center gap-3 transition-colors"
              >
                <img
                  src={game.cover}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <span className="text-white font-medium">{game.title}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Seções */}
      <Section title="Jogos Populares" games={popularGames} />
      <Section title="Recentemente Avaliados" games={recentGames} />
      <Section title="Mais Jogados" games={trendingGames} />
      <Section title="Indies Populares" games={indieGames} />
    </div>
  );
}
