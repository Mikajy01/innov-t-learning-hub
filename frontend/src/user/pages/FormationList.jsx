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
import Loading from "../components/Loading";
import Button from "../components/Button";
import RegisterFormation from "../components/RegisterFormation";

const FormationList = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRegister, setShowRegister] = useState(false);
  const [q, setQ] = useState("");

  const domaines = [
    "Développement Web",
    "DevOps",
    "Cybersécurité",
    "Mobile",
    "Design",
  ];

  // États pour les filtres
  const [domaineFilter, setDomaineFilter] = useState("all");
  const [niveau, setNiveau] = useState("");
  const [upcoming, setUpcoming] = useState(false);
  const [types, setTypes] = useState([]);

  useEffect(() => {
    const fetchFormations = async () => {
      setLoading(true);
      try {
        const filters = { domaineFilter, niveau, upcoming, types, q };
        const data = await getFormations(filters);
        setFormations(data);
      } catch (error) {
        console.log(error);
        setFormations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFormations();
  }, [domaineFilter, niveau, upcoming, types, q]); // les dépendances

  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;

    if (checked) {
      setTypes((prev) => [...prev, value]);
    } else {
      setTypes((prev) => prev.filter((t) => t !== value));
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full px-4 py-6">
      {showRegister && (
        <RegisterFormation onClose={() => setShowRegister(false)} />
      )}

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
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="border px-3 py-2 rounded-md text-sm w-40 shadow-sm border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
          <Button className="p-2" onClick={() => setQ((prev) => prev)}>
            <Search className="w-4 h-5" />
          </Button>
        </div>
      </div>
      {/* Barre de filtre latérale */}
      {showFilters && (
        <div
          className="fixed inset-0 z-19"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
          onClick={() => setShowFilters(false)}
        ></div>
      )}
      <aside
        className={`fixed left-0 z-20 rounded-xl h-auto w-3/4 max-w-sm transform bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] shadow-lg p-6 transition-transform duration-300 rounded-r-lg md:relative md:top-auto md:left-auto md:h-auto md:w-1/4 md:max-w-none md:translate-x-0 ${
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
        <div className="filtre sticky top-25">
          <h2 className="hidden md:block text-lg font-semibold mb-4">
            Filtres
          </h2>

          <div className="space-y-6 ">
            {/* Domaine - Menu déroulant */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Domaine
              </label>
              <select
                onChange={(e) => setDomaineFilter(e.target.value)}
                className="w-full p-2.5 text-sm text-gray-900 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              >
                <option
                  value="all"
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200"
                >
                  Tous les domaines
                </option>
                {domaines.map((domaine, index) => (
                  <option
                    key={index}
                    value={domaine}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200"
                  >
                    {domaine}
                  </option>
                ))}
              </select>
            </div>

            {/* Niveau - Radio buttons */}
            <div>
              <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Niveau
              </p>
              <div className="space-y-2 ms-4">
                {["Débutant", "Intermédiaire", "Avancé"].map((niveau) => (
                  <label
                    key={niveau}
                    className="flex items-center space-x-2 cursor-pointer text-sm text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-gray-100"
                  >
                    <input
                      type="radio"
                      name="niveau"
                      value={niveau}
                      onChange={(e) => setNiveau(e.target.value)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 dark:focus:ring-blue-600"
                    />
                    <span>{niveau}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Type - Checkboxes */}
            <div>
              <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Type
              </p>
              <div className="space-y-2 ms-4">
                {[
                  "Présentiel",
                  "En ligne",
                  "Particulier",
                  "Spécial samedi",
                ].map((type) => (
                  <label
                    key={type}
                    className="flex items-center space-x-2 cursor-pointer text-sm text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-gray-100"
                  >
                    <input
                      type="checkbox"
                      value={type}
                      onChange={handleCheckboxChange}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 dark:focus:ring-blue-600"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Formations à venir - Toggle */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                À venir
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  onChange={(e) => {
                    const avenir = e.target.checked;
                    console.log(avenir);
                    setUpcoming(avenir);
                  }}
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
              </label>
            </div>
          </div>
        </div>
      </aside>

      {/* Liste des formations */}
      <main className="flex-1 space-y-10">
        {/* Barre de recherche Desktop */}
        <div className="hidden md:flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Toutes les formations</h2>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Rechercher une formation..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="border px-3 py-2 rounded-md text-sm shadow-sm border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <Button
              className="flex items-center gap-2"
              onClick={() => setQ((prev) => prev)}
            >
              <Search className="w-5 h-5" />
              <span className="hidden md:inline">Rechercher</span>
            </Button>
          </div>
        </div>
        {loading ? (
          <Loading />
        ) : (
          // Formations regroupées par domaine
          formations.map((groupe) => (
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
                      <h4 className="text-xl font-semibold text-[var(--bg-color)]">
                        {formation.titre}
                      </h4>

                      <p
                        className="text-sm text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)] truncate"
                        title={formation.description}
                      >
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
                          S'inscrire
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </main>
    </div>
  );
};

export default FormationList;
