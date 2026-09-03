import { useState, useEffect } from "react";
import {
  LayoutDashboard, Network, Waypoints, AlertTriangle,
  Brain, Settings, Signal, Menu, X,
} from "lucide-react";
import { C } from "../../theme.js";

const NAV = [
  { key: "accueil",    icon: LayoutDashboard, label: "Vue d'ensemble" },
  { key: "reseau",     icon: Network,         label: "Réseau" },
  { key: "topologie",  icon: Waypoints,       label: "Topologie" },
  { key: "alarmes",    icon: AlertTriangle,   label: "Alarmes" },
  { key: "previsions", icon: Brain,           label: "Prévisions IA" },
  { key: "parametres", icon: Settings,        label: "Paramètres" },
];

/* ─── shared nav item ──────────────────────────────────────────── */
function NavItem({ n, active, onClick, compact = false }) {
  const Icon = n.icon;
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 rounded-[10px] cursor-pointer transition-colors hover:bg-panel2"
      style={{
        padding: compact ? "10px 8px" : "10px 12px",
        justifyContent: compact ? "center" : "flex-start",
        color:      active ? C.text  : C.mute,
        background: active ? "#182A44" : "transparent",
        borderLeft: compact
          ? "none"
          : active ? `2px solid ${C.green}` : "2px solid transparent",
        borderBottom: compact
          ? active ? `2px solid ${C.green}` : "2px solid transparent"
          : "none",
      }}
      title={compact ? n.label : undefined}
    >
      <Icon size={18} color={active ? C.green : C.mute} />
      {!compact && (
        <span className="text-[13.5px] whitespace-nowrap">{n.label}</span>
      )}
    </div>
  );
}

/* ─── status badge ─────────────────────────────────────────────── */
function StatusBadge({ compact = false }) {
  if (compact) {
    return (
      <div className="flex items-center gap-1 px-2 py-1 bg-panel2 border border-line rounded-lg">
        <Signal size={12} color={C.green} />
        <span className="font-mono text-xs font-bold" style={{ color: C.text }}>
          98.7%
        </span>
      </div>
    );
  }
  return (
    <div className="mt-auto bg-panel2 border border-line rounded-xl p-3">
      <div className="flex items-center gap-2">
        <Signal size={15} color={C.green} />
        <span className="text-xs text-mute">Réseau opérationnel</span>
      </div>
      <div className="font-mono text-[22px] font-bold mt-1 text-ttext">
        98.7<span className="text-xs text-mute"> % OK</span>
      </div>
    </div>
  );
}

/* ─── main component ───────────────────────────────────────────── */
export default function Sidebar({ page, setPage }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // close drawer on route change
  useEffect(() => { setDrawerOpen(false); }, [page]);

  // close drawer on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") setDrawerOpen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // prevent body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  return (
    <>
      {/* ── DESKTOP sidebar (≥ md) ─────────────────────────────── */}
      <aside
        className="hidden md:flex w-[232px] min-h-screen bg-panel border-r border-line
                   flex-col p-[18px] sticky top-0"
      >
        {/* logo */}
        <div className="flex justify-center mb-[26px]">
          <img
            src="/tt.png"
            alt="Tunisie Telecom"
            style={{ width: 170, height: "auto", objectFit: "contain" }}
          />
        </div>

        {/* nav */}
        <nav className="flex flex-col gap-1">
          {NAV.map((n) => (
            <NavItem
              key={n.key}
              n={n}
              active={n.key === page}
              onClick={() => setPage(n.key)}
            />
          ))}
        </nav>

        <StatusBadge />
      </aside>

      {/* ── MOBILE top bar (< md) ──────────────────────────────── */}
      <header
        className="md:hidden flex items-center justify-between px-4 h-14
                   bg-panel border-b border-line sticky top-0 z-40"
      >
        {/* logo */}
        <img
          src="/tt.png"
          alt="Tunisie Telecom"
          style={{ height: 32, width: "auto", objectFit: "contain" }}
        />

        <div className="flex items-center gap-3">
          <StatusBadge compact />

          {/* hamburger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded-lg hover:bg-panel2 transition-colors"
            aria-label="Ouvrir le menu"
          >
            <Menu size={20} color={C.text} />
          </button>
        </div>
      </header>

      {/* ── MOBILE drawer overlay ──────────────────────────────── */}
      {drawerOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />

          {/* panel */}
          <div
            className="relative z-10 flex flex-col w-[260px] min-h-full
                       bg-panel border-r border-line p-5"
          >
            {/* close button */}
            <div className="flex items-center justify-between mb-6">
              <img
                src="/tt.png"
                alt="Tunisie Telecom"
                style={{ height: 36, width: "auto", objectFit: "contain" }}
              />
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-lg hover:bg-panel2 transition-colors"
                aria-label="Fermer le menu"
              >
                <X size={20} color={C.mute} />
              </button>
            </div>

            {/* nav */}
            <nav className="flex flex-col gap-1">
              {NAV.map((n) => (
                <NavItem
                  key={n.key}
                  n={n}
                  active={n.key === page}
                  onClick={() => setPage(n.key)}
                />
              ))}
            </nav>

            <div className="mt-auto pt-4">
              <StatusBadge />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
