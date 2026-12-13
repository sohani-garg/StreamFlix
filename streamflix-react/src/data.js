export const homeSections = [
  { title: 'Trending Now', items: [
    ['Neon Nights','2026 • Thriller','9.1','https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=500&q=80'],
    ['Wild Horizon','2026 • Adventure','8.8','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=80'],
    ['Lost Paradise','2025 • Drama','8.6','https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=500&q=80'],
    ['Into Darkness','2026 • Mystery','9.0','https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=500&q=80'],
    ['Frozen Peak','2025 • Adventure','8.5','https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=80']
  ]},
  { title: 'Popular on StreamFlix', items: [
    ['Happy Days','2026 • Comedy','8.4','https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=500&q=80'],
    ['Best Friends','2025 • Comedy','8.7','https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=80'],
    ['Together','2026 • Drama','8.9','https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&q=80'],
    ['Good Times','2025 • Comedy','8.2','https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=500&q=80'],
    ['The Festival','2026 • Music','8.5','https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80']
  ]},
  { title: 'New Releases', items: [
    ['Mountain Story','2026 • Drama','8.8','https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=500&q=80'],
    ['Wild Land','2026 • Adventure','8.6','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=80'],
    ['Golden Hour','2026 • Romance','8.3','https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=80'],
    ['Into The Wild','2026 • Adventure','8.9','https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80'],
    ['The Unknown','2026 • Mystery','9.0','https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80']
  ]}
].map(section => ({...section, items: section.items.map((x,i) => ({id: `${section.title}-${i}`, title:x[0], details:x[1], rating:x[2], image:x[3]}))}));

export const movieSections = [
  { title: 'Trending Movies', items: [
    ['Desert Planet','2026 • Sci-Fi','8.8','https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=500&q=85'],
    ['The Professor','2025 • Drama','8.9','https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=500&q=85'],
    ['Shadow Agent','2026 • Action','8.7','https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=85'],
    ['Neon City','2026 • Thriller','8.6','https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=85'],
    ['The Journey','2025 • Adventure','8.5','https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=85'],
    ['Final Night','2026 • Mystery','8.4','https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=85']
  ]},
  { title: 'Popular Movies', items: [
    ['Beyond Space','2025 • Sci-Fi','8.6','https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=85'],
    ['Frozen Earth','2025 • Adventure','8.3','https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=85'],
    ['Wild Fire','2026 • Action','8.1','https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=500&q=85'],
    ['Red Horizon','2026 • Thriller','8.7','https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=500&q=85'],
    ['Into The Wild','2025 • Adventure','8.8','https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=85'],
    ['Golden Hour','2026 • Drama','8.2','https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=85']
  ]},
  { title: 'New Releases', items: [
    ['The Summit','2026 • Adventure','8.9','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85'],
    ['Unknown Lands','2026 • Mystery','8.5','https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=500&q=85'],
    ['Storm','2026 • Action','8.4','https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=500&q=85'],
    ['The Last Road','2026 • Drama','8.6','https://images.unsplash.com/photo-1520637836862-4d197d17c92a?auto=format&fit=crop&w=500&q=85'],
    ['Hidden Valley','2026 • Mystery','8.7','https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=500&q=85'],
    ['Mountain Storm','2026 • Thriller','8.3','https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=85']
  ]}
].map(section => ({...section, items: section.items.map((x,i) => ({id:`${section.title}-${i}`, title:x[0], details:x[1], rating:x[2], image:x[3]}))}));

export const seriesSections = [
  {title:'Popular Series', items:[
    ['Lost Kingdom','4 Seasons • Fantasy','8.8','https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=500&q=85'],
    ['Forest Secrets','3 Seasons • Mystery','9.0','https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=500&q=85'],
    ['Edge of Earth','2 Seasons • Adventure','8.7','https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=85'],
    ['Hidden Valley','3 Seasons • Thriller','8.9','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85'],
    ['Frozen World','2 Seasons • Drama','8.5','https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=85'],
    ['The Waterfall','4 Seasons • Fantasy','8.6','https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=500&q=85']
  ]},
  {title:'New Series', items:[
    ['Wild Trails','2026 • Adventure','8.7','https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=500&q=85'],
    ['Secret Forest','2026 • Mystery','8.9','https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=500&q=85'],
    ['Green World','2026 • Documentary','8.5','https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=500&q=85'],
    ['Golden Days','2026 • Drama','8.4','https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=85'],
    ['Mountain Life','2026 • Family','8.2','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85'],
    ['Open Roads','2026 • Adventure','8.6','https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=500&q=85']
  ]}
].map(section => ({...section, items:section.items.map((x,i)=>({id:`${section.title}-${i}`,title:x[0],details:x[1],rating:x[2],image:x[3]}))}));

export const topSeries = [
  ['Code Breakers','4 Seasons • Thriller','9.2','https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=85'],
  ['Northern Lights','2 Seasons • Drama','9.0','https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=500&q=85'],
  ['Wild Territory','3 Seasons • Adventure','8.9','https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=500&q=85'],
  ['The Valley','5 Seasons • Mystery','8.8','https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=85'],
  ['Dark Forest','2 Seasons • Thriller','8.6','https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=500&q=85']
].map((x,i)=>({id:`top-${i}`,title:x[0],details:x[1],rating:x[2],image:x[3]}));

export const myListInitial = [
  ['Ocean Deep','Movies','2026 • Adventure','8.5','https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=500&q=85'],
  ['Storm','Movies','2026 • Action','8.2','https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=500&q=85'],
  ['Secret Forest','Series','2026 • Mystery','8.8','https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=500&q=85'],
  ['The Waterfall','Series','2025 • Fantasy','8.6','https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=500&q=85'],
  ['Dark Forest','Movies','2026 • Thriller','8.1','https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=500&q=85'],
  ['Lost Kingdom','Series','2026 • Fantasy','8.7','https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=85'],
  ['Green World','Series','2026 • Documentary','8.5','https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=500&q=85'],
  ['Forest Secrets','Series','2025 • Mystery','8.7','https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=500&q=85'],
  ['Open Roads','Movies','2026 • Adventure','8.6','https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=500&q=85'],
  ['Frozen World','Series','2025 • Drama','8.3','https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=85'],
  ['Wild Territory','Series','2026 • Adventure','8.9','https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=500&q=85'],
  ['Golden Days','Series','2026 • Drama','8.4','https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=85']
].map((x,i)=>({id:`saved-${i}`,title:x[0],type:x[1],details:x[2],rating:x[3],image:x[4],recent:x[2].includes('2026')}));
