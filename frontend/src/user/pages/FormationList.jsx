import { useState } from "react";
import { SlidersHorizontal, Search, Clock, Tag, Users, X } from "lucide-react";

const formations = [
  {
    domaine: "Développement Web",
    items: [
      {
        id: "react-avance",
        titre: "React Avancé",
        description: "Approfondir vos compétences React.",
        duree: "6 semaines",
        type: "En ligne",
        inscrits: 120,
      },
      {
        id: "node-express",
        titre: "Node.js & Express",
        description: "Créer des APIs robustes avec Node.",
        duree: "4 semaines",
        type: "Présentiel",
        inscrits: 85,
      },
    ],
  },
  {
    domaine: "DevOps",
    items: [
      {
        id: "github-actions",
        titre: "CI/CD avec GitHub Actions",
        description: "Automatiser vos déploiements.",
        duree: "3 semaines",
        type: "Hybride",
        inscrits: 42,
      },
    ],
  },
];

const FormationList = () => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto px-4 py-6">
      {/* Barre mobile avec icône filtre et recherche */}
      <div className="flex items-center justify-between w-full md:hidden mb-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-[var(--primary)]"
        >
          <SlidersHorizontal className="w-5 h-5" />
          Filtres
        </button>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Rechercher..."
            className="border px-3 py-2 rounded-md text-sm w-40"
          />
          <button className="p-2 bg-[var(--primary)] text-white rounded-md">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filtres */}
      <aside
  className={`fixed left-0 z-20 rounded-xl h-auto w-3/4 max-w-sm transform bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] shadow-[0_0_25px_-20px_rgba(0,0,0,1)] dark:shadow-[0_0_25px_-20px_rgba(255,255,255,1)] p-4 transition-transform duration-300 rounded-r-lg md:relative md:top-auto md:left-auto md:h-auto md:w-1/4 md:max-w-none md:translate-x-0 ${
    showFilters ? "translate-x-0" : "-translate-x-full"
  }`}
>
  {/* Bouton de fermeture pour mobile */}
  <div className="flex justify-between items-center mb-4 md:hidden">
    <h2 className="text-lg font-semibold">Filtres</h2>
    <button onClick={() => setShowFilters(false)} className="text-[var(--text-color)]">
      <X className="w-5 h-5" />
    </button>
  </div>

  {/* Titre pour desktop */}
  <h2 className="hidden md:block text-lg font-semibold mb-4">Filtres</h2>

  {/* Options */}
  <div className="space-y-2">
    <label className="block">
      <input type="checkbox" className="mr-2" />
      Développement Web
    </label>
    <label className="block">
      <input type="checkbox" className="mr-2" />
      DevOps
    </label>
  </div>
</aside>
      {/* Liste des formations */}
      <main className="flex-1 space-y-10">
        {/* Barre de recherche Desktop */}
        <div className="hidden md:flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Toutes les formations</h1>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Rechercher une formation..."
              className="border px-3 py-2 rounded-xl text-sm"
            />
            <button className="flex items-center gap-2 p-2 bg-[var(--primary)] text-white rounded-xl">
  <Search className="w-5 h-5" /> 
  <span className="hidden md:inline">Rechercher</span>
</button>
          </div>
        </div>

        {/* Formations regroupées par domaine */}
        {formations.map((groupe) => (
          <section key={groupe.domaine}>
            <h2 className="text-2xl font-bold mb-6 text-[var(--primary)]">
              {groupe.domaine}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupe.items.map((formation, index) => (
                <div
                  key={formation.id}
                  className="relative bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] rounded-xl shadow hover:shadow-lg transition"
                >
                  <div
                    className="h-40 bg-cover bg-center rounded-t-xl"
                    style={{
                      backgroundImage: `url('/images/formations/${formation.id}.jpg')`,
                    }}
                  ></div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-xl font-semibold text-[var(--bg-color)]">
                      {formation.titre}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">
                      {formation.description}
                    </p>

                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <Clock className="w-4 h-4" /> {formation.duree}
                    </div>

                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <Tag className="w-4 h-4" /> {formation.type}
                    </div>

                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <Users className="w-4 h-4" /> {formation.inscrits} inscrit
                      {formation.inscrits > 1 ? "s" : ""}
                    </div>

                    <a
                      href={`/formations/${formation.id}`}
                      className="inline-block mt-4 px-4 py-2 rounded bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] text-[var(--text-color)] hover:bg-[#8b78d0] transition text-sm font-medium"
                    >
                      En savoir plus
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default FormationList;
