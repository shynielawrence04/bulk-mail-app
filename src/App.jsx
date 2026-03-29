import { Routes, Route, Link, useLocation } from "react-router-dom";
import BulkMailPage from "./pages/BulkMailPage";
import HistoryPage from "./pages/HistoryPage";

function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-logo">✉</div>
          <div>
            <h1 className="brand-title">Mail Center</h1>
            <p className="brand-subtitle">Email Dashboard</p>
          </div>
        </div>

        <nav className="nav-links">
          <Link
            to="/"
            className={location.pathname === "/" ? "nav-link active" : "nav-link"}
          >
            Compose
          </Link>
          <Link
            to="/history"
            className={location.pathname === "/history" ? "nav-link active" : "nav-link"}
          >
            Sent
          </Link>
        </nav>
      </header>

      <main className="main-layout">
        <aside className="side-panel">
          <div className="side-card">
            <p className="side-label">Mailbox</p>
            <h2>Email Workspace</h2>
            <p>
              Compose messages, send to multiple recipients, and review sent
              history from one place.
            </p>
          </div>

          <div className="stats-grid">
            <div className="mini-stat">
              <span>Folder</span>
              <strong>Compose</strong>
            </div>
            <div className="mini-stat">
              <span>Delivery</span>
              <strong>SMTP</strong>
            </div>
            <div className="mini-stat">
              <span>Status</span>
              <strong>Online</strong>
            </div>
            <div className="mini-stat">
              <span>Records</span>
              <strong>Saved</strong>
            </div>
          </div>
        </aside>

        <section className="content-panel">
          <Routes>
            <Route path="/" element={<BulkMailPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </section>
      </main>
    </div>
  );
}

export default App;