// src/components/ListCard.jsx
import { useState } from "react";
import { Heart, MessageSquare, Trash2, Edit2, Save, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/usersData";
import gamesData from "../data/gamesData";

export default function ListCard({ list, removeList, updateList }) {
  const navigate = useNavigate();
  const user = users.find(u => u.id === list.userId) || { nome: "Usuário", foto: "", id: 0 };
  const userStored = JSON.parse(localStorage.getItem("user"));
  const userLogged = users.find(u => u.id === userStored?.id);

  const [open, setOpen] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [comments, setComments] = useState([]);
  const [isLiked, setIsLiked] = useState(false);

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(list.title);
  const [editDescription, setEditDescription] = useState(list.description);
  const [editGames, setEditGames] = useState([...list.games]);

  const handleAddComment = () => {
    if (!commentInput.trim()) return;
    const loggedUser = users.find(u => u.id === userStored?.id);
    const newComment = {
      id: Date.now(),
      userId: loggedUser?.id,
      userName: loggedUser?.nome || "Usuário",
      avatar: loggedUser?.foto,
      text: commentInput,
      date: new Date().toISOString(),
    };
    setComments([...comments, newComment]);
    setCommentInput("");
  };

  const handleLike = (e) => { e.stopPropagation(); setIsLiked(!isLiked); };
  const handleDelete = () => { if (removeList) removeList(list.id); setOpen(false); };
  const handleSave = () => { if (updateList) updateList(list.id, { title: editTitle, description: editDescription, games: editGames }); setEditing(false); };

  const cardHoverClass = "group border-2 border-transparent hover:border-green-500 transition-all duration-300";

  return (
    <>
      {/* CARD */}
      <div
        className={`bg-zinc-800/50 border border-zinc-700 rounded-xl p-4 hover:bg-zinc-700/60 transition cursor-pointer ${cardHoverClass} w-full sm:w-[300px] min-h-[280px] flex flex-col justify-between`}
        onClick={() => setOpen(true)}
      >
        <div className="mb-2 text-xs text-gray-400">{user.nome} criou uma nova lista</div>

        <div className="flex justify-center gap-2 mb-2 flex-wrap">
          {list.games.slice(0, 3).map((id) => {
            const game = gamesData.find(g => g.id === id);
            if (!game) return null;
            return (
              <img
                key={game.id}
                src={game.cover}
                alt={game.title}
                className="flex-1 min-w-[70px] max-w-[90px] h-auto object-cover rounded-md cursor-pointer"
                onClick={(e) => { e.stopPropagation(); navigate(`/game/${game.id}`); }}
              />
            );
          })}
        </div>

        <div className="mb-2">
          <h3 className="font-semibold text-md break-words">{list.title}</h3>
          <p className="text-sm text-gray-300 italic mt-1 break-words line-clamp-3">
            {list.description.length > 200 ? `${list.description.slice(0,200)}...` : list.description}
          </p>
        </div>

        <div className="flex items-center gap-2 mb-2 text-xs">
          <button onClick={handleLike} className="flex items-center gap-1">
            <Heart size={16} className={isLiked ? "text-red-400" : "text-gray-300"} />
            <span className="text-gray-300">{isLiked ? "Liked" : "Like"}</span>
          </button>
          <button onClick={(e) => { e.stopPropagation(); setOpen(true); }} className="flex items-center gap-1">
            <MessageSquare size={16} className="text-gray-300" />
            <span className="text-gray-300">Comment</span>
          </button>
        </div>

        <div
          className="flex items-center gap-2 cursor-pointer mt-1"
          onClick={(e) => { e.stopPropagation(); navigate(`/user/${user.id}`); }}
        >
          <img src={user.foto} className="w-6 h-6 rounded-full" />
          <span className="text-xs text-gray-300 underline">{user.nome}</span>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-zinc-900 p-6 rounded-xl w-[95%] sm:w-[90%] max-w-3xl max-h-[85vh] overflow-y-auto border border-zinc-700"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
              <div className="max-w-[75%] break-words flex-1">
                {editing ? (
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full text-2xl font-semibold p-1 rounded-md bg-zinc-800 text-white"
                  />
                ) : (
                  <h3 className="text-2xl font-semibold break-words">{list.title}</h3>
                )}
                <p className="text-sm text-gray-400 mt-1">
                  Criada por{" "}
                  <span
                    className="underline cursor-pointer"
                    onClick={() => { setOpen(false); navigate(`/user/${user.id}`); }}
                  >
                    {user.nome}
                  </span>
                </p>
              </div>

              <div className="flex gap-2 flex-wrap">
                {(userLogged?.id === list.userId || userStored?.accountType === "adm") && !editing && (
                  <>
                    <button onClick={() => setEditing(true)} className="px-2 py-1 bg-blue-600 rounded-md flex items-center gap-1">
                      <Edit2 size={16} /> Editar
                    </button>
                    <button onClick={handleDelete} className="px-2 py-1 bg-red-600 rounded-md flex items-center gap-1">
                      <Trash2 size={16} /> Apagar
                    </button>
                  </>
                )}
                {editing && (
                  <button onClick={handleSave} className="px-2 py-1 bg-green-600 rounded-md flex items-center gap-1">
                    <Save size={16} /> Salvar
                  </button>
                )}
                <button className="px-3 py-1 bg-zinc-800 rounded-md" onClick={() => setOpen(false)}>Fechar</button>
              </div>
            </div>

            {/* Descrição */}
            <div className="mb-4 text-gray-300 italic break-words max-h-48 overflow-y-auto">
              {editing ? (
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full p-2 rounded-md bg-zinc-800 text-white resize-none"
                  rows={4}
                />
              ) : (
                `"${list.description}"`
              )}
            </div>

            {/* Jogos */}
            <div className="flex flex-wrap gap-4 mb-4 justify-center sm:justify-start">
              {editGames.map((id) => {
                const game = gamesData.find(g => g.id === id);
                if (!game) return null;
                return (
                  <div
                    key={game.id}
                    className="cursor-pointer w-[27%] sm:w-[80px] flex flex-col items-center"
                  >
                    <img
                      src={game.cover}
                      className="w-full sm:w-[70px] h-auto sm:h-[90px] object-cover rounded-md"
                      onClick={() => !editing && navigate(`/game/${game.id}`)}
                    />
                    <p className="text-center text-gray-300 text-xs mt-1 break-words">{game.title}</p>
                    {editing && (
                      <button
                        className="text-red-400 text-xs mt-1 underline"
                        onClick={() => setEditGames(editGames.filter(g => g !== id))}
                      >
                        Remover
                      </button>
                    )}
                  </div>
                );
              })}
              {editing && (
                <select
                  className="bg-zinc-800 text-gray-200 p-1 rounded-md"
                  onChange={(e) => {
                    const newGameId = parseInt(e.target.value);
                    if (newGameId && !editGames.includes(newGameId)) {
                      setEditGames([...editGames, newGameId]);
                    }
                  }}
                >
                  <option value="">Adicionar jogo...</option>
                  {gamesData.map(g => !editGames.includes(g.id) && (
                    <option key={g.id} value={g.id}>{g.title}</option>
                  ))}
                </select>
              )}
            </div>

            {/* Botões modal */}
            <div className="flex items-center gap-4 mb-4">
              <button onClick={handleLike} className="flex items-center gap-2">
                <Heart size={18} className={isLiked ? "text-red-400" : "text-gray-300"} />
                <span>{isLiked ? "Liked" : "Like"}</span>
              </button>
            </div>

            {/* Input comentário */}
            <div className="mb-4 flex gap-2">
              <input
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className="flex-1 bg-zinc-800/60 p-3 rounded-md border border-zinc-700"
                placeholder="Escreva um comentário..."
              />
              <button
                onClick={handleAddComment}
                className="px-4 py-2 bg-green-600 rounded-md flex items-center gap-2"
              >
                <Send size={16} /> Enviar
              </button>
            </div>

            {/* Comentários */}
            <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2">
              {comments.length === 0 && <p className="text-sm text-gray-400">Sem comentários ainda.</p>}
              {comments.map((c) => {
                const canDelete =
                  userStored?.id === userLogged?.id ||       // dono da lista
                  userStored?.id === c.userId ||           // autor do comentário
                  userStored?.accountType === "adm";       // ADM

                return (
                  <div key={c.id} className="flex items-start gap-3 bg-zinc-800/60 p-3 rounded-md relative">
                    <img src={c.avatar} className="w-10 h-10 rounded-full" />
                    <div className="flex-1 break-words">
                      <div className="font-semibold text-sm">{c.userName}</div>
                      <div className="text-xs text-gray-400">{c.date ? new Date(c.date).toLocaleString() : ""}</div>
                      <p className="text-sm text-gray-200 mt-2 break-words">{c.text}</p>
                    </div>
                    {canDelete && (
                      <button
                        onClick={() => setComments((prev) => prev.filter((x) => x.id !== c.id))}
                        className="absolute top-2 right-2 text-red-500 hover:text-red-400 text-sm"
                      >
                        Apagar
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
