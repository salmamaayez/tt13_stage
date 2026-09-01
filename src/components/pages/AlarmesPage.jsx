import { useState, useMemo } from "react";
import { Search, AlertTriangle } from "lucide-react";
import ia from "../../data/ia_data.json";
import { C } from "../../theme.js";

const SEVERITES = ["toutes", "Critique", "Majeure", "Mineure"];

export default function AlarmesPage() {
  const [recherche, setRecherche] = useState("");
  const [severite, setSeverite] = useState("toutes");

  const anomalies = ia.anomalies || [];

  const filtrees = useMemo(() => {
    return anomalies.filter((a) => {
      const matchSev = severite === "toutes" || a.sev === severite;
      const texte = `${a.site} ${a.domaine} ${a.msg}`.toLowerCase();
      const matchTexte = recherche === "" || texte.includes(recherche.toLowerCase());
      return matchSev && matchTexte;
    });
  }, [anomalies, recherche, severite]);

  const compte = (sev) =>
    sev === "toutes" ? anomalies.length : anomalies.filter((a) => a.sev === sev).length;

  return (
    <div className="p-5">
      <div className="flex items-center gap-2 mb-1">
        <AlertTriangle size={20} color={C.coral} />
        <h2 className="text-ttext text-xl font-semibold">Journal des alarmes</h2>
      </div>
      <p className="text-mute text-sm mb-4">
        {filtrees.length} anomalie(s) affichée(s) sur {anomalies.length} au total.
      </p>

      {/* Filtres */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2 bg-panel2 border border-line rounded-xl px-3 py-2 flex-1 min-w-[220px]">
          <Search size={15} color={C.mute} />
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher un site, un domaine, un message..."
            className="bg-transparent outline-none text-ttext text-sm w-full placeholder:text-mute"
          />
        </div>

        <div className="flex gap-1 bg-panel2 border border-line rounded-xl p-1">
          {SEVERITES.map((s) => (
            <button
              key={s}
              onClick={() => setSeverite(s)}
              className="px-3 py-1.5 rounded-lg text-xs capitalize transition-colors flex items-center gap-1.5"
              style={{
                background: severite === s ? C.green + "22" : "transparent",
                color: severite === s ? C.green : C.mute,
              }}
            >
              {s === "toutes" ? "Toutes" : s}
              <span className="opacity-60">({compte(s)})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Liste des alarmes */}
      <div className="flex flex-col gap-2">
        {filtrees.map((a, i) => (
          <div
            key={i}
            className="flex items-start gap-3 bg-panel border border-line rounded-2xl px-4 py-3 hover:bg-panel2 transition-colors"
          >
            <span
              className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
              style={{ background: a.color }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-[12px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: a.color + "22", color: a.color }}
                >
                  {a.sev}
                </span>
                <span className="text-mute text-xs">{a.domaine}</span>
                <span className="text-mute text-xs">·</span>
                <span className="text-mute text-xs">{a.time}</span>
              </div>
              <div className="text-ttext text-sm mt-1">{a.msg}</div>
              <div className="text-mute text-xs mt-0.5 font-mono">{a.site}</div>
            </div>
          </div>
        ))}

        {filtrees.length === 0 && (
          <div className="text-center text-mute py-10 bg-panel border border-line rounded-2xl">
            Aucune alarme ne correspond à ce filtre.
          </div>
        )}
      </div>
    </div>
  );
}