import { useState } from "react";
import { Bell, Sliders, Mail, Plus, X, RefreshCw } from "lucide-react";
import { C } from "../../theme.js";

const SEUILS_INITIAUX = [
  { kpi: "Disponibilité", seuil: 99.0, unite: "%" },
  { kpi: "Call Drop Rate (2G)", seuil: 2.0, unite: "%" },
  { kpi: "Call Drop Rate CS (3G)", seuil: 1.5, unite: "%" },
  { kpi: "Latence (4G/5G)", seuil: 60, unite: "ms" },
  { kpi: "Puissance optique (Fibre)", seuil: -27, unite: "dBm" },
  { kpi: "Marge SNR (ADSL)", seuil: 6, unite: "dB" },
];

function Section({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-line bg-panel p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} color={C.green} />
        <h3 className="text-ttext text-sm font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  );
}

export default function ParametresPage() {
  const [seuils, setSeuils] = useState(SEUILS_INITIAUX);
  const [destinataires, setDestinataires] = useState([
    "encadrant@tunisietelecom.tn",
  ]);
  const [nouvelEmail, setNouvelEmail] = useState("");
  const [intervalle, setIntervalle] = useState("60");
  const [sauvegarde, setSauvegarde] = useState(false);

  const majSeuil = (i, valeur) => {
    const copie = [...seuils];
    copie[i] = { ...copie[i], seuil: valeur };
    setSeuils(copie);
  };

  const ajouterEmail = () => {
    if (nouvelEmail.trim() && !destinataires.includes(nouvelEmail)) {
      setDestinataires([...destinataires, nouvelEmail.trim()]);
      setNouvelEmail("");
    }
  };

  const retirerEmail = (email) => {
    setDestinataires(destinataires.filter((e) => e !== email));
  };

  const enregistrer = () => {
    setSauvegarde(true);
    setTimeout(() => setSauvegarde(false), 2000);
  };

  return (
    <div className="p-5 max-w-2xl">
      <h2 className="text-ttext text-xl font-semibold mb-1">Paramètres</h2>
      <p className="text-mute text-sm mb-5">
        Configuration des seuils d'alerte, des destinataires de notification
        et des préférences d'affichage.
      </p>

      {/* Seuils d'alerte */}
      <Section icon={Sliders} title="Seuils d'alerte">
        <div className="flex flex-col gap-2.5">
          {seuils.map((s, i) => (
            <div key={i} className="flex items-center justify-between gap-3">
              <span className="text-ttext text-sm flex-1">{s.kpi}</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  step="0.1"
                  value={s.seuil}
                  onChange={(e) => majSeuil(i, parseFloat(e.target.value))}
                  className="w-20 bg-panel2 border border-line rounded-lg px-2 py-1 text-ttext text-sm text-right font-mono outline-none focus:border-ttgreen"
                />
                <span className="text-mute text-xs w-8">{s.unite}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Destinataires email */}
      <Section icon={Mail} title="Destinataires des alertes email">
        <div className="flex flex-col gap-2 mb-3">
          {destinataires.map((email, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-panel2 border border-line rounded-lg px-3 py-2"
            >
              <span className="text-ttext text-sm">{email}</span>
              <button onClick={() => retirerEmail(email)}>
                <X size={14} color={C.coral} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={nouvelEmail}
            onChange={(e) => setNouvelEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && ajouterEmail()}
            placeholder="nouveau.destinataire@tunisietelecom.tn"
            className="flex-1 bg-panel2 border border-line rounded-lg px-3 py-2 text-ttext text-sm outline-none focus:border-ttgreen placeholder:text-mute"
          />
          <button
            onClick={ajouterEmail}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm"
            style={{ background: C.green + "22", color: C.green }}
          >
            <Plus size={14} /> Ajouter
          </button>
        </div>
      </Section>

      {/* Préférences */}
      <Section icon={RefreshCw} title="Préférences d'affichage">
        <div className="flex items-center justify-between">
          <span className="text-ttext text-sm">
            Intervalle de rafraîchissement
          </span>
          <select
            value={intervalle}
            onChange={(e) => setIntervalle(e.target.value)}
            className="bg-panel2 border border-line rounded-lg px-3 py-1.5 text-ttext text-sm outline-none"
          >
            <option value="30">30 secondes</option>
            <option value="60">1 minute</option>
            <option value="300">5 minutes</option>
          </select>
        </div>
      </Section>

      {/* Bouton enregistrer */}
      <button
        onClick={enregistrer}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
        style={{ background: C.green, color: "#0a1a12" }}
      >
        <Bell size={15} />
        {sauvegarde ? "Paramètres enregistrés ✓" : "Enregistrer les paramètres"}
      </button>
    </div>
  );
}