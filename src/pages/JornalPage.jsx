// src/pages/JornalPage.jsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Calendar, User, Edit, Trash2 } from "lucide-react";
import JornalCard from "../components/JornalCard";
import jornalData from "../data/jornalData";

export default function JornalPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const all = [...jornalData.noticias, ...jornalData.holofote];

  const [allNoticias, setAllNoticias] = useState(all);

  const materia = allNoticias.find((m) => Number(m.id) === Number(id));

  if (!materia) {
    return (
      <div className="text-white pt-32 px-[10%]">
        <h1 className="text-3xl">Matéria não encontrada</h1>
        <p className="text-gray-400 mt-2">
          Verifique o link ou retorne ao{" "}
          <Link to="/jornal" className="text-green-400">
            Jornal
          </Link>
          .
        </p>
      </div>
    );
  }

  // usuário logado
  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  const isNormalUser = loggedInUser?.accountType === "normal";

  // permissões
  const canEdit =
    loggedInUser &&
    (loggedInUser.accountType === "adm" ||
      (loggedInUser.accountType === "cdc" &&
        loggedInUser.id === materia.autorId));

  // deletar notícia
  const handleDelete = (idToDelete) => {
    if (!window.confirm("Tem certeza que deseja apagar esta notícia?")) return;

    setAllNoticias(allNoticias.filter((n) => n.id !== idToDelete));
    navigate("/jornal");
  };

  // sugestões: mostrar 3 artigos relacionados (mesmo tema)
  const related = allNoticias
    .filter((a) => a.id !== materia.id && a.tema === materia.tema)
    .slice(0, 3);

  return (
    <div className="bg-gradient-to-b from-zinc-950 to-zinc-900 text-white min-h-screen px-[8%] md:px-[10%] py-24">
      <div className="max-w-6xl mx-auto">

        {/* Voltar */}
        <div className="mb-6">
          <Link
            to="/jornal"
            className="inline-flex items-center gap-2 text-green-400 hover:text-green-500 font-medium mb-4"
          >
            ← Voltar ao Jornal
          </Link>
        </div>

        {/* Matéria */}
        <div className="mb-6">
          <p className="text-xs uppercase text-gray-500">{materia.tema} • {materia.data}</p>
          <h1 className="text-4xl font-bold mt-3 mb-4 leading-tight">{materia.titulo}</h1>
          <div className="flex items-center gap-6 text-gray-400">
            <Link
              to={`/user/${materia.autorId}`}
              className="flex items-center gap-2 hover:text-green-400"
            >
              <User size={16} /> {materia.autor}
            </Link>
            <span className="flex items-center gap-2">
              <Calendar size={16} /> {materia.data}
            </span>
          </div>

          {/* Botões editar/apagar */}
          {canEdit && (
            <div className="flex gap-4 mt-4">
              <button
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
                onClick={() => navigate(`/jornal/edit/${materia.id}`)}
              >
                <Edit size={16} /> Editar
              </button>
              <button
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm"
                onClick={() => handleDelete(materia.id)}
              >
                <Trash2 size={16} /> Apagar
              </button>
            </div>
          )}
        </div>

        <div className="w-full overflow-hidden rounded-xl mb-8">
          <img
            src={materia.imagem}
            alt={materia.titulo}
            className="w-full max-h-[520px] object-cover"
          />
        </div>

        <article className="prose prose-invert max-w-none text-gray-300 leading-relaxed mb-12">
          <p>{materia.texto}</p>
          {/* Inserir anúncios dentro do texto para usuários normais */}
          {isNormalUser && (
            <div className="my-6 p-6 bg-green-600 text-white text-center font-bold rounded-lg">
              📢 Anúncio inserido no conteúdo
            </div>
          )}
        </article>

        {/* Sugestões / Relacionados */}
        {related.length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-4">Matérias relacionadas</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.flatMap((r, index) => {
                const elements = [<JornalCard key={r.id} item={r} />];

                // Adiciona anúncios entre os cards relacionados
                if (isNormalUser) {
                  elements.push(
                    <div
                      key={`ad-${index}`}
                      className="bg-green-600 rounded-xl border border-green-500 p-6 flex flex-col justify-center items-center text-white font-bold text-center"
                    >
                      📢 Anúncio
                    </div>
                  );
                }

                return elements;
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
