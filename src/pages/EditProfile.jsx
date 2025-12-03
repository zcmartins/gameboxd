import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function EditProfile() {
  const navigate = useNavigate();

  const [bio, setBio] = useState("Essa é a bio fixa do usuário.");
  const [favoriteGames, setFavoriteGames] = useState([
    { id: 1, title: "The Witcher 3" },
    { id: 2, title: "Elden Ring" },
    { id: 3, title: "God of War" },
  ]);

  const handleSave = () => {
    alert("Perfil atualizado!");
    navigate("/perfil");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="px-4 md:px-20 py-10">
        <h1 className="text-3xl font-bold text-green-500 mb-6 text-center">Editar Perfil</h1>

        <div className="max-w-2xl mx-auto flex flex-col gap-6">
          <div>
            <label className="block mb-2 font-semibold">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Jogos Favoritos (separados por vírgula)</label>
            <input
              type="text"
              value={favoriteGames.map(g => g.title).join(", ")}
              onChange={(e) =>
                setFavoriteGames(
                  e.target.value.split(",").map((title, index) => ({ id: index + 1, title: title.trim() }))
                )
              }
              className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            onClick={handleSave}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition"
          >
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  );
}
