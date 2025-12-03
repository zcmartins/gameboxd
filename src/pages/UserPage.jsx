import { useParams, Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Heart, Pencil, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import { users } from "../data/usersData";
import gamesData from "../data/gamesData";
import { listsData } from "../data/listsData";
import ReviewCard from "../components/ReviewCard";
import ListCard from "../components/ListCard";
import jornalData from "../data/jornalData";
import { reviewData } from "../data/reviewData";

export default function UserPage() {
  const { id } = useParams();
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const isNormalUser = storedUser?.accountType === "normal";
  const viewedUser = users.find((u) => u.id === parseInt(id));

  const [profile, setProfile] = useState(viewedUser || {});
  const [editing, setEditing] = useState(false);
  const [tempData, setTempData] = useState({ ...profile });
  const [reviews, setReviews] = useState(viewedUser?.reviews || []);
  const [modalType, setModalType] = useState(null);

  useEffect(() => {
    setProfile(viewedUser);
    setTempData(viewedUser);
    setReviews(viewedUser?.reviews || []);
  }, [id]);

  const carouselRef = useRef(null);
  const listsCarouselRef = useRef(null);
  const jornalCarouselRef = useRef(null);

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

  const scrollLists = (direction) => {
    const container = listsCarouselRef.current;
    if (!container) return;
    const firstCard = container.querySelector("div");
    if (!firstCard) return;
    const cardStyles = getComputedStyle(firstCard);
    const cardWidth = firstCard.offsetWidth + parseInt(cardStyles.marginRight);
    container.scrollBy({
      left: direction === "left" ? -cardWidth * 2 : cardWidth * 2,
      behavior: "smooth",
    });
  };

  const scrollJornal = (direction) => {
    const container = jornalCarouselRef.current;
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

  const handleChange = (e) => setTempData({ ...tempData, [e.target.name]: e.target.value });
  const handleSave = () => {
    setProfile(tempData);
    localStorage.setItem("user", JSON.stringify(tempData));
    setEditing(false);
  };
  const handleCancel = () => {
    setTempData(profile);
    setEditing(false);
  };

  if (!profile)
    return <p className="text-white text-center py-32">Usuário não encontrado</p>;

  const favoritos = profile.favoritos?.slice(0, 4).map((id) => gamesData.find((g) => g.id === id));
  const likedGames = profile.jogosGostados?.map((id) => gamesData.find((g) => g.id === id));
  const seguidores = users.filter((u) => u.usuariosSeguidos?.includes(profile.id));
  const seguindo = users.filter((u) => profile.usuariosSeguidos?.includes(u.id));

  const userLists = listsData.filter((list) => list.userId === profile.id);
  const userNoticias = [...jornalData.noticias, ...jornalData.holofote].filter(
    (n) => n.autorId === profile.id
  );

  const userReviews = reviewData
    .filter((r) => r.userId === profile.id)
    .map((r) => {
      const game = gamesData.find((g) => g.id === r.jogoId);
      if (!game) return null;
      const u = users.find((u) => u.id === r.userId);
      return {
        id: `${r.userId}_${r.jogoId}_${r.data}`,
        user: { id: u?.id, name: u?.usuario || u?.nome || "Usuário", avatar: u?.foto || "" },
        game,
        rating: Number(r.nota || 0),
        comment: r.texto || "",
        date: r.data,
        likedBy: r.likedBy || [],
        repostedBy: r.repostedBy || [],
        comments: r.comments || [],
      };
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-[10%] py-32 relative">

      {/* ⚡ Anúncio no Topo */}
      {isNormalUser && (
        <div className="mb-10 p-6 bg-green-600 text-white font-bold text-center text-xl rounded-lg">
          📢 Anúncio no Topo
        </div>
      )}

      {/* Cabeçalho */}
      <div className="text-center mb-14 relative">
        <img src={profile.foto} alt={profile.usuario} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
        <h1 className="text-3xl font-semibold">{profile.usuario}</h1>
        {profile.accountType === "adm" && <p className="text-green-400 font-semibold">ADM</p>}
        {profile.accountType === "cdc" && <p className="text-blue-400 font-semibold">Criador de Conteúdo</p>}
        {profile.bio && <p className="text-gray-400 mt-2">{profile.bio}</p>}

        <div className="absolute top-0 right-0">
          {storedUser && storedUser.email === profile.email ? (
            <button
              onClick={() => setEditing(true)}
              className="bg-zinc-800 hover:bg-zinc-700 px-3 py-1 rounded-md flex items-center gap-1"
            >
              <Pencil size={16} /> Editar Perfil
            </button>
          ) : (
            <button
              onClick={() =>
                setProfile((prev) => ({
                  ...prev,
                  seguindo: !prev.seguindo,
                  seguidores: prev.seguindo
                    ? (prev.seguidores || 0) - 1
                    : (prev.seguidores || 0) + 1,
                }))
              }
              className={`px-4 py-1 rounded-md text-sm font-semibold transition-all duration-300 ${
                profile.seguindo ? "bg-zinc-800 hover:bg-zinc-700 text-gray-300" : "bg-green-600 hover:bg-green-500 text-white"
              }`}
            >
              {profile.seguindo ? "Seguindo" : "Seguir"}
            </button>
          )}
        </div>
      </div>

      {/* Modal de edição */}
      {editing && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-start pt-20 z-50">
          <div className="bg-zinc-900 rounded-xl p-6 w-[600px] max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">Editar Perfil</h2>
            <div className="flex flex-col gap-4 mb-4">
              <input
                type="text"
                name="foto"
                value={tempData.foto}
                onChange={handleChange}
                placeholder="URL da nova foto"
                className="bg-zinc-800 text-sm rounded-md p-2 w-full text-center"
              />
              <input
                type="text"
                name="usuario"
                value={tempData.usuario}
                onChange={handleChange}
                placeholder="Nome de usuário"
                className="bg-zinc-800 text-lg rounded-md p-2 w-full text-center font-semibold"
              />
              <textarea
                name="bio"
                value={tempData.bio}
                onChange={handleChange}
                placeholder="Digite sua bio..."
                rows={3}
                className="bg-zinc-800 text-sm rounded-md p-2 w-full text-center resize-none"
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-md flex items-center gap-1"
              >
                <Check size={16} /> Salvar
              </button>
              <button
                onClick={handleCancel}
                className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-md flex items-center gap-1"
              >
                <X size={16} /> Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Estatísticas */}
      <div className="flex justify-center items-center gap-12 mb-16">
        <div className="text-center cursor-pointer" onClick={() => setModalType("seguidores")}>
          <p className="text-2xl font-semibold">{seguidores.length}</p>
          <p className="text-gray-400 text-sm tracking-wide">SEGUIDORES</p>
        </div>
        <div className="text-center cursor-pointer" onClick={() => setModalType("seguindo")}>
          <p className="text-2xl font-semibold">{seguindo.length}</p>
          <p className="text-gray-400 text-sm tracking-wide">SEGUINDO</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold">{userReviews.length}</p>
          <p className="text-gray-400 text-sm tracking-wide">CRÍTICAS</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold">{profile.jogosGostados?.length || 0}</p>
          <p className="text-gray-400 text-sm tracking-wide">JOGOS CURTIDOS</p>
        </div>
      </div>

      {/* Modal Seguidores / Seguindo */}
      {modalType && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-start pt-20 z-50">
          <div className="bg-zinc-900 rounded-xl p-6 w-[400px] max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">{modalType === "seguidores" ? "Seguidores" : "Seguindo"}</h2>
            <button className="absolute top-4 right-4 text-gray-400 hover:text-white" onClick={() => setModalType(null)}>
              <X size={20} />
            </button>
            <ul className="space-y-3">
              {(modalType === "seguidores" ? seguidores : seguindo).map((u) => (
                <li key={u.id} className="flex items-center gap-3">
                  <img src={u.foto} alt={u.usuario} className="w-10 h-10 rounded-full object-cover" />
                  <span>{u.usuario}</span>
                </li>
              ))}
              {((modalType === "seguidores" ? seguidores : seguindo).length === 0) && (
                <p className="text-gray-400 text-sm">Nenhum usuário encontrado.</p>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* ⚡ Anúncios Meio e Final */}
      {isNormalUser && (
        <>
          <div className="mb-10 p-6 bg-green-600 text-white font-bold text-center rounded-lg">📢 Anúncio Meio 1</div>
          <div className="mb-10 p-6 bg-green-600 text-white font-bold text-center rounded-lg">📢 Anúncio Meio 2</div>
          <div className="mb-10 p-6 bg-green-600 text-white font-bold text-center rounded-lg">📢 Anúncio Final</div>
        </>
      )}

      {/* Jogos Favoritos */}
      <div className="mb-16">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Jogos Favoritos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoritos?.map(game => game && (
            <Link key={game.id} to={`/game/${game.id}`} className="relative w-full h-[400px] overflow-hidden border-2 border-transparent hover:border-green-500 transition-all duration-300">
              <img src={game.cover} alt={game.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 z-10"></div>
              <div className="absolute bottom-4 left-4 z-20 text-white">
                <h2 className="text-xl font-semibold">{game.title}</h2>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Jogos Curtidos */}
      <div className="mb-16 relative">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Jogos Curtidos</h2>
        <button className="absolute -left-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10" onClick={() => scroll("left")}>
          <ChevronLeft size={24} />
        </button>
        <div ref={carouselRef} className="flex space-x-3 overflow-x-auto scrollbar-hide pb-3">
          {likedGames?.map(game => game && (
            <Link key={game.id} to={`/game/${game.id}`} className="relative flex-shrink-0 w-[180px] h-[165px] overflow-hidden border-2 border-transparent hover:border-green-500 transition-all duration-300 group">
              <img src={game.cover} alt={game.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-90 transition-opacity duration-300 z-10"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                <h2 className="text-sm font-semibold">{game.title}</h2>
              </div>
            </Link>
          ))}
        </div>
        <button className="absolute -right-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10" onClick={() => scroll("right")}>
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Carrossel de Notícias (CDC/ADM) */}
      {(profile.accountType === "cdc" || profile.accountType === "adm") && userNoticias.length > 0 && (
        <div className="mb-16 relative">
          <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Matérias de {profile.usuario}</h2>
          <button className="absolute -left-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10" onClick={() => scrollJornal("left")}>
            <ChevronLeft size={24} />
          </button>
          <div ref={jornalCarouselRef} className="flex space-x-4 overflow-x-auto scrollbar-hide pb-3">
            {userNoticias.map((n) => (
              <Link key={n.id} to={`/jornal/${n.id}`} className="flex-shrink-0 w-[220px] bg-zinc-800/60 border border-zinc-700 rounded-lg overflow-hidden hover:border-green-500 transition">
                <img src={n.imagem} alt={n.titulo} className="w-full h-24 object-cover opacity-80" />
                <div className="p-3">
                  <h4 className="font-semibold text-sm line-clamp-2">{n.titulo}</h4>
                  <p className="text-xs text-zinc-400 mt-1">{n.tema} — {n.data}</p>
                </div>
              </Link>
            ))}
          </div>
          <button className="absolute -right-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10" onClick={() => scrollJornal("right")}>
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* Listas */}
      <div className="mb-16 relative">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Listas Criadas por {profile.usuario}</h2>
        <button className="absolute -left-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10" onClick={() => scrollLists("left")}>
          <ChevronLeft size={24} />
        </button>
        <div ref={listsCarouselRef} className="flex space-x-4 overflow-x-auto scrollbar-hide pb-3">
          {userLists.length === 0 ? (
            <p className="text-gray-500">Este usuário ainda não criou listas.</p>
          ) : (
            userLists.map(list => <ListCard key={list.id} list={list} />)
          )}
        </div>
        <button className="absolute -right-12 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 z-10" onClick={() => scrollLists("right")}>
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Reviews */}
      <div className="mb-16">
        <h2 className="text-lg text-gray-400 uppercase tracking-widest mb-4">Reviews</h2>
        <div className="space-y-6">
          {userReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              game={review.game}
              isLiked={review.likedBy.includes(storedUser?.id)}
              isReposted={review.repostedBy.includes(storedUser?.id)}
              onAddComment={(reviewId, newComment) => {
                setReviews(prev =>
                  prev.map(r =>
                    r.id === reviewId
                      ? { ...r, comments: [...r.comments, newComment] }
                      : r
                  )
                );
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
