// src/components/JornalCard.jsx
import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";

export default function JornalCard({ item }) {
  if (!item) return null;

  const isPrincipal = item.tipo === "principal";
  const isHolofote = item.tipo === "holofote";

  // Layout principal: imagem maior + texto à direita
  if (isPrincipal) {
    return (
      <Link
        to={`/jornal/${item.id}`}
        className="group block rounded-xl border border-zinc-800 overflow-hidden hover:border-green-500 transition"
      >
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-[260px] md:h-[420px] overflow-hidden">
            <img
              src={item.imagem}
              alt={item.titulo}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="p-6 md:w-1/2 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase text-gray-500 mb-2">
                {item.tema} • {item.data}
              </p>
              <h2 className="text-3xl font-semibold mb-3 leading-tight">{item.titulo}</h2>
              <p className="text-gray-400 mb-4 line-clamp-4">{item.texto}</p>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <User size={14} /> {item.autor}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={14} /> {item.data}
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Layout holofote: card médio com imagem em cima
  if (isHolofote) {
    return (
      <Link
        to={`/jornal/${item.id}`}
        className="group block bg-zinc-900/60 border border-zinc-800 rounded-xl overflow-hidden hover:bg-zinc-800/80 transition h-full"
      >
        <div className="h-48 overflow-hidden">
          <img
            src={item.imagem}
            alt={item.titulo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-5 flex flex-col justify-between h-[calc(100%-192px)]">
          <div>
            <p className="text-xs uppercase text-gray-500 mb-1">
              {item.tema} • {item.data}
            </p>
            <h3 className="text-xl font-semibold mb-2 leading-tight">{item.titulo}</h3>
            <p className="text-gray-400 mb-3 text-sm line-clamp-3">{item.texto}</p>
          </div>

          <p className="text-sm text-gray-500 flex items-center gap-2">
            <User size={14} /> {item.autor}
          </p>
        </div>
      </Link>
    );
  }

  // Layout notícia comum: card compacto, uniforme (para grade)
  return (
    <Link
      to={`/jornal/${item.id}`}
      className="group block bg-zinc-900/60 border border-zinc-800 rounded-xl overflow-hidden hover:bg-zinc-800/70 transition h-full"
    >
      <div className="h-44 md:h-40 overflow-hidden">
        <img
          src={item.imagem}
          alt={item.titulo}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col justify-between h-[calc(100%-176px)]">
        <div>
          <p className="text-xs uppercase text-gray-500 mb-1">
            {item.tema} • {item.data}
          </p>
          <h4 className="text-lg font-semibold mb-2 leading-tight">{item.titulo}</h4>
          <p className="text-gray-400 text-sm mb-3 line-clamp-3">{item.texto}</p>
        </div>

        <p className="text-sm text-gray-500 flex items-center gap-2">
          <User size={14} /> {item.autor}
        </p>
      </div>
    </Link>
  );
}
