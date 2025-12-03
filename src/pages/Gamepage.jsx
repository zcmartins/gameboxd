// src/pages/GamePage.jsx
import { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { Heart, Plus, Check } from "lucide-react";
import * as gamesModule from "../data/gamesData";
import * as usersModule from "../data/usersData";
import { reviewData } from "../data/reviewData";
import ReviewCard from "../components/ReviewCard";

const gamesData = gamesModule.gamesData || gamesModule.default || [];
const usersList = usersModule.users || usersModule.default || [];

export default function GamePage() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [user, setUser] = useState(null);
  const [userReview, setUserReview] = useState(null);
  const [liked, setLiked] = useState(false);
  const [visibleReviews, setVisibleReviews] = useState(10);
  const [gameReviews, setGameReviews] = useState([]);
  const [totalLikes, setTotalLikes] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");

  const allGameReviews = useMemo(() => {
    return reviewData
      .filter((r) => Number(r.jogoId) === Number(id))
      .map((r) => {
        const u = usersList.find((u) => u.id === r.userId);
        return {
          id: `${r.userId}_${r.data}`,
          user: {
            id: u?.id,
            name: u?.usuario || u?.nome || "Usuário",
            avatar: u?.foto || "",
          },
          rating: r.nota || 0,
          comment: r.texto || "",
          date: r.data,
        };
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [id]);

  useEffect(() => {
    const foundGame = gamesData.find((g) => Number(g.id) === Number(id));
    setGame(foundGame || null);

    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);

    if (foundGame) {
      let userRev = null;
      if (storedUser) {
        userRev = allGameReviews.find((r) => r.user.id === storedUser.id);
        if (userRev) setUserReview(userRev);
      }

      const otherReviews = storedUser
        ? allGameReviews.filter((r) => r.user.id !== storedUser.id)
        : allGameReviews;
      setGameReviews(otherReviews);

      const likesCount = usersList.reduce((acc, u) => {
        if (!Array.isArray(u.jogosGostados)) return acc;
        return acc + (u.jogosGostados.includes(foundGame.id) ? 1 : 0);
      }, 0);
      setTotalLikes(likesCount);

      const validRatings = allGameReviews.map((r) => r.rating).filter((n) => typeof n === "number" && n > 0);
      const avg = validRatings.length > 0 ? validRatings.reduce((a, b) => a + b, 0) / validRatings.length : 0;
      setAverageRating(avg.toFixed(1));
    }

    const likedGames = JSON.parse(localStorage.getItem("likedGames") || "[]");
    setLiked(Boolean(foundGame && likedGames.includes(foundGame.id)));
  }, [id, allGameReviews]);

  const handleLikeGame = () => {
    if (!game) return;
    let likedGames = JSON.parse(localStorage.getItem("likedGames") || "[]");
    if (liked) likedGames = likedGames.filter((gid) => Number(gid) !== Number(game.id));
    else likedGames.push(game.id);
    localStorage.setItem("likedGames", JSON.stringify(likedGames));
    setLiked(!liked);
    setTotalLikes((prev) => (liked ? Math.max(0, prev - 1) : prev + 1));
  };

  const handleAddToList = () => {
    if (!game) return;
    let myList = JSON.parse(localStorage.getItem("myGameList") || "[]");
    if (!myList.includes(game.id)) {
      myList.push(game.id);
      localStorage.setItem("myGameList", JSON.stringify(myList));
      alert(`${game.title} adicionado à sua lista!`);
    }
  };

  const handleSubmitReview = () => {
    if (!user) return alert("Faça login para enviar uma crítica.");
    if (!newRating || newRating < 1 || newRating > 5) return alert("A nota é obrigatória (1 a 5).");

    const dateNow = new Date().toISOString();
    const reviewObj = {
      id: `${user.id}_${dateNow}`,
      user: { id: user.id, name: user.usuario || user.nome, avatar: user.foto },
      rating: newRating,
      comment: newComment,
      date: dateNow,
    };

    let updatedUser = { ...user };
    if (!updatedUser.reviews) updatedUser.reviews = [];
    updatedUser.reviews.push({ jogoId: game.id, nota: newRating, texto: newComment, data: dateNow });
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);

    setUserReview(reviewObj);
    setNewRating(0);
    setNewComment("");
  };

  if (!game) return <div className="text-white text-center py-20">Jogo não encontrado.</div>;

  const hasReviewed = Boolean(userReview);
  const isNormalUser = user?.accountType === "normal";

  // Divide descrição em parágrafos para inserir anúncios
  const descriptionParagraphs = game.description.split("\n").flatMap((p, index) => {
    const elements = [<p key={`p-${index}`} className="text-gray-300 leading-relaxed mb-4">{p}</p>];
    if (isNormalUser && index % 2 === 1) {
      elements.push(
        <div key={`ad-desc-${index}`} className="my-6 p-6 bg-green-600 text-white font-bold text-center rounded-lg">
          📢 Anúncio
        </div>
      );
    }
    return elements;
  });

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-[10%] py-32 space-y-20">

      {/* ⚡ Banner de anúncio no topo */}
      {isNormalUser && (
        <div className="mb-10 p-6 bg-green-600 text-white font-bold text-center text-xl rounded-lg">
          📢 Anúncio Especial do Topo
        </div>
      )}

      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row gap-10">
        <img src={game.cover} alt={game.title} className="w-full md:w-[400px] rounded-xl shadow-lg object-cover" />
        <div className="flex flex-col justify-start">
          <h1 className="text-5xl font-bold mb-3">{game.title}</h1>
          <p className="text-gray-400 mb-1">{game.year} • {game.director}</p>
          <h3 className="text-green-500 italic text-lg mb-4">{game.subtitle}</h3>
          <div>{descriptionParagraphs}</div>
          <div className="flex items-center gap-6 text-gray-400 text-sm mt-6">
            <span>❤️ {totalLikes}</span>
            <span>⭐ {averageRating}</span>
          </div>
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleLikeGame}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium ${liked ? "bg-red-600 hover:bg-red-500" : "bg-gray-700 hover:bg-gray-600"}`}
            >
              <Heart size={20} /> {liked ? "Curtido" : "Curtir"}
            </button>

          </div>
        </div>
      </div>

      {/* Formulário para crítica */}
      {!hasReviewed && user && (
        <div className="bg-zinc-800/70 p-6 rounded-xl mb-10">
          <h2 className="text-2xl font-semibold mb-4">Adicionar sua crítica</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <label className="text-sm w-20">Nota*</label>
              <input
                type="number"
                min={1}
                max={5}
                value={newRating}
                onChange={(e) => setNewRating(Number(e.target.value))}
                className="bg-zinc-700 p-2 rounded-md w-20 text-center"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">Comentário (opcional)</label>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
                className="bg-zinc-700 p-2 rounded-md resize-none"
              />
            </div>
            <button
              onClick={handleSubmitReview}
              className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-md font-medium flex items-center gap-2 justify-center"
            >
              <Check size={16} /> Enviar Crítica
            </button>
          </div>
        </div>
      )}

      {/* Review do usuário destacado */}
      {userReview && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-3">Sua crítica</h2>
          <ReviewCard review={userReview} game={game} />
        </div>
      )}

      {/* Todas as outras críticas */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Críticas do jogo</h2>
        {gameReviews.slice(0, visibleReviews).flatMap((r, idx) => {
          const elements = [<ReviewCard key={r.id} review={r} game={game} className="mb-4" />];
          if (isNormalUser && idx % 3 === 2) {
            elements.push(
              <div key={`ad-${idx}`} className="my-6 p-6 bg-green-600 text-white font-bold text-center rounded-lg">
                📢 Anúncio
              </div>
            );
          }
          return elements;
        })}

        {visibleReviews < gameReviews.length && (
          <div className="text-center mt-4">
            <button
              onClick={() => setVisibleReviews((v) => v + 10)}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-md text-sm"
            >
              Carregar mais
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
