// src/pages/Jornal.jsx
import { useEffect, useState } from "react";
import jornalData from "../data/jornalData";
import JornalCard from "../components/JornalCard";

export default function Jornal() {
  const { noticias, holofote } = jornalData;

  const [allNoticias, setAllNoticias] = useState(noticias);
  const [currentUser, setCurrentUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("user") || "null");
    setCurrentUser(logged);
  }, []);

  const isNormalUser = currentUser?.accountType === "normal";

  const principais = allNoticias.filter((n) => n.tipo === "principal");
  const comuns = allNoticias.filter((n) => n.tipo === "noticia");

  const handleAddNoticia = () => {
    if (!currentUser) return;

    setForm({
      tipo: "noticia",
      titulo: "",
      tema: "",
      imagem: "",
      texto: "",
      autor: currentUser.nome,
      autorId: currentUser.id,
      data: new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    });

    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.tipo || !form.titulo || !form.tema || !form.imagem || !form.texto) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    setAllNoticias((prev) => [...prev, { ...form, id: Date.now() }]);
    setShowModal(false);
  };

  return (
    <div className="bg-gradient-to-b from-zinc-950 to-zinc-900 text-white min-h-screen px-[8%] md:px-[10%] py-32">

      {/* Cabeçalho */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-semibold mb-2">
          Últimas notícias, análises e novidades
        </h1>
        <p className="text-gray-400 text-lg">
          Fique por dentro do mundo dos jogos com artigos, coberturas e holofotes.
        </p>
      </div>

      {/* Botão criar notícia */}
      {currentUser && (currentUser.accountType === "adm" || currentUser.accountType === "cdc") && (
        <div className="text-center mb-8">
          <button
            onClick={handleAddNoticia}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold"
          >
            + Criar Notícia
          </button>
        </div>
      )}

      {/* PRIMEIRA NOTÍCIA PRINCIPAL */}
      {principais[0] && <div className="mb-12"><JornalCard item={principais[0]} /></div>}

      {/* GRID DE NOTÍCIAS COMUNS + ANÚNCIOS FREQUENTES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 auto-rows-fr">
        {comuns.flatMap((n, index) => {
          const elements = [
            <div key={n.id} className="h-full">
              <JornalCard item={n} />
            </div>
          ];

          // Colocar anúncio **depois de cada notícia**
          if (isNormalUser) {
            elements.push(
              <div
                key={`ad-${index}`}
                className="bg-green-600 rounded-xl border border-green-500 p-6 flex flex-col justify-center items-center text-white font-bold text-center"
              >
                📢 Anúncio de Notícia
              </div>
            );
          }

          return elements;
        })}
      </div>

      {/* SEGUNDA NOTÍCIA PRINCIPAL */}
      {principais[1] && <div className="mb-12"><JornalCard item={principais[1]} /></div>}

      {/* HOLOFOTE */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-6">🎯 Holofote</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {holofote.map((n) => (
            <JornalCard key={n.id} item={n} />
          ))}
        </div>
      </div>

      {/* MODAL DE CRIAÇÃO */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-6 z-50">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 w-full max-w-lg">
            <h2 className="text-xl font-semibold mb-4">Criar Notícia</h2>

            <div className="space-y-4">
              {[{ label: "Tipo", key: "tipo", options: ["holofote", "principal", "noticia"] },
                { label: "Título", key: "titulo" },
                { label: "Tema", key: "tema" },
                { label: "Imagem", key: "imagem" },
                { label: "Texto", key: "texto" }
              ].map((field) => {
                const value = form[field.key] || "";
                if (field.options) {
                  return (
                    <div key={field.key} className="flex flex-col">
                      <label className="mb-1 text-sm text-zinc-400">{field.label}</label>
                      <select
                        value={value}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg"
                      >
                        <option value="">Selecione</option>
                        {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  );
                }

                return (
                  <div key={field.key} className="flex flex-col">
                    <label className="mb-1 text-sm text-zinc-400">{field.label}</label>
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg"
                    />
                  </div>
                );
              })}

              <div className="flex justify-end mt-6 gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700"
                >
                  Salvar
                </button>
              </div>
            </div>

            <div className="mt-4 text-zinc-400 text-sm">
              Autor: {form.autor} | Data: {form.data}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
