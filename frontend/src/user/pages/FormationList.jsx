import React from "react";
import { useEffect, useState } from "react";
import {
  SlidersHorizontal,
  Search,
  Clock,
  Tag,
  CalendarDays,
  BarChart,
  Wallet,
  Users,
  X,
} from "lucide-react";
import { getFormations } from "../services/formationService";
import { NavLink } from "react-router-dom";

const FormationList = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRegister, setShowRegister] = useState(false);

  
  const domaines = [
    "Développement Web",
    "DevOps",
    "Cybersécurité",
    "Mobile",
    "Design",
  ];

  useEffect(() => {
    const fetchFormations = async () => {
      setLoading(true);
      try {
        const data = await getFormations();
        setFormations(data);
      } catch (error) {
        console.log(error);
        // Gérer l'erreur si besoin
        setFormations([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFormations();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-[var(--text-secondary-1)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto px-4 py-6">
      {showRegister && <RegisterFormation onClose={() => setShowRegister(false)}  />}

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
      {/* Barre de filtre latérale */}
      <aside
        className={`fixed left-0 z-20 rounded-xl h-auto w-3/4 max-w-sm transform bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] shadow-[0_0_25px_-20px_rgba(0,0,0,1)] dark:shadow-[0_0_25px_-20px_rgba(255,255,255,1)] p-6 transition-transform duration-300 rounded-r-lg md:relative md:top-auto md:left-auto md:h-auto md:w-1/4 md:max-w-none md:translate-x-0 ${
          showFilters ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Bouton de fermeture pour mobile */}
        <div className="flex justify-between items-center mb-4 md:hidden">
          <h2 className="text-lg font-semibold">Filtres</h2>
          <button
            onClick={() => setShowFilters(false)}
            className="absolute top-5 right-3 text-[var(--text-color)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Titre pour desktop */}
        <h2 className="hidden md:block text-lg font-semibold mb-4">Filtres</h2>

        <div className="space-y-6 sticky">
          {/* Domaine - Menu déroulant */}
          <div>
            <label className="block mb-1 font-medium">Domaine</label>
            <select className="w-full p-2 border rounded border-[var(--bg-dark)] dark:border-[var(--bg-light)]">
              <option
                value="all"
                className="bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] text-[var(--text-dark)] dark:text-[var(--text-light)] transition"
              >
                Toutes les domaines
              </option>
              {domaines.map((domaine, index) => (
                <option
                  key={index}
                  value={domaine}
                  className="bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] text-[var(--text-dark)] dark:text-[var(--text-light)] transition"
                >
                  {domaine}
                </option>
              ))}
            </select>
          </div>

          {/* Niveau - Radio buttons */}
          <div>
            <p className="mb-1 font-medium">Niveau</p>
            <div className="space-y-1">
              {["Débutant", "Intermédiaire", "Avancé"].map((niveau) => (
                <label key={niveau} className="block mx-4">
                  <input
                    type="radio"
                    name="niveau"
                    value={niveau}
                    className="mr-2"
                  />
                  {niveau}
                </label>
              ))}
            </div>
          </div>

          {/* Type - Checkboxes */}
          <div>
            <p className="mb-1 font-medium">Type</p>
            <div className="space-y-1">
              {["Présentiel", "En ligne", "Particulier", "Spécial samedi"].map(
                (type) => (
                  <label key={type} className="block mx-4">
                    <input type="checkbox" value={type} className="mr-2" />
                    {type}
                  </label>
                )
              )}
            </div>
          </div>

          {/* Formations à venir - Toggle */}
          <div className="flex items-center justify-between">
            <span className="font-medium">À venir</span>
            <label className="inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600 relative" />
            </label>
          </div>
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
            <p className="relative flex items-center w-full max-w-[400px] mb-6 text-2xl font-bold text-[var(--text-secondary-2)]">
              <span className="z-10 pr-2">{groupe.domaine}</span>
              <span className="flex-1 h-px bg-[var(--text-secondary-1)] ml-2"></span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupe.items.map((formation) => (
                <div
                  key={formation.id}
                  className="relative bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] rounded-xl shadow hover:shadow-lg transition"
                >
                  <div
                    className="h-40 bg-cover bg-center rounded-t-xl"
                    style={{
                      backgroundImage: `url('${formation.photoURL}')`,
                    }}
                  ></div>

                  <div className="p-5 space-y-2">
                    <h3 className="text-xl font-semibold text-[var(--bg-color)]">
                      {formation.titre}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)] truncate" title={formation.description}>
                      {formation.description}
                    </p>

                    {/* Durée */}
                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <Clock className="w-4 h-4" /> {formation.duree}
                    </div>

                    {/* Type */}
                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <Tag className="w-4 h-4" /> {formation.type}
                    </div>

                    {/* Inscrits */}
                    {/* <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <Users className="w-4 h-4" /> {formation.inscrits} inscrit
                      {formation.inscrits > 1 ? "s" : ""}
                    </div> */}

                    {/* Date de début */}
                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <CalendarDays className="w-4 h-4" /> Débute le :{" "}
                      {new Intl.DateTimeFormat("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }).format(new Date(formation.dateDebut))}
                    </div>

                    {/* Niveau */}
                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <BarChart className="w-4 h-4" /> {formation.niveau}
                    </div>

                    {/* Droit d'inscription */}
                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                      <Wallet className="w-4 h-4" />
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "MGA",
                      }).format(formation.droitInscription)}
                    </div>

                    {/* Boutons */}
                    <div className="flex gap-2 pt-2">
                      <NavLink
                        to={`/formations/${formation.id}`}
                        className="px-4 py-2 rounded bg-[var(--text-secondary-1)] text-[var(--text-dark)] dark:text-[var(--text-light)] hover:bg-[#6d5abf] transition text-sm font-medium"
                      >
                        En savoir plus
                      </NavLink>
                      <button className="px-4 py-2 rounded bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] text-[var(--text-color)] hover:bg-[#8b78d0] transition text-sm font-medium">
                        S’inscrire
                      </button>
                    </div>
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
