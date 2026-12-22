import { Link } from "react-router-dom";

export function Music() {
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
        <p className="eyebrow">DISCOVER</p>
        <h1>Music</h1>
      </section>
    </main>
  );
}
