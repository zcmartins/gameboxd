import { useState, useEffect } from "react";
import { Star, Heart, MessageSquare, Send, Edit2, Save, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ReviewCard({
  review,
  game,
  isLiked: initialLiked,
  onLike,
  onAddComment,
  onDelete, // Callback para deletar a review
}) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [likedBy, setLikedBy] = useState(review?.likedBy || []);
  const [isLiked, setIsLiked] = useState(initialLiked || false);
  const [comments, setComments] = useState(review?.comments || []);
  const [editing, setEditing] = useState(false);
  const [editComment, setEditComment] = useState(review?.comment || "");
  const [editRating, setEditRating] = useState(review?.rating || 0);

  const userStored = JSON.parse(localStorage.getItem("user"));
  const isOwner = userStored?.id === review?.user?.id;
  const isAdmin = userStored?.accountType === "adm";

  useEffect(() => {
    setLikedBy(review?.likedBy || []);
    setComments(review?.comments || []);
    setEditComment(review?.comment || "");
    setEditRating(review?.rating || 0);
  }, [review]);

  const handleAddComment = () => {
    if (!commentInput.trim()) return;
    const newComment = {
      id: Date.now(),
      userName: userStored?.usuario || "Usuário",
      avatar: userStored?.foto || "",
      text: commentInput,
      date: new Date().toISOString(),
    };
    setComments((prev) => [...prev, newComment]);
    if (onAddComment) onAddComment(review.id, newComment);
    setCommentInput("");
  };

  const handleLike = (e) => {
    e.stopPropagation();
    if (isLiked) setLikedBy((prev) => prev.filter((u) => u !== "currentUser"));
    else setLikedBy((prev) => [...prev, "currentUser"]);
    setIsLiked(!isLiked);
    if (onLike) onLike(review.id);
  };

  const goToUserProfile = (e) => {
    e.stopPropagation();
    if (review?.user?.id) navigate(`/user/${review.user.id}`);
  };

  const goToGamePage = (e) => {
    e.stopPropagation();
    if (game?.id) navigate(`/game/${game.id}`);
  };

  const handleSaveEdit = () => {
    if (!editRating || editRating < 1 || editRating > 5) {
      alert("A nota é obrigatória e deve ser entre 1 e 5.");
      return;
    }
    review.comment = editComment;
    review.rating = editRating;
    setEditing(false);
  };

  const handleDelete = () => {
    if (onDelete) onDelete(review.id);
    setOpen(false);
  };

  return (
    <>
      {/* CARD */}
      <div
        className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4 hover:bg-zinc-700/60 transition relative cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <div className="mb-2 text-xs text-gray-400" onClick={goToUserProfile}>
          {review?.user?.name || "Usuário"} fez uma nova crítica
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <img
              src={game?.cover || ""}
              alt={game?.title || "Game"}
              className="w-[220px] h-[120px] object-cover rounded-md flex-shrink-0 cursor-pointer"
              onClick={goToGamePage}
            />

            <div className="flex items-center gap-4 mt-2">
              <button onClick={handleLike} className="flex items-center gap-2 text-sm">
                <Heart size={18} className={isLiked ? "text-red-400" : "text-gray-300"} />
                <span className="text-xs text-gray-300">{likedBy.length}</span>
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); setOpen(true); }}
                className="flex items-center gap-2 text-sm"
              >
                <MessageSquare size={18} className="text-gray-300" />
                <span className="text-xs text-gray-300">{comments.length}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-lg cursor-pointer" onClick={goToGamePage}>
                {game?.title || "Game"}
              </h3>
              <p className="text-sm text-gray-400">
                {game?.year || ""} • {game?.director || ""}
              </p>
            </div>

            <div className="flex items-center space-x-1 mt-1">
              {[...Array(Math.floor(editRating))].map((_, i) => (
                <Star key={i} size={14} fill="gold" className="text-yellow-400" />
              ))}
            </div>

            <p className="text-sm text-gray-300 italic mt-2">
              "{editComment.length > 180 ? `${editComment.slice(0, 180)}...` : editComment}"
            </p>

            <div className="mt-3 ml-auto flex items-center gap-2 cursor-pointer" onClick={goToUserProfile}>
              <img src={review?.user?.avatar || ""} className="w-8 h-8 rounded-full" />
              <span className="text-sm text-gray-300 underline">
                {review?.user?.name || "Usuário"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-zinc-900 p-6 rounded-xl w-[90%] max-w-3xl max-h-[85vh] overflow-y-auto border border-zinc-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <img
                  src={game?.cover || ""}
                  className="w-50 h-28 object-cover rounded-md cursor-pointer"
                  onClick={() => { setOpen(false); goToGamePage(); }}
                />

                <div>
                  {/* Campo de edição */}
{editing ? (
  <>
    <input
      value={editComment}
      onChange={(e) => setEditComment(e.target.value)}
      className="w-full text-2xl font-semibold p-1 rounded-md bg-zinc-800 text-white mb-2"
      placeholder="Comentário"
    />
    <input
      type="number"
      min={1}
      max={5}       // Limite máximo de 5 estrelas
      value={editRating}
      onChange={(e) => setEditRating(Math.min(5, Number(e.target.value)))} // Garante que não passe de 5
      className="w-24 p-1 rounded-md bg-zinc-800 text-white"
      placeholder="Nota (1-5)"
    />
  </>
) : (
  <h3 className="text-2xl font-semibold cursor-pointer" onClick={() => { setOpen(false); goToGamePage(); }}>
    {game?.title || "Game"}
  </h3>
)}


                  {!editing && (
                    <p className="text-sm text-gray-400 mt-1">
                      Avaliado por{" "}
                      <span className="underline cursor-pointer" onClick={() => { setOpen(false); goToUserProfile(); }}>
                        {review?.user?.name || "Usuário"}
                      </span>
                    </p>
                  )}

                  <div className="flex items-center mt-2">
  {[...Array(Math.min(5, Math.floor(editRating)))].map((_, i) => (
    <Star key={i} size={16} fill="gold" className="text-yellow-400" />
  ))}
</div>
                </div>
              </div>

              <div className="flex gap-2">
                {(isOwner || isAdmin) && !editing && (
                  <>
                    <button onClick={() => setEditing(true)} className="px-2 py-1 bg-blue-600 rounded-md flex items-center gap-1">
                      <Edit2 size={16} /> Editar
                    </button>
                    {isAdmin && (
                      <button onClick={handleDelete} className="px-2 py-1 bg-red-600 rounded-md flex items-center gap-1">
                        <Trash2 size={16} /> Apagar
                      </button>
                    )}
                  </>
                )}
                {editing && (
                  <button onClick={handleSaveEdit} className="px-2 py-1 bg-green-600 rounded-md flex items-center gap-1">
                    <Save size={16} /> Salvar
                  </button>
                )}
                <button className="px-3 py-1 bg-zinc-800 rounded-md" onClick={() => setOpen(false)}>Fechar</button>
              </div>
            </div>

            {!editing && <div className="mb-4 text-gray-300 italic">"{editComment}"</div>}

            {/* Botão like */}
            <div className="flex items-center gap-4 mb-4">
              <button onClick={handleLike} className="flex items-center gap-2">
                <Heart size={18} className={isLiked ? "text-red-400" : "text-gray-300"} />
                <span>{likedBy.length}</span>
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
      userStored?.id === c.userId || // quem fez o comentário
      userStored?.id === review.user.id || // dono da review
      userStored?.accountType === "adm"; // ADM

    return (
      <div key={c.id} className="flex items-start gap-3 bg-zinc-800/60 p-3 rounded-md relative">
        <img src={c.avatar || ""} className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <div className="font-semibold text-sm">{c.userName || "Usuário"}</div>
          <div className="text-xs text-gray-400">{c.date ? new Date(c.date).toLocaleString() : ""}</div>
          <p className="text-sm text-gray-200 mt-2">{c.text || ""}</p>
        </div>
        {canDelete && (
          <button
            onClick={() =>
              setComments((prev) => prev.filter((x) => x.id !== c.id))
            }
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
