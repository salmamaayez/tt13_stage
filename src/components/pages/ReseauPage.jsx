import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import entites from "../../data/entites.json";
import { C } from "../../theme.js";

const TYPES = ["tout", "site", "pop", "agence"];

export default function ReseauPage() {
  const [recherche, setRecherche] = useState("");
  const [type, setType] = useState("tout");

  const filtres = useMemo(() => {
    return entites.filter((e) => {
      const matchType = type === "tout" || e.type === type;
      const matchTexte =
        recherche === "" ||
        e.entite.toLowerCase().includes(recherche.toLowerCase()) ||
        e.region.toLowerCase().includes(recherche.toLowerCase());
      return matchType && matchTexte;
    });
  }, [recherche, type]);

  return (
    <div className="p-5">
      <h2 className="text-ttext text-xl font-semibold mb-1">
        Inventaire du réseau
      </h2>
      <p className="text-mute text-sm mb-4">
        {filtres.length} entité(s) sur {entites.length} au total.
      </p>

      {/* Barre de filtres */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2 bg-panel2 border border-line rounded-xl px-3 py-2 flex-1 min-w-[200px]">
          <Search size={15} color={C.mute} />
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher un site ou une région..."
            className="bg-transparent outline-none text-ttext text-sm w-full placeholder:text-mute"
          />
        </div>

        <div className="flex gap-1 bg-panel2 border border-line rounded-xl p-1">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className="px-3 py-1.5 rounded-lg text-xs capitalize transition-colors"
              style={{
                background: type === t ? C.green + "22" : "transparent",
                color: type === t ? C.green : C.mute,
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Tableau */}
      <div className="rounded-2xl border border-line bg-panel overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-panel2 text-mute text-left">
              <th className="px-4 py-3 font-medium">Entité</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Région</th>
              <th className="px-4 py-3 font-medium">Agrégation</th>
              <th className="px-4 py-3 font-medium">BNG</th>
            </tr>
          </thead>
          <tbody>
            {filtres.map((e, i) => (
              <tr
                key={i}
                className="border-t border-line hover:bg-panel2 transition-colors"
              >
                <td className="px-4 py-3 text-ttext font-mono">{e.entite}</td>
                <td className="px-4 py-3 text-mute capitalize">{e.type}</td>
                <td className="px-4 py-3 text-ttext">{e.region}</td>
                <td className="px-4 py-3 text-mute font-mono">{e.agg || "—"}</td>
                <td className="px-4 py-3 text-mute font-mono">{e.bng || "—"}</td>
              </tr>
            ))}
            {filtres.length === 0 && (
              <tr>
                <td colSpan="5" className="px-4 py-6 text-center text-mute">
                  Aucune entité ne correspond à ce filtre.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}