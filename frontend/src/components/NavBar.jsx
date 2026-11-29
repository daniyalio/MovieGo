import { Link } from "react-router-dom";
import "../css/Navbar.css";

export default function NavBar() {
  return <nav className="navbar"><div className="navbar-brand"><Link to="/">MovieGo</Link></div><div className="navbar-links"><Link to="/" className="nav-link">Discover</Link><Link to="/favorites" className="nav-link">My watchlist</Link></div></nav>;
}

