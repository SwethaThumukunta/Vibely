import { Link } from "react-router-dom";

export function Playlist() {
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
        <p className="eyebrow">SAVED FOR YOU</p>
        <h1>My Playlist</h1>
      </section>
    </main>
  );
}
