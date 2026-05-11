const AnimeCard = ({anime, onWatch}) => {
    return (
        <div className="card">
          <div className="card-image">
            <img src={anime.image} alt={anime.title} />
          </div>
          <div className="card-content">
            <h2>{anime.title}</h2>
            <p>Created By:<strong>{anime.createdBy}</strong></p>
            <p>Status:<strong>{anime.status}</strong></p>
            <p>Season:<strong>{anime.season}</strong></p>
            <button onClick={() => onWatch(anime)}>Watch</button>
          </div>
        </div>
    )
}
export default AnimeCard