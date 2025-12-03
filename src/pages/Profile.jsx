import { useState, useRef } from "react";
import { Heart, Film, MessageSquare, Eye, Pencil, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import users from "../data/usersData";
import gamesData from "../data/gamesData";
import { Link } from "react-router-dom";

export default function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const user = users.find((u) => u.email === storedUser?.email);

  const [profile, setProfile] = useState(user || {});
  const [editing, setEditing] = useState(false);
  const [tempData, setTempData] = useState({ ...profile });

  const carouselRef = useRef(null);

  const scroll = (direction) => {
    const container = carouselRef.current;
    if (!container) return;

    const firstCard = container.querySelector("a");
    if (!firstCard) return;

    const cardStyles = getComputedStyle(firstCard);
    const cardWidth = firstCard.offsetWidth + parseInt(cardStyles.marginRight);

    container.scrollBy({
      left: direction === "left" ? -cardWidth * 2 : cardWidth * 2,
      behavior: "smooth",
    });
  };

  const handleSave = () => {
    setProfile(tempData);
    localStorage.setItem("user", JSON.stringify(tempData));
    setEditing(false);
  };

  const handleCancel = () => {
    setTempData(profile);
    setEditing(false);
  };

  const handleChange = (e) => {
    setTempData({ ...tempData, [e.target.name]: e.target.value });
  };

  const favoriteGames = profile.jogosGostados?.slice(0, 4).map((gameId) =>
    gamesData.find((g) => g.id === gameId)
  );

  const likedGames = profile.jogosGostados?.map((gameId) =>
    gamesData.find((g) => g.id === gameId)
  );

  const reviewsSorted = [...(profile.reviews || [])].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  if (!profile)
    return (
      <p className="text-white text-center py-32">Usuário não encontrado</p>
    );

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-[10%] py-32">
      {/* Cabeçalho */}
      <div className="text-center mb-14 relative">
        <img
          src={profile.photo}
          alt={profile.user}
          className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
        />

        {editing ? (
          <>
            <input
              type="text"
              name="photo"
              value={tempData.photo}
              onChange={handleChange}
              placeholder="URL da nova foto"
              className="bg-zinc-800 text-sm rounded-md p-2 w-72 text-center mb-4"
            />
            <input
              type="text"
              name="user"
              value={tempData.user}
              onChange={handleChange}
              placeholder="Nome de usuário"
              className="bg-zinc-800 text-sm rounded-md p-2 w-72 text-center mb-2"
            />
            <textarea
              name="bio"
              value={tempData.bio}
              onChange={handleChange}
              placeholder="Digite sua bio..."
              className="bg-zinc-800 text-sm rounded-md p-2 w-96 text-center resize-none"
            />
          </>
        ) : (
          <>
            <h1 className="text-3xl font-semibold">{profile.user}</h1>
            {profile.bio && <p className="text-gray-400 mt-2">{profile.bio}</p>}
          </>
        )}

        {/* Botões de edição */}
        <div className="absolute top-0 right-0">
          {editing ? (
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded-md flex items-center gap-1"
              >
                <Check size={16} /> Salvar
              </button>
              <button
                onClick={handleCancel}
                className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-md flex items-center gap-1"
              >
                <X size={16} /> Cancelar
              </button>
            </div>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="bg-zinc-800 hover:bg-zinc-700 px-3 py-1 rounded-md flex items-center gap-1"
            >
              <Pencil size={16} /> Editar Perfil
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-center space-x-12 mb-16 text-gray-300">
        <span className="flex items-center space-x-1">
          <Film /> <span>{profile.jogosGostados?.length || 0} jogos curtidos</span>
        </span>
        <span className="flex items-center space-x-1">
          <MessageSquare /> <span>{profile.reviews?.length || 0} reviews</span>
        </span>
        <span className="flex items-center space-x-1">
          <Heart /> <span>{(profile.reviews?.length || 0) * 10}</span>
        </span>
      </div>

      {/* Jogos Favoritos */}
      <div className="mb-16">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">
          Jogos Favoritos
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoriteGames?.map((game) =>
            game ? (
              <Link
                key={game.id}
                to={`/game/${game.id}`}
                className="relative w-full h-[400px] overflow-hidden border-2 border-transparent hover:border-green-500 transition-all duration-300"
              >
                <img src={game.cover} alt={game.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 z-10"></div>
                <div className="absolute bottom-4 left-4 z-20 text-white">
                  <h2 className="text-xl font-semibold">{game.title}</h2>
                </div>
              </Link>
            ) : null
          )}
        </div>
      </div>

      {/* Jogos Curtidos */}
      <div className="mb-16 relative">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">
          Jogos Curtidos
        </h2>

        <button
          className="absolute -left-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10"
          onClick={() => scroll("left")}
        >
          <ChevronLeft size={24} />
        </button>

        <div
          ref={carouselRef}
          className="flex space-x-3 overflow-x-auto scrollbar-hide scroll-smooth pb-3"
        >
          {likedGames?.map((game) =>
            game ? (
              <Link
                key={game.id}
                to={`/game/${game.id}`}
                className="relative flex-shrink-0 w-[180px] h-[165px] overflow-hidden border-2 border-transparent hover:border-green-500 transition-all duration-300 group"
              >
                <img src={game.cover} alt={game.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-90 transition-opacity duration-300 z-10"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <h2 className="text-sm font-semibold">{game.title}</h2>
                </div>
              </Link>
            ) : null
          )}
        </div>

        <button
          className="absolute -right-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10"
          onClick={() => scroll("right")}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Reviews */}
      <div className="mb-16">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">
          Reviews
        </h2>
        <div className="space-y-6">
          {reviewsSorted.map((review) => {
            const game = gamesData.find((g) => g.id === review.gameId);
            if (!game) return null;

            const reviewDate = new Date(review.date);
            const formattedDate =
              reviewDate.toLocaleDateString("pt-BR") +
              " " +
              reviewDate.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              });

            return (
              <div
                key={review.id}
                className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 flex space-x-4"
              >
                <img
                  src={game.cover}
                  alt={game.title}
                  className="w-16 h-20 object-cover rounded-md flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">
                        {game.title}{" "}
                        <span className="text-gray-400 text-sm">
                          ({game.year}) - {game.director}
                        </span>
                      </h3>
                    </div>
                    <span className="text-gray-400 text-sm">{formattedDate}</span>
                  </div>

                  <div className="flex items-center space-x-1 text-yellow-400 mb-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.561-.955L10 0l2.949 5.955 6.561.955-4.755 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>

                  {review.comment && <p className="text-gray-300">{review.comment}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
