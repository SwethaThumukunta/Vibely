import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout(): void {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <main className="app-page">
      <header className="app-header">
        <Link className="brand" to="/home">vibely<span>.</span></Link>
        <nav className="app-nav" aria-label="Main navigation">
          <Link to="/home">Home</Link>
          <Link to="/music">Music</Link>
          <Link to="/playlist">Playlist</Link>
          <Link to="/profile">Profile</Link>
        </nav>
        <button className="secondary-button" type="button" onClick={handleLogout}>Log out</button>
      </header>
      <section className="app-content">
        <p className="eyebrow">YOUR SPACE</p>
        <h1>Welcome to Vibely, {user?.name}!</h1>
        <p className="profile-email">{user?.email}</p>
        <p className="app-description">Discover music and share what you love.</p>
      </section>
    </main>
  );
}
