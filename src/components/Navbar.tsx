
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">My Blog</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
      </div>
    </nav>
  );
}
