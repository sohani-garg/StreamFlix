import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import MovieCard from '../components/MovieCard.jsx';
import { seriesSections, topSeries } from '../data.js';
const genres=['Action','Adventure','Comedy','Crime','Drama','Fantasy','Mystery','Sci-Fi','Thriller','Documentary','Family','Romance'];
export default function Series(){
 const [search,setSearch]=useState('');const navigate=useNavigate();const q=search.trim().toLowerCase();
 const filtered=useMemo(()=>seriesSections.map(s=>({...s,items:s.items.filter(m=>!q||`${m.title} ${m.details}`.toLowerCase().includes(q))})).filter(s=>s.items.length),[q]);
 const top=topSeries.filter(m=>!q||`${m.title} ${m.details}`.toLowerCase().includes(q));const count=filtered.reduce((n,s)=>n+s.items.length,0)+top.length;
 return <div className="series-page"><Navbar searchValue={search} onSearch={setSearch} placeholder="Search series..."/>
  <section className="series-hero"><div className="series-hero-content"><div className="series-label">STREAMFLIX ORIGINAL</div><h1>THE HIDDEN CITY</h1><div className="hero-meta"><span>2026</span><span>•</span><span>3 Seasons</span><span>•</span><span>Mystery</span><span>•</span><span>16+</span></div><p className="hero-description">A young detective discovers a mysterious city that appears on no map. As secrets begin to surface, every new discovery brings her closer to the truth.</p><button className="play-btn" onClick={()=>navigate('/watch')}>▶ Play</button><button className="info-btn" onClick={()=>window.alert('The Hidden City - 2026, 3 Seasons, Mystery')}>ⓘ More Info</button></div></section>
  <p className="search-status">{q?`${count} series found.`:'Showing all series.'}</p>{count===0&&<p className="no-results">No series found. Try another title or genre.</p>}
  {top.length>0&&<section className="series-section"><div className="section-heading"><h2>Top 10 Series Today</h2></div><div className="top-row">{top.map((m,i)=><article className="top-card" key={m.id}><div className="top-number">{topSeries.indexOf(m)+1}</div><img src={m.image} alt={m.title}/><div className="top-info"><h3>{m.title}</h3><p>{m.details}</p><span className="rating">★ {m.rating}</span></div></article>)}</div></section>}
  {filtered.map(s=><section className="series-section" key={s.title}><div className="section-heading"><h2>{s.title}</h2><button className="see-all" onClick={()=>setSearch('')}>See All ›</button></div><div className="series-row">{s.items.map(item=><MovieCard key={item.id} item={item}/>)}</div></section>)}
  {!q&&<section className="series-section"><h2 className="section-title">Browse Series by Genre</h2><div className="genre-row">{genres.map(g=><button className="genre-box" key={g} onClick={()=>setSearch(g)}>{g}</button>)}</div></section>}
  <Footer/>
 </div>;
}
