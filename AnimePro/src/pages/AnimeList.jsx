import AnimeCard from "../components/AnimeCard";

const AnimeList = () => {
  const animeList = [
    {
      id: 1,
      title: "Dragon Ball Super",
      createdBy: "Akira Toriyama",
      status: "Completed",
      season: "Season 1",
      image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81"
    },
    {
      id: 2,
      title: "One Piece",
      createdBy: "Eiichiro Oda",
      status: "Airing",
      season: "Season 20",
      image: "https://images.unsplash.com/photo-1541560052-77ec1bbc09f7"
    },
    {
      id: 3,
      title: "Gachiakuta",
      createdBy: "Kei Urana",
      status: "Airing",
      season: "Season 1",
      image: "https://images.unsplash.com/photo-1588497859490-85d1c17db96d"
    },
    {
      id: 4,
      title: "Naruto Shippuden",
      createdBy: "Masashi Kishimoto",
      status: "Completed",
      season: "Final Season",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    },
    {
      id: 5,
      title: "Attack on Titan",
      createdBy: "Hajime Isayama",
      status: "Completed",
      season: "Final Season",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
    },
    {
      id: 6,
      title: "Jujutsu Kaisen",
      createdBy: "Gege Akutami",
      status: "Airing",
      season: "Season 2",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
    },
    {
      id: 7,
      title: "Demon Slayer",
      createdBy: "Koyoharu Gotouge",
      status: "Airing",
      season: "Season 3",
      image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b"
    },
    {
      id: 8,
      title: "My Hero Academia",
      createdBy: "Kohei Horikoshi",
      status: "Airing",
      season: "Season 6",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
    },
    {
      id: 9,
      title: "Tokyo Revengers",
      createdBy: "Ken Wakui",
      status: "Airing",
      season: "Season 2",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
    },
    {
      id: 10,
      title: "Chainsaw Man",
      createdBy: "Tatsuki Fujimoto",
      status: "Completed",
      season: "Season 1",
      image: "https://images.unsplash.com/photo-1541560052-77ec1bbc09f7"
    },
    {
      id: 11,
      title: "Bleach: Thousand-Year Blood War",
      createdBy: "Tite Kubo",
      status: "Airing",
      season: "Final Arc",
      image: "https://images.unsplash.com/photo-1588497859490-85d1c17db96d"
    },
    {
      id: 12,
      title: "Solo Leveling",
      createdBy: "Chugong",
      status: "Airing",
      season: "Season 1",
      image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81"
    }
  ];

  const handleWatch = (anime) => {
    console.log("Watching:", anime.title);
  };

  return (
    <div>
      <h1>Anime Collection</h1>

      <div className="card-container">
        {animeList.map((map) => (
          <AnimeCard
            key={map.id}
            anime={map}
            onWatch={handleWatch}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimeList;