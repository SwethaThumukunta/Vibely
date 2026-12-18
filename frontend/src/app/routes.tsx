import { Navigate, Route, Routes } from "react-router-dom";

function HomePlaceholder() {
  return (
    <main className="vibely-placeholder">
      <div className="vibely-card">
        <h1>Vibely</h1>
        <p className="vibely-subtitle">Social Music Experience</p>
        <p className="vibely-status">Coming soon...</p>
      </div>
    </main>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePlaceholder />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
