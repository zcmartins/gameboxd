import React from "react";
import { Heart, Star, MessageSquare } from "lucide-react";

export default function GameCard({ game }) {
  return (
    <div className="relative w-64 flex-shrink-0 group cursor-pointer">
      {/* Capa do jogo */}
      <img
        src={game.cover}
        alt={game.title}
        className="w-full h-96 object-cover rounded-none transition-transform duration-300 group-hover:scale-105"
      />

      {/* Overlay para escurecer a imagem */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all"></div>

      {/* Texto */}
      <div className="absolute bottom-0 p-4 text-white">
        <h2 className="text-xl font-bold">{game.title}</h2>
        <p className="text-sm opacity-80">{game.subtitle}</p>

        {/* Estatísticas visíveis no hover */}
        <div className="mt-2 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
          <div className="flex items-center gap-1">
            <Heart size={16} className="text-red-500" /> {game.stats.likes}
          </div>
          <div className="flex items-center gap-1">
            <Star size={16} className="text-yellow-400" /> {game.stats.lists}
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare size={16} className="text-blue-400" /> {game.stats.played}
          </div>
        </div>
      </div>
    </div>
  );
}
