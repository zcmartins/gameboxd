import { useEffect, useState } from "react";

// IMPORT DATASETS
import { users } from "../data/usersData";
import { gamesData as games } from "../data/gamesData";
import { listsData as lists } from "../data/listsData";
import jornalData from "../data/jornalData";
import { reviewData } from "../data/reviewData"; // <-- novo import

const { noticias } = jornalData;

// Função para encurtar strings
function shortenText(text, max = 35) {
  if (!text) return "";
  return text.length > max ? text.substring(0, max) + "..." : text;
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("users");

  const [usersData, setUsersData] = useState([]);
  const [gamesData, setGamesData] = useState([]);
  const [listsData, setListsData] = useState([]);
  const [jornalDataState, setJornalDataState] = useState([]);
  const [reviewsData, setReviewsData] = useState([]); // <-- novo state

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [modalType, setModalType] = useState("");
  const [form, setForm] = useState({});

  const [error, setError] = useState(false);
  const [gameSearch, setGameSearch] = useState("");

  useEffect(() => {
    setUsersData(users);
    setGamesData(games);
    setListsData(lists);
    setJornalDataState(noticias);
    setReviewsData(reviewData); // <-- carregar reviews
  }, []);

  const deleteItem = (state, setter, id) => {
    setter(state.filter((item) => item.id !== id));
  };

  const openModal = (type, mode, item = null) => {
    setModalType(type);
    setModalMode(mode);
    setError(false);
    setGameSearch("");

    if (mode === "edit" && item) {
      setForm(item);
    } else {
      if (type === "lists") setForm({ games: [] });
      else setForm({});
    }

    setModalOpen(true);
  };

  const saveModal = () => {
    // ---------- USERS ----------
    if (modalType === "users") {
      const required = ["nome", "usuario", "email", "accountType", "senha"];
      if (required.some((f) => !form[f] || form[f].trim() === "")) {
        setError(true);
        return;
      }
      if (modalMode === "add") setUsersData([...usersData, { ...form, id: Date.now() }]);
      else setUsersData(usersData.map((u) => (u.id === form.id ? form : u)));
    }

    // ---------- JORNAL ----------
    if (modalType === "jornal") {
      const required = ["tipo", "titulo", "tema", "autorId", "texto"];
      if (required.some((f) => !form[f] || form[f].toString().trim() === "")) {
        setError(true);
        return;
      }

      const autor = usersData.find((u) => u.id === form.autorId)?.nome || "Desconhecido";
      const newItem = { ...form, autor };

      if (modalMode === "add")
        setJornalDataState([
          ...jornalDataState,
          { ...newItem, id: Date.now(), data: new Date().toLocaleDateString("pt-BR") },
        ]);
      else
        setJornalDataState(jornalDataState.map((n) => (n.id === form.id ? { ...newItem, id: n.id } : n)));
    }

    // ---------- GAMES ----------
    if (modalType === "games") {
      const required = ["title", "director"];
      if (required.some((f) => !form[f] || form[f].trim() === "")) {
        setError(true);
        return;
      }

      const newItem = { ...form, stats: { likes: 0, played: 0, lists: 0 }, id: form.id || Date.now() };
      if (modalMode === "add") setGamesData([...gamesData, newItem]);
      else setGamesData(gamesData.map((g) => (g.id === form.id ? newItem : g)));
    }

    // ---------- LISTS ----------
    if (modalType === "lists") {
      if (!form.title || !form.userId || !form.games || form.games.length === 0) {
        setError(true);
        return;
      }
      const newItem = { ...form, id: form.id || Date.now() };
      if (modalMode === "add") setListsData([...listsData, newItem]);
      else setListsData(listsData.map((l) => (l.id === form.id ? newItem : l)));
    }

    // ---------- REVIEWS ----------
    if (modalType === "reviews") {
      const required = ["userId", "jogoId", "nota", "texto", "data"];
      if (required.some((f) => !form[f] || form[f].toString().trim() === "")) {
        setError(true);
        return;
      }
      const newItem = { ...form, id: form.id || Date.now() };
      if (modalMode === "add") setReviewsData([...reviewsData, newItem]);
      else setReviewsData(reviewsData.map((r) => (r.id === form.id ? newItem : r)));
    }

    setModalOpen(false);
  };

  const getUserName = (userId) => {
    return usersData.find((u) => u.id === userId)?.nome || "Desconhecido";
  };

  const getGameNames = (gameIds) => {
    return gameIds
      .map((id) => shortenText(gamesData.find((g) => g.id === id)?.title || "", 20))
      .filter(Boolean)
      .join(", ");
  };

  const getGameTitle = (id) => {
    const g = gamesData.find((game) => game.id === id);
    return g ? g.title : "Desconhecido";
  };

  return (
    <div className="text-white bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen px-6 md:px-[6%] lg:px-[10%] py-32">
      {/* Estatísticas */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 mb-10">
        <StatCard title="Usuários" value={usersData.length} />
        <StatCard title="Jogos" value={gamesData.length} />
        <StatCard title="Listas" value={listsData.length} />
        <StatCard title="Notícias" value={jornalDataState.length} />
        <StatCard title="Reviews" value={reviewsData.length} />
      </div>

      {/* TABS */}
      <div className="flex gap-4 mb-10 border-b border-zinc-800 pb-4">
        {[
          ["users", "Usuários"],
          ["games", "Jogos"],
          ["lists", "Listas"],
          ["jornal", "Jornal"],
          ["reviews", "Reviews"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-4 py-2 rounded-lg transition border ${
              activeTab === key
                ? "border-green-500 text-green-400"
                : "border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {/* Usuários */}
        {activeTab === "users" && (
          <Panel
            title="Usuários"
            type="users"
            data={usersData}
            onEdit={(item) => openModal("users", "edit", item)}
            onAdd={() => openModal("users", "add")}
            onDelete={(id) => deleteItem(usersData, setUsersData, id)}
            fields={["nome", "usuario", "email", "accountType"]}
            transformField={(f, item) => (f === "accountType" ? item.accountType.toUpperCase() : item[f])}
          />
        )}

        {/* Jogos */}
        {activeTab === "games" && (
          <Panel
            title="Jogos"
            type="games"
            data={gamesData}
            onEdit={(item) => openModal("games", "edit", item)}
            onAdd={() => openModal("games", "add")}
            onDelete={(id) => deleteItem(gamesData, setGamesData, id)}
            fields={["title", "subtitle", "director", "year", "cover"]}
            transformField={(f, item) => (f === "cover" ? shortenText(item.cover, 20) : item[f])}
          />
        )}

        {/* Listas */}
        {activeTab === "lists" && (
          <Panel
            title="Listas"
            type="lists"
            data={listsData}
            onEdit={(item) => openModal("lists", "edit", item)}
            onAdd={() => openModal("lists", "add")}
            onDelete={(id) => deleteItem(listsData, setListsData, id)}
            fields={["title", "description", "user", "games"]}
            transformField={(f, item) => {
              if (f === "user") return getUserName(item.userId);
              if (f === "games") return getGameNames(item.games);
              if (f === "description") return shortenText(item.description, 30);
              return item[f];
            }}
          />
        )}

        {/* Jornal */}
        {activeTab === "jornal" && (
          <Panel
            title="Jornal"
            type="jornal"
            data={jornalDataState}
            onEdit={(item) => openModal("jornal", "edit", item)}
            onAdd={() => openModal("jornal", "add")}
            onDelete={(id) => deleteItem(jornalDataState, setJornalDataState, id)}
            fields={["tipo", "titulo", "tema", "autor"]}
            transformField={(f, item) => (f === "tipo" ? item.tipo.toUpperCase() : item[f])}
          />
        )}

        {/* Reviews */}
        {activeTab === "reviews" && (
          <Panel
            title="Reviews"
            type="reviews"
            data={reviewsData}
            onEdit={(item) => openModal("reviews", "edit", item)}
            onAdd={() => openModal("reviews", "add")}
            onDelete={(id) => deleteItem(reviewsData, setReviewsData, id)}
            fields={["user", "jogo", "nota", "texto", "data"]}
            transformField={(f, item) => {
              if (f === "user") return getUserName(item.userId);
              if (f === "jogo") return getGameTitle(item.jogoId);
              return item[f];
            }}
          />
        )}
      </div>

      {modalOpen && (
        <Modal
          type={modalType}
          mode={modalMode}
          form={form}
          setForm={setForm}
          save={saveModal}
          close={() => setModalOpen(false)}
          users={usersData}
          games={gamesData}
          error={error}
          setError={setError}
        />
      )}
    </div>
  );
}

/* ============================================================
   PANEL (sem alterações)
============================================================= */
function Panel({ title, data, fields, onDelete, onEdit, onAdd, transformField }) {
  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-lg font-semibold uppercase tracking-widest">{title}</h1>
        <button
          onClick={onAdd}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 transition rounded-lg font-semibold"
        >
          + Adicionar
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400">
              {fields.map((f) => (
                <th key={f} className="py-3 px-2 uppercase text-xs tracking-wider">
                  {f}
                </th>
              ))}
              <th className="py-3 px-2 uppercase text-xs tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition">
                {fields.map((f) => (
                  <td key={f} className="py-3 px-2 text-sm">
                    {transformField ? transformField(f, item) : item[f]}
                  </td>
                ))}
                <td className="py-3 px-2 space-x-2">
                  <button
                    className="px-3 py-1 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
                    onClick={() => onEdit(item)}
                  >
                    Editar
                  </button>
                  <button
                    className="px-3 py-1 bg-red-600 rounded-lg hover:bg-red-700 transition"
                    onClick={() => onDelete(item.id)}
                  >
                    Apagar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================
   MODAL (adicionando Reviews)
============================================================= */
function Modal({ type, mode, form, setForm, save, close, users, games, error, setError }) {
  const fieldsByType = {
    users: ["nome", "usuario", "email", "senha", "accountType"],
    lists: ["title", "description", "user", "games"],
    jornal: ["tipo", "titulo", "tema", "autorId", "texto"],
    games: ["title", "subtitle", "director", "year", "cover", "description"],
    reviews: ["userId", "jogoId", "nota", "texto", "data"], // <-- novo
  };

  const disabledFields = {
    users: ["id"],
    games: ["id", "stats"],
    lists: ["id"],
    jornal: ["id", "autor"],
    reviews: ["id"], // apenas id é desabilitado
  };

  const accountOptions = ["adm", "cdc"];
  const jornalTipos = ["holofote", "notícia", "review"];

  const [gameSearch, setGameSearch] = useState("");

  const getUserId = (name) => {
    const u = users.find((user) => user.nome === name);
    return u ? u.id : null;
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-6 z-50">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-4">{mode === "add" ? "Adicionar" : "Editar"} {type}</h2>
        {error && (
          <div className="mb-4 p-2 bg-red-900/40 border border-red-700 text-red-300 rounded">
            Preencha todos os campos obrigatórios
          </div>
        )}

        <div className="space-y-4">
          {fieldsByType[type].map((f) => {
            // USUÁRIOS
            if (type === "users" && f === "accountType") {
              return (
                <div key={f} className="flex flex-col">
                  <label className="mb-1 text-sm text-zinc-400">{f}</label>
                  <select
                    value={form[f] || ""}
                    onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-800 border rounded-lg border-zinc-700"
                  >
                    <option value="">Selecione</option>
                    {accountOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt.toUpperCase()}</option>
                    ))}
                  </select>
                </div>
              );
            }

            // JORNAL
            if (type === "jornal" && f === "tipo") {
              return (
                <div key={f} className="flex flex-col">
                  <label className="mb-1 text-sm text-zinc-400">{f}</label>
                  <select
                    value={form[f] || ""}
                    onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-800 border rounded-lg border-zinc-700"
                  >
                    <option value="">Selecione</option>
                    {jornalTipos.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              );
            }

            // JORNAL: autor
            if (type === "jornal" && f === "autorId") {
              return (
                <div key={f} className="flex flex-col">
                  <label className="mb-1 text-sm text-zinc-400">Autor</label>
                  <select
                    value={form[f] || ""}
                    onChange={(e) => setForm({ ...form, [f]: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-zinc-800 border rounded-lg border-zinc-700"
                  >
                    <option value="">Selecione</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>{u.nome}</option>
                    ))}
                  </select>
                </div>
              );
            }

            // REVIEWS: userId
            if (type === "reviews" && f === "userId") {
              return (
                <div key={f} className="flex flex-col">
                  <label className="mb-1 text-sm text-zinc-400">Usuário</label>
                  <select
                    value={form[f] || ""}
                    onChange={(e) => setForm({ ...form, [f]: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-zinc-800 border rounded-lg border-zinc-700"
                  >
                    <option value="">Selecione</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>{u.nome}</option>
                    ))}
                  </select>
                </div>
              );
            }

            // REVIEWS: jogoId
            if (type === "reviews" && f === "jogoId") {
              return (
                <div key={f} className="flex flex-col">
                  <label className="mb-1 text-sm text-zinc-400">Jogo</label>
                  <select
                    value={form[f] || ""}
                    onChange={(e) => setForm({ ...form, [f]: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-zinc-800 border rounded-lg border-zinc-700"
                  >
                    <option value="">Selecione</option>
                    {games.map((g) => (
                      <option key={g.id} value={g.id}>{g.title}</option>
                    ))}
                  </select>
                </div>
              );
            }

            // Outros campos
            const value = form[f] || "";
            return (
              <div key={f} className="flex flex-col">
                <label className="mb-1 text-sm text-zinc-400">{f}</label>
                <input
                  type={f === "nota" ? "number" : f === "data" ? "date" : "text"}
                  min={f === "nota" ? 0 : undefined}
                  max={f === "nota" ? 5 : undefined}
                  disabled={disabledFields[type]?.includes(f)}
                  value={value}
                  onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                  className={`w-full px-3 py-2 bg-zinc-800 border rounded-lg ${error && !value ? "border-red-500" : "border-zinc-700"}`}
                />
              </div>
            );
          })}
        </div>

        <div className="flex justify-end mt-6 gap-3">
          <button onClick={close} className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600">Cancelar</button>
          <button onClick={save} className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700">Salvar</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   STAT CARD
============================================================= */
function StatCard({ title, value }) {
  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 text-center hover:border-green-500 transition">
      <h3 className="text-gray-400 text-xs uppercase tracking-widest">{title}</h3>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}
