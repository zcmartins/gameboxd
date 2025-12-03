// src/pages/Home.jsx
import { useRef, useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, MessageSquare, Star } from "lucide-react";

import gamesData from "../data/gamesData";
import { users } from "../data/usersData";
import { listsData } from "../data/listsData";

import jornalData from "../data/jornalData";
const { noticias: jornalNoticias, holofote: jornalHolofote } = jornalData;

import { reviewData } from "../data/reviewData";

import ReviewCard from "../components/ReviewCard";
import ListCard from "../components/ListCard";

export default function Home() {
  const [isLoggedIn] = useState(localStorage.getItem("loggedIn") === "true");

  const [likedReviews, setLikedReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("likedReviews") || "[]");
    } catch {
      return [];
    }
  });

  const [repostedReviews, setRepostedReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("repostedReviews") || "[]");
    } catch {
      return [];
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("likedReviews", JSON.stringify(likedReviews));
  }, [likedReviews]);

  useEffect(() => {
    localStorage.setItem("repostedReviews", JSON.stringify(repostedReviews));
  }, [repostedReviews]);

  // ✅ Use o "user" do localStorage (login)
  const currentUser = JSON.parse(localStorage.getItem("user")) || users[0];
  const isNormalUser = currentUser.accountType === "normal";

  const followingIds = Array.isArray(currentUser.usuariosSeguidos)
    ? currentUser.usuariosSeguidos.map(Number)
    : [];

  const allReviews = useMemo(() => {
    return reviewData.map((r) => {
      const user = users.find((u) => u.id === r.userId);
      return {
        id: r.id,
        user: {
          id: user?.id || r.userId,
          name: user?.usuario ?? user?.nome ?? "Usuário",
          avatar: user?.foto ?? null,
        },
        gameId: Number(r.jogoId),
        rating: Number(r.nota || 0),
        comment: r.texto ?? "",
        date: r.data,
      };
    });
  }, []);

  const feedReviews = useMemo(() => {
    if (followingIds.length === 0) return allReviews;
    return allReviews.filter((r) => followingIds.includes(r.user.id));
  }, [allReviews, followingIds]);

  const popularReviews = useMemo(() => {
    return [...allReviews].sort((a, b) => b.rating - a.rating).slice(0, 5);
  }, [allReviews]);

  const toggleLike = (id) =>
    setLikedReviews((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );

  const toggleRepost = (id) =>
    setRepostedReviews((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );

  const getAverageRating = (gameId) => {
    const ratings = allReviews.filter((r) => r.gameId === gameId).map((r) => r.rating);
    if (ratings.length === 0) return null;
    return (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
  };

  const listsWithMeta = useMemo(() => {
    return listsData.map((l) => {
      const creator = users.find((u) => u.id === l.userId);
      return {
        ...l,
        creatorName: creator?.usuario ?? creator?.nome ?? "Usuário",
        creatorPhoto: creator?.foto ?? null,
        likes: l.games.length * 50,
        comments: l.games.length * 3,
        gameImages: l.games
          .map((id) => gamesData.find((g) => g.id === id)?.cover)
          .filter(Boolean),
      };
    });
  }, []);

  const popularLists = useMemo(() => {
    return [...listsWithMeta].sort((a, b) => b.likes - a.likes).slice(0, 5);
  }, [listsWithMeta]);

  // 🎯 Componente de anúncio
  const AdBanner = ({ text }) => (
    <div className="bg-green-600 text-white font-bold p-4 text-center rounded-lg border border-green-800 my-4">
      {text}
    </div>
  );

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-4 md:px-[6%] lg:px-[10%] py-32 md:py-32">
      {isLoggedIn && (
        <div className="flex flex-col w-full gap-8">
          <div className="w-full flex flex-col md:flex-row gap-6 items-start">
            {/* FEED */}
            <div className="w-full md:w-3/4 space-y-8">
              {/* Múltiplos anúncios topo do feed */}
              {isNormalUser && (
  <div className="relative w-full rounded-xl overflow-hidden bg-gradient-to-r from-green-600 to-green-500 text-white p-8 flex flex-col md:flex-row items-center justify-between mb-6">
    <div className="space-y-4 md:max-w-xl">
      <h1 className="text-2xl md:text-3xl font-bold">
        Está cansado de anúncios?
      </h1>
      <p className="text-md md:text-lg text-white/90">
        Torne-se um GB+ e ganhe este e muitos outros benefícios!
      </p>
    </div>
    <Link
      to="/plus"
      className="mt-4 md:mt-0 bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition"
    >
      Torne-se GB+
    </Link>
  </div>
)}
              
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 space-y-4">
                <h2 className="text-xl font-semibold mb-2">Atividades Recentes</h2>
                <div className="space-y-4">
                  {feedReviews
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 10)
                    .map((review, index) => {
                      const game = gamesData.find((g) => g.id === review.gameId) || {
                        id: 0,
                        title: "Jogo desconhecido",
                        cover: "/placeholder.png",
                      };

                      return (
                        <div key={review.id}>
                          {isNormalUser && index === 2 && <AdBanner text="💥 Anúncio no meio do feed" />}
                          <ReviewCard
                            review={review}
                            game={game}
                            isLiked={likedReviews.includes(review.id)}
                            isReposted={repostedReviews.includes(review.id)}
                            onLike={() => toggleLike(review.id)}
                            onRepost={() => toggleRepost(review.id)}
                            onOpen={() => navigate(`/game/${game.id}`)}
                          />
                        </div>
                      );
                    })}
                </div>
              </div>
              {isNormalUser && <AdBanner text="🔥 Anúncio Inferior do Feed" />}
            </div>

            {/* SIDEBAR */}
            <aside className="w-full md:w-1/4 flex flex-col gap-6">
              {isNormalUser && <AdBanner text="💎 Anúncio Lateral Superior" />}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 space-y-4">
                <h3 className="text-lg font-semibold mb-2">Últimas Notícias</h3>
                <div className="grid grid-cols-1 gap-3">
                  {jornalNoticias.slice(0, 5).map((n) => (
                    <Link
                      key={n.id}
                      to={`/jornal/${n.id}`}
                      className="block bg-zinc-800/60 border border-zinc-700 rounded-lg overflow-hidden hover:border-green-500 transition"
                    >
                      <img src={n.imagem} alt={n.titulo} className="w-full h-24 object-cover opacity-80" />
                      <div className="p-3">
                        <h4 className="font-semibold text-sm line-clamp-2">{n.titulo}</h4>
                        <p className="text-xs text-zinc-400 mt-1">{n.tema} — {n.data}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 space-y-4">
                <h3 className="text-lg font-semibold mb-2">Holofote</h3>
                <div className="grid grid-cols-1 gap-3">
                  {jornalHolofote.slice(0, 4).map((h) => (
                    <Link
                      key={h.id}
                      to={`/jornal/${h.id}`}
                      className="block bg-zinc-800/60 border border-zinc-700 rounded-lg overflow-hidden hover:border-green-500 transition"
                    >
                      <img src={h.imagem} alt={h.titulo} className="w-full h-24 object-cover opacity-80" />
                      <div className="p-3">
                        <h4 className="font-semibold text-sm line-clamp-2">{h.titulo}</h4>
                        <p className="text-xs text-zinc-400 mt-1">{h.tema}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              {isNormalUser && <AdBanner text="💎 Anúncio Lateral Inferior" />}
            </aside>
          </div>

          {/* GRID DE JOGOS */}
          {/* GRID DE JOGOS */}
<section>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
    {gamesData.slice(0, 12).map((game, index) => {
      const likesCount = users.reduce(
        (acc, u) => acc + (u.jogosGostados?.includes(game.id) ? 1 : 0),
        0
      );
      const reviewsCount = reviewData.filter((r) => r.jogoId === game.id).length;
      const avgRating = getAverageRating(game.id);

      // 🔹 Para usuários normais, substituímos alguns cards por anúncios
      if (isNormalUser && index % 4 === 2) {
        return (
          <div
            key={`ad-${index}`}
            className="relative flex-shrink-0 h-[160px] rounded-md overflow-hidden border-2 border-transparent bg-green-600 flex items-center justify-center text-white font-bold text-center p-2"
          >
            📢 Anúncio de Jogo Fictício
          </div>
        );
      }

      return (
        <Link
          key={game.id}
          to={`/game/${game.id}`}
          className="relative flex-shrink-0 overflow-hidden border-2 border-transparent hover:border-green-500 transition-all duration-300 group h-[160px] rounded-md"
        >
          <img
            src={game.cover}
            alt={game.title}
            className="w-full h-full object-cover filter brightness-50"
          />
          <div className="absolute bottom-1 left-1 text-white text-xs">
            <h2 className="font-semibold truncate max-w-[140px]">{game.title}</h2>
            <div className="flex items-center space-x-2 mt-1">
              <span className="flex items-center gap-1">
                <Heart size={12} className="text-red-500" /> {likesCount}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare size={12} /> {reviewsCount}
              </span>
              {avgRating && (
                <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                  <Star size={12} fill="gold" /> {avgRating}
                </span>
              )}
            </div>
          </div>
        </Link>
      );
    })}
  </div>
</section>

          {/* POPULARES */}
          <div className="grid md:grid-cols-2 gap-8 mt-8 items-start">
            <div>
              <h3 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Críticas Populares</h3>
              <div className="space-y-4">
                {popularReviews.map((r) => {
                  const game = gamesData.find((g) => g.id === r.gameId) || {
                    id: 0,
                    title: "Jogo desconhecido",
                    cover: "/placeholder.png",
                  };

                  return (
                    <ReviewCard
                      key={r.id}
                      review={r}
                      game={game}
                      isLiked={likedReviews.includes(r.id)}
                      isReposted={repostedReviews.includes(r.id)}
                      onLike={() => toggleLike(r.id)}
                      onRepost={() => toggleRepost(r.id)}
                      onOpen={() => navigate(`/game/${game.id}`)}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Listas Populares</h3>
              <div className="space-y-4">
                {popularLists.map((list) => (
                  <ListCard
                    key={list.id}
                    list={list}
                    onOpen={() => navigate(`/list/${list.id}`)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
