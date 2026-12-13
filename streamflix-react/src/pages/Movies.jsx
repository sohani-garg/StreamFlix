import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import MovieCard from '../components/MovieCard.jsx';
import { movieSections } from '../data.js';

export default function Movies() {
  const [search,setSearch]=useState(''); const navigate=useNavigate(); const query=search.trim().toLowerCase();
  const filtered=useMemo(()=>movieSections.map(s=>({...s,items:s.items.filter(m=>!query||`${m.title} ${m.details}`.toLowerCase().includes(query))})).filter(s=>s.items.length),[query]);
  const count=filtered.reduce((n,s)=>n+s.items.length,0);
  return <div className="movies-page"><Navbar searchValue={search} onSearch={setSearch} placeholder="Search movies..."/>
    <section className="movies-hero"><div className="movies-hero-content"><div className="hero-number">#1 Movie Today</div><h1>THE LAST MISSION</h1><div className="hero-meta"><span>2026</span><span>•</span><span>Action</span><span>•</span><span>2h 12m</span><span>•</span><span>16+</span></div><p className="hero-description">A highly trained operative is sent on a dangerous mission deep inside enemy territory. With time running out, he must complete the mission before everything falls apart.</p><button className="play-btn" onClick={()=>navigate('/watch')}>▶ Play Now</button><button className="more-btn" onClick={()=>window.alert('The Last Mission - 2026, Action, 2h 12m')}>ⓘ More Info</button></div></section>
    <p className="search-status">{query ? `${count} ${count===1?'movie':'movies'} found.` : 'Showing all movies.'}</p>{count===0&&<p className="no-results">No movies found. Try another title or genre.</p>}
    {filtered.map(s=><section className="movies-section" key={s.title}><div className="section-heading"><h2>{s.title}</h2><button className="see-all" onClick={()=>setSearch('')}>See All ›</button></div><div className="movie-row">{s.items.map(item=><MovieCard key={item.id} item={item}/>)}</div></section>)}
    <Footer/>
  </div>;
}
