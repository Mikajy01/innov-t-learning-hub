const PopularCourses = ({ popularFormations }) => {
  return (
    <section className="py-12 px-4 min-h-50">
      <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-2">
        🏆 Formations
      </h2>
      <p className="text-center  mb-10">
        Découvrez nos formations les plus suivies chez Innov-T.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {popularFormations.map((formation) => (
          <div
            key={formation.id}
            className="relative bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] rounded-xl shadow hover:shadow-lg transition "
          >
          
            {/* Image fictive en fond */}
            <div
              className="h-40 bg-cover bg-center rounded-t-xl"
              style={{
                backgroundImage: `url('/images/formations/${formation.id}.jpg')`,
              }}
            ></div>

            <div className="p-5 space-y-3">
              <h3 className="text-xl font-semibold text-[var(--bg-color)]">{formation.titre}</h3>
              <p className="text-sm text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">{formation.description}</p>

              <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                <Clock className="w-4 h-4" /> {formation.duree}
              </div>

              <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                <Tag className="w-4 h-4" /> {formation.type}
              </div>

              <div className="flex items-center gap-1 text-sm text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)]">
                <Users className="w-4 h-4" /> {formation.inscrits} inscrit{formation.inscrits > 1 ? 's' : ''}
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
  );
};

const FormationList = () => {
  return (
    <div>FormationList</div>
  )
}

export default FormationList