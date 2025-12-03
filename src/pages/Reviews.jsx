import { useState } from "react";
import { Star } from "lucide-react";

export default function Reviews() {
  const [reviews] = useState([
    {
      id: 1,
      user: {
        name: "Lucas Andrade",
        photo: "https://randomuser.me/api/portraits/men/12.jpg",
      },
      game: {
        title: "Cyberpunk 2077",
        image:
          "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",
        year: 2020,
        genre: "RPG de Ação",
      },
      rating: 4,
      text: "Um dos jogos mais imersivos que já joguei. A cidade é viva e a narrativa me prendeu do início ao fim. Ainda tem alguns bugs, mas o universo é incrível!",
    },
    {
      id: 2,
      user: {
        name: "Marina Costa",
        photo: "https://randomuser.me/api/portraits/women/32.jpg",
      },
      game: {
        title: "Elden Ring",
        image:
          "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",
        year: 2022,
        genre: "Ação e Aventura",
      },
      rating: 5,
      text: "Simplesmente uma obra-prima. Mundo aberto deslumbrante, chefes desafiadores e uma trilha sonora épica. Jogo do ano!",
    },
    {
      id: 3,
      user: {
        name: "Pedro Lima",
        photo: "https://randomuser.me/api/portraits/men/55.jpg",
      },
      game: {
        title: "The Witcher 3: Wild Hunt",
        image:
          "https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg",
        year: 2015,
        genre: "RPG",
      },
      rating: 5,
      text: "História profunda, personagens memoráveis e um mundo riquíssimo. Mesmo depois de anos, continua sendo o melhor RPG já feito.",
    },
    {
      id: 4,
      user: {
        name: "Ana Beatriz",
        photo: "https://randomuser.me/api/portraits/women/70.jpg",
      },
      game: {
        title: "Red Dead Redemption 2",
        image:
          "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",
        year: 2018,
        genre: "Ação e Aventura",
      },
      rating: 5,
      text: "Experiência cinematográfica. Cada detalhe é cuidadosamente feito. A história de Arthur Morgan é inesquecível.",
    },
  ]);

  const renderStars = (count) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < count ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}
      />
    ));

  return (
    <div className="bg-gradient-to-b from-zinc-950 to-zinc-900 min-h-screen text-white py-10 px-[18%]">
      <h2 className="text-3xl font-bold text-green-500 mb-8 text-center">
        Novidades dos Amigos
      </h2>

      <div className="flex flex-col space-y-5">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="relative flex flex-col md:flex-wrap lg:flex-nowrap md:flex-row items-center justify-between bg-zinc-800 rounded-2xl p-4 hover:bg-zinc-700 transition"
          >
            {/* Usuário no canto superior direito apenas no modo médio */}
            <div className="hidden md:flex lg:hidden absolute top-3 right-4 items-center">
              <span className="text-gray-300 mr-2 text-sm font-medium">
                {review.user.name}
              </span>
              <img
                src={review.user.photo}
                alt={review.user.name}
                className="w-8 h-8 rounded-full border border-green-500 object-cover"
              />
            </div>

            {/* Esquerda - Imagem e detalhes do jogo */}
            <div className="flex items-start w-full md:w-[45%] mb-3 md:mb-0">
              <img
                src={review.game.image}
                alt={review.game.title}
                className="w-28 h-36 object-cover rounded-lg shadow-md mr-4"
              />
              <div className="flex flex-col items-start">
                <h3 className="text-lg font-bold text-green-400">
                  {review.game.title}
                </h3>
                <div className="flex mt-1 mb-1">{renderStars(review.rating)}</div>
                <p className="text-gray-400 text-sm">
                  <span className="font-medium text-gray-300">Ano:</span>{" "}
                  {review.game.year}
                </p>
                <p className="text-gray-400 text-sm">
                  <span className="font-medium text-gray-300">Gênero:</span>{" "}
                  {review.game.genre}
                </p>
              </div>
            </div>

            {/* Meio - Texto da review */}
            <p className="text-gray-300 text-sm md:text-base md:w-full lg:w-[40%] text-center md:text-left leading-relaxed px-2 lg:ml-6">
              “{review.text}”
            </p>

            {/* Direita - Usuário (visível em telas grandes e pequenas) */}
            <div className="flex items-center mt-3 md:hidden lg:flex w-full md:w-[15%] justify-center md:justify-end">
              <span className="text-gray-300 mr-3 font-medium">
                {review.user.name}
              </span>
              <img
                src={review.user.photo}
                alt={review.user.name}
                className="w-10 h-10 rounded-full border-2 border-green-500 object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
