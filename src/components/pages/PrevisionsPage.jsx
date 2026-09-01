import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Brain, TrendingUp, TrendingDown } from "lucide-react";
import ChartTooltip from "../ui/ChartTooltip.jsx";
import ia from "../../data/ia_data.json";
import { C } from "../../theme.js";

export default function PrevisionsPage() {
  const f = ia.forecast;
  const points = f.points || [];

  // Points futurs uniquement (ceux qui n'ont pas de valeur reelle)
  const futurs = points.filter((p) => p.reel === null && p.prevu !== null);

  // Tendance : comparaison de la derniere valeur reelle vs la derniere prevue
  const derniersReels = points.filter((p) => p.reel !== null);
  const dernierReel = derniersReels[derniersReels.length - 1]?.reel;
  const dernierePrevue = futurs[futurs.length - 1]?.prevu;
  const hausse = dernierePrevue != null && dernierReel != null && dernierePrevue >= dernierReel;

  return (
    <div className="p-5">
      <div className="flex items-center gap-2 mb-1">
        <Brain size={20} color={C.violet} />
        <h2 className="text-ttext text-xl font-semibold">Prévisions IA</h2>
      </div>
      <p className="text-mute text-sm mb-4">
        Projection de l'évolution des indicateurs à partir du modèle Prophet, avec
        intervalle de confiance à 95&nbsp;%.
      </p>

      {/* Carte de synthese */}
      <div className="grid gap-3 mb-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div className="rounded-2xl border border-line bg-panel p-4">
          <span className="text-mute text-xs">Indicateur suivi</span>
          <div className="text-ttext text-lg font-semibold mt-1 capitalize">{f.kpi}</div>
          <div className="text-mute text-xs mt-1">{f.entity}</div>
        </div>
        <div className="rounded-2xl border border-line bg-panel p-4">
          <span className="text-mute text-xs">Dernière valeur mesurée</span>
          <div className="font-mono text-ttext text-lg font-semibold mt-1">
            {dernierReel != null ? dernierReel.toFixed(2) : "—"} {f.unite}
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-panel p-4">
          <span className="text-mute text-xs">Tendance prévue</span>
          <div className="flex items-center gap-1.5 mt-1">
            {hausse ? (
              <TrendingUp size={16} color={C.green} />
            ) : (
              <TrendingDown size={16} color={C.coral} />
            )}
            <span
              className="font-mono text-lg font-semibold"
              style={{ color: hausse ? C.green : C.coral }}
            >
              {dernierePrevue != null ? dernierePrevue.toFixed(2) : "—"} {f.unite}
            </span>
          </div>
        </div>
      </div>

      {/* Graphique complet */}
      <div className="rounded-2xl border border-line bg-panel p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-ttext text-sm font-semibold">
            Évolution réelle et prévue
          </h3>
          <span className="text-mute text-xs">réel · prévu · intervalle 95%</span>
        </div>
        <div style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{ top: 6, right: 12, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.line} vertical={false} />
              <XAxis dataKey="t" tick={{ fill: C.mute, fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
              <YAxis domain={["auto", "auto"]} tick={{ fill: C.mute, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="haut" name="Borne haute" stroke={C.violet} strokeWidth={1}
                    strokeDasharray="2 4" strokeOpacity={0.4} dot={false} connectNulls />
              <Line type="monotone" dataKey="bas" name="Borne basse" stroke={C.violet} strokeWidth={1}
                    strokeDasharray="2 4" strokeOpacity={0.4} dot={false} connectNulls />
              <Line type="monotone" dataKey="reel" name="Réel" stroke={C.teal} strokeWidth={2.4} dot={false} connectNulls />
              <Line type="monotone" dataKey="prevu" name="Prévu (IA)" stroke={C.violet} strokeWidth={2.4}
                    strokeDasharray="6 5" dot={false} connectNulls />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tableau des points futurs */}
      <div className="rounded-2xl border border-line bg-panel overflow-hidden">
        <div className="px-4 py-3 border-b border-line">
          <h3 className="text-ttext text-sm font-semibold">Valeurs projetées</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-panel2 text-mute text-left">
              <th className="px-4 py-2.5 font-medium">Échéance</th>
              <th className="px-4 py-2.5 font-medium">Valeur prévue</th>
              <th className="px-4 py-2.5 font-medium">Borne basse</th>
              <th className="px-4 py-2.5 font-medium">Borne haute</th>
            </tr>
          </thead>
          <tbody>
            {futurs.map((p, i) => (
              <tr key={i} className="border-t border-line hover:bg-panel2 transition-colors">
                <td className="px-4 py-2.5 text-ttext font-mono">{p.t}</td>
                <td className="px-4 py-2.5 text-ttext font-mono">{p.prevu?.toFixed(2)}</td>
                <td className="px-4 py-2.5 text-mute font-mono">{p.bas?.toFixed(2)}</td>
                <td className="px-4 py-2.5 text-mute font-mono">{p.haut?.toFixed(2)}</td>
              </tr>
            ))}
            {futurs.length === 0 && (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-mute">
                  Aucune projection disponible.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}