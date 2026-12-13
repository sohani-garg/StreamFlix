import { NavLink, useNavigate } from 'react-router-dom';

export default function Navbar({ searchValue, onSearch, placeholder = 'Search...' }) {
  const navigate = useNavigate();
  function logout() {
    sessionStorage.removeItem('isLoggedIn');
    navigate('/login', { replace: true });
  }
  return (
    <nav className="navbar">
      <NavLink to="/home" className="logo">STREAMFLIX</NavLink>
      <ul className="nav-links">
        <li><NavLink to="/home">Home</NavLink></li>
        <li><NavLink to="/movies">Movies</NavLink></li>
        <li><NavLink to="/series">Series</NavLink></li>
        <li><NavLink to="/mylist">My List</NavLink></li>
      </ul>
      <div className="nav-right">
        {onSearch && <input className="search-small" type="text" value={searchValue} onChange={e => onSearch(e.target.value)} placeholder={placeholder} aria-label={placeholder} />}
        <button className="login-btn" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
