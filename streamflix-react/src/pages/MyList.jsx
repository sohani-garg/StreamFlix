import { useMemo, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import MovieCard from '../components/MovieCard.jsx';
import { myListInitial } from '../data.js';
export default function MyList(){
 const [items,setItems]=useState(myListInitial);const [filter,setFilter]=useState('all');const [search,setSearch]=useState('');const q=search.trim().toLowerCase();
 const visible=useMemo(()=>items.filter(item=>{const byType=filter==='all'||(filter==='recent'?item.recent:item.type===filter);const byText=!q||`${item.title} ${item.details} ${item.type}`.toLowerCase().includes(q);return byType&&byText;}),[items,filter,q]);
 const remove=id=>setItems(old=>old.filter(item=>item.id!==id));
 const filters=[['all','All'],['Movies','Movies'],['Series','Series'],['recent','Recently Added']];
 return <div className="mylist-page"><Navbar searchValue={search} onSearch={setSearch} placeholder="Search your list..."/>
  <section className="mylist-header"><h1>My List</h1><p>Your favorite movies and series, all in one place.</p></section>
  <div className="filters">{filters.map(([key,label])=><button key={key} className={`filter-btn ${filter===key?'active':''}`} onClick={()=>setFilter(key)}>{label}</button>)}</div>
  <section className="list-section"><div className="list-heading"><h2>My Collection</h2><span className="list-count">{visible.length} {visible.length===1?'Title':'Titles'}</span></div><p className="list-search-status">{q?`${visible.length} matching titles.`:'Showing all titles.'}</p>
   {visible.length>0?<div className="movie-grid">{visible.map(item=><MovieCard key={item.id} item={item} onRemove={remove} watchLink/>)}</div>:<div className="empty-message"><h2>{items.length===0?'Your list is empty':'No matching titles found'}</h2><p>{items.length===0?'Add movies and series to see them here.':'Try another search or select a different filter.'}</p><button className="browse-btn" onClick={()=>{setFilter('all');setSearch('');}}>Browse My List</button></div>}
  </section><Footer/>
 </div>;
}
