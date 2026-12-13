export default function MovieCard({ item, onRemove, watchLink = false }) {
  return <article className="movie-card">
    {onRemove && <button className="remove-btn" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.title}`}>×</button>}
    <img src={item.image} alt={item.title} />
    <div className="movie-info">
      <h3>{item.title}</h3>
      <p className="movie-details">{item.details}</p>
      {item.rating && <span className="rating">★ {item.rating}</span>}
      {watchLink && <div><a className="watch-btn" href="/watch">Watch Now</a></div>}
    </div>
  </article>;
}
