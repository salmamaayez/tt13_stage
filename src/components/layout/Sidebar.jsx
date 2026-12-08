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

/* Élément de navigation.
   variant "rail"  : tablette (icône seule, étiquette en infobulle)
   variant "full"  : desktop + tiroir mobile (icône + texte)
   Cible tactile >= 44 px. */
function NavItem({ n, active, onClick, rail = false }) {
  const Icon = n.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      title={n.label}
      aria-label={n.label}
      aria-current={active ? "page" : undefined}
      className={
        "flex items-center gap-3 rounded-[10px] min-h-[44px] w-full text-left " +
        "transition-colors hover:bg-panel2 focus-visible:outline focus-visible:outline-2 " +
        "focus-visible:outline-ttgreen " +
        (rail ? "justify-center px-2 lg:justify-start lg:px-3" : "justify-start px-3")
      }
      style={{
        color: active ? C.text : C.mute,
        background: active ? "#182A44" : "transparent",
        borderLeft: `2px solid ${active ? C.green : "transparent"}`,
      }}
    >
      <Icon size={20} color={active ? C.green : C.mute} className="shrink-0" />
      <span className={"text-[13.5px] whitespace-nowrap " + (rail ? "hidden lg:inline" : "")}>
        {n.label}
      </span>
    </button>
  );
}

/* Badge d'état : compact (barre mobile), rail (tablette) ou complet */
function StatusBadge({ variant = "full" }) {
  if (variant === "compact") {
    return (
      <div className="flex items-center gap-1 px-2 py-1 bg-panel2 border border-line rounded-lg">
        <Signal size={12} color={C.green} />
        <span className="font-mono text-xs font-bold text-ttext">98.7%</span>
      </div>
    );
  }
  if (variant === "rail") {
    return (
      <>
        {/* tablette : icône + valeur empilées */}
        <div className="lg:hidden flex flex-col items-center gap-0.5 bg-panel2 border border-line
                        rounded-xl py-2" title="Réseau opérationnel : 98.7 %">
          <Signal size={15} color={C.green} />
          <span className="font-mono text-[11px] font-bold text-ttext">98.7%</span>
        </div>
        {/* desktop : carte complète */}
        <div className="hidden lg:block"><StatusBadge /></div>
      </>
    );
  }
  return (
    <div className="bg-panel2 border border-line rounded-xl p-3">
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

export default function Sidebar({ page, setPage }) {
  const [open, setOpen] = useState(false);

  // ferme le tiroir au changement de page
  useEffect(() => { setOpen(false); }, [page]);

  // Échap + fermeture si on passe en largeur tablette/desktop (rotation, redimensionnement)
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = (e) => { if (e.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  // bloque le défilement de la page quand le tiroir est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── TABLETTE (md) = rail d'icônes · DESKTOP (lg+) = menu complet ── */}
      <aside
        className="hidden md:flex shrink-0 flex-col gap-4 w-[72px] lg:w-[232px]
                   h-[100dvh] sticky top-0 overflow-y-auto bg-panel border-r border-line
                   p-3 lg:p-[18px]"
        aria-label="Navigation principale"
      >
        <div className="flex justify-center mb-2 lg:mb-4">
          <img src="/tt.png" alt="Tunisie Telecom"
               className="w-full max-w-[44px] lg:max-w-[170px] h-auto object-contain
                          object-left lg:object-center" />
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map((n) => (
            <NavItem key={n.key} n={n} rail active={n.key === page}
                     onClick={() => setPage(n.key)} />
          ))}
        </nav>

        <div className="mt-auto"><StatusBadge variant="rail" /></div>
      </aside>

      {/* ── MOBILE (< md) : barre supérieure collante ─────────────── */}
      <header
        className="md:hidden sticky top-0 z-40 flex items-center justify-between gap-2
                   h-14 px-4 bg-panel border-b border-line"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <img src="/tt.png" alt="Tunisie Telecom" className="h-8 w-auto object-contain" />
        <div className="flex items-center gap-2">
          <StatusBadge variant="compact" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid place-items-center w-11 h-11 rounded-lg hover:bg-panel2"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
          >
            <Menu size={22} color={C.text} />
          </button>
        </div>
      </header>

      {/* ── MOBILE : tiroir ───────────────────────────────────────── */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 flex" role="dialog"
             aria-modal="true" aria-label="Menu de navigation">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"
               onClick={() => setOpen(false)} />
          <div
            className="relative flex flex-col gap-4 w-[280px] max-w-[85vw] h-[100dvh]
                       overflow-y-auto bg-panel border-r border-line p-5"
            style={{
              paddingTop: "max(1.25rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex items-center justify-between">
              <img src="/tt.png" alt="Tunisie Telecom" className="h-9 w-auto object-contain" />
              <button type="button" onClick={() => setOpen(false)}
                      className="grid place-items-center w-11 h-11 rounded-lg hover:bg-panel2"
                      aria-label="Fermer le menu">
                <X size={22} color={C.mute} />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {NAV.map((n) => (
                <NavItem key={n.key} n={n} active={n.key === page}
                         onClick={() => setPage(n.key)} />
              ))}
            </nav>

            <div className="mt-auto"><StatusBadge /></div>
          </div>
        </div>
      )}
    </>
  );
}
