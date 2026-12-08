import { lazy, Suspense } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import SearchPage from "../pages/SearchPage";
import Icon, { type IconName } from "../components/Icon";

const ProfilePage = lazy(() => import("../pages/ProfilePage"));
const ComparePage = lazy(() => import("../pages/ComparePage"));
const ChatPage = lazy(() => import("../pages/ChatPage"));
const TeamPage = lazy(() => import("../pages/TeamPage"));
const CompetitionPage = lazy(() => import("../pages/CompetitionPage"));

const NAV: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: "/", label: "Search", icon: "search", end: true },
  { to: "/compare", label: "Compare", icon: "scale" },
  { to: "/chat", label: "Ask PitchIQ", icon: "chat" },
];

function Nav() {
  const link = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive ? "bg-pitch-accent text-pitch-bg2" : "text-pitch-sub hover:text-white hover:bg-pitch-card2"
    }`;
  return (
    <header className="border-b-2 border-white/80 sticky top-0 z-20 bg-pitch-bg">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-1">
        <NavLink to="/" className="flex items-center gap-2 mr-3 group" aria-label="PitchIQ home">
          <span className="display text-white text-lg">PitchIQ</span>
        </NavLink>
        <nav className="flex items-center gap-1">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} aria-label={n.label} end={n.end} className={link}>
              <Icon name={n.icon} size={16} /> <span className="hidden sm:inline">{n.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Suspense fallback={<div className="skeleton h-40" />}>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/player/:id" element={<ProfilePage />} />
          <Route path="/team/:id" element={<TeamPage />} />
          <Route path="/competition/:name" element={<CompetitionPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="*" element={
            <div className="text-center py-16 text-pitch-sub">
              <h1 className="display text-4xl sm:text-5xl text-white mb-2">Offside. This page doesn't exist.</h1>
              <Link to="/" className="text-pitch-accent">Back to search</Link>
            </div>
          } />
        </Routes>
        </Suspense>
      </main>
    </div>
  );
}
