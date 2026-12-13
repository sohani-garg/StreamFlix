import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import MovieCard from '../components/MovieCard.jsx';
import { homeSections } from '../data.js';

const continueWatching = [
  {title:'The Escape',time:'48 min left',progress:65,image:'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=600&q=80'},
  {title:'Family Vacation',time:'1h 05m left',progress:40,image:'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=600&q=80'},
  {title:'Desert Storm',time:'25 min left',progress:82,image:'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=600&q=80'}
];
const genres = ['Action','Adventure','Comedy','Drama','Mystery','Romance','Sci-Fi','Thriller','Documentary','Fantasy'];

export default function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const query = search.trim().toLowerCase();
  const filtered = useMemo(() => homeSections.map(s=>({...s,items:s.items.filter(m=>!query || `${m.title} ${m.details}`.toLowerCase().includes(query))})).filter(s=>s.items.length),[query]);
  const count = filtered.reduce((n,s)=>n+s.items.length,0);
  return <div className="home-page">
    <Navbar searchValue={search} onSearch={setSearch} placeholder="Search movies, series..." />
    <section className="home-hero"><div className="home-hero-content">
      <h1 className="home-hero-title">Midnight Stories</h1>
      <div className="hero-meta"><span>2026</span><span>16+</span><span>2h 18m</span><span>Thriller</span></div>
      <p className="hero-description">A mysterious journey begins when a group of strangers discover a secret hidden beneath the city. Their search leads them into a world where nothing is what it seems.</p>
      <button className="play-btn" onClick={()=>navigate('/watch')}>▶ Play</button><button className="info-btn" onClick={()=>window.alert('Midnight Stories - 2026, Thriller, 2h 18m')}>ⓘ More Info</button>
    </div></section>
    <div className="home-search"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search movies, series..." /><button onClick={()=>document.getElementById('home-results')?.scrollIntoView({behavior:'smooth'})}>Search</button></div>
    <p className="search-status" id="home-results" aria-live="polite">{query ? `${count} titles found.` : 'Showing all movies.'}</p>
    {count===0 && <p className="no-results">No movies found. Try another movie name.</p>}
    {filtered.map(section=><section className="home-section" key={section.title}><h2>{section.title}</h2><div className="movie-row">{section.items.map(item=><MovieCard key={item.id} item={item}/>)}</div></section>)}
    {!query && <>
      <section className="home-section"><h2>Continue Watching</h2><div className="movie-row">{continueWatching.map(item=><article className="continue-card" key={item.title}><img src={item.image} alt={item.title}/><div className="continue-info"><h3>{item.title}</h3><div className="progress"><div className="progress-bar" style={{width:`${item.progress}%`}}/></div><p className="time">{item.time}</p></div></article>)}</div></section>
      <section className="home-section"><h2>Browse by Genre</h2><div className="genre-container">{genres.map(g=><button key={g} className="genre" onClick={()=>setSearch(g)}>{g}</button>)}</div></section>
    </>}
    <Footer/>
  </div>;
}
