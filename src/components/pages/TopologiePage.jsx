import topologie from "../../assets/topologie.png";

export default function TopologiePage() {
  return (
    <div className="p-5">
      <h2 className="text-ttext text-xl font-semibold mb-4">
        Topologie du reseau d'acces
      </h2>
      <p className="text-mute text-sm mb-4">
        CORE &rarr; BNG &rarr; AGG &rarr; sites / POP / agences.
        Les pannes se propagent le long des chemins vers le coeur de reseau.
      </p>
      <div className="rounded-2xl border border-line bg-panel p-4">
        <img
          src={topologie}
          alt="Topologie reseau"
          className="w-full rounded-xl"
        />
      </div>
    </div>
  );
}