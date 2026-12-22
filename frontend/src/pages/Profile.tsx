import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Profile() {
  const { user } = useAuth();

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
      </header>
      <section className="app-content">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h1>Profile</h1>
        <dl className="profile-details">
          <div><dt>Name</dt><dd>{user?.name}</dd></div>
          <div><dt>Email</dt><dd>{user?.email}</dd></div>
        </dl>
      </section>
    </main>
  );
}
