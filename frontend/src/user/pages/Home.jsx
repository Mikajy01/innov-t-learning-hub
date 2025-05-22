import { Users, Clock, Tag, Quote, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import illustration from "../../assets/hero-illustration.png";
import CountUp from "react-countup";
import { BounceStagger } from "../components/RevealOnScroll";

const PopularCourses = ({ popularFormations }) => {
  return (
    <section className="py-12 px-4 min-h-50">
      <BounceStagger>
        <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-2">
          🏆 Formations Populaires
        </h2>
        <p className="text-center  mb-10">
          Découvrez nos formations les plus suivies chez Innov-T.
        </p>
      </BounceStagger>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {popularFormations.map((formation, index) => (
          <div
            key={formation.id}
            className="relative bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] rounded-xl shadow hover:shadow-lg transition "
          >
            {/* Classement top 3 */}
            {index < 3 && (
              <h3 className="absolute bottom-0 right-0 z-4 transform translate-y-[50%]">
                <svg
                  width="40px"
                  height="40px"
                  viewBox="0 0 1024 1024"
                  className="icon"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M330.147 727.583l-3.105-2.113c-23.995-16.366-56.736-10.206-73.12 13.753L120.381 934.43c-16.389 23.958-10.22 56.646 13.779 73.002l3.1 2.118c24 16.366 56.741 10.206 73.125-13.752l133.542-195.207c16.388-23.959 10.219-56.642-13.78-73.008z"
                    fill="#E5594F"
                  />
                  <path
                    d="M457.934 727.583l-3.1-2.113c-23.999-16.366-56.74-10.206-73.129 13.753L248.168 934.43c-16.388 23.958-10.22 56.646 13.775 73.002l3.109 2.118c23.995 16.366 56.736 10.206 73.12-13.752l133.537-195.207c16.394-23.959 10.225-56.642-13.775-73.008z"
                    fill="#F0D043"
                  />
                  <path
                    d="M895.09 934.213L761.813 740.007c-16.353-23.837-49.03-29.961-72.979-13.689l-3.101 2.108c-23.949 16.28-30.104 48.796-13.748 72.629L805.26 995.261c16.357 23.838 49.031 29.971 72.98 13.686l3.101-2.1c23.95-16.282 30.105-48.797 13.749-72.634z"
                    fill="#E5594F"
                  />
                  <path
                    d="M767.555 934.213L634.279 740.007c-16.357-23.837-49.031-29.961-72.985-13.689l-3.096 2.108c-23.954 16.28-30.109 48.796-13.752 72.629l133.275 194.206c16.357 23.838 49.03 29.971 72.984 13.686l3.096-2.1c23.955-16.282 30.11-48.797 13.754-72.634z"
                    fill="#F0D043"
                  />
                  <path
                    d="M712.252 364.688L577.453 338.78l-66.275-120.278-66.28 120.278-134.794 25.908 93.834 100.25-17.037 136.291 124.277-58.327 124.272 58.327-17.037-136.291z"
                    fill="#F39A2B"
                  />
                  <path
                    d="M803.625 434.496c-1.459 160.596-131.855 290.993-292.452 292.453-76.346 0.693-150.076-30.799-204.647-83.529-56.995-55.073-87.084-130.821-87.796-208.923-0.676-74.35-116.033-74.415-115.355 0 2.034 223.497 184.3 405.775 407.798 407.807 223.519 2.032 405.803-187.375 407.808-407.807 0.675-74.416-114.679-74.351-115.356-0.001z"
                    fill="#4A5699"
                  />
                  <path
                    d="M218.73 415.399c1.462-160.594 131.845-290.992 292.443-292.455 76.347-0.696 150.079 30.801 204.647 83.531 56.997 55.075 87.093 130.822 87.805 208.923 0.677 74.35 116.031 74.416 115.355 0C916.948 191.905 734.669 9.624 511.173 7.589c-223.518-2.035-405.793 187.38-407.798 407.81-0.678 74.415 114.679 74.35 115.355 0z"
                    fill="#C45FA0"
                  />
                </svg>
              </h3>
            )}

            {/* Image fictive en fond */}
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
  );
};

const ImpactStats = () => {
  return (
    <section className="bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] rounded-2xl py-10 px-4 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-10 text-[var(--text-dark)] dark:text-[var(--text-light)]">
        Nos chiffres clés
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[var(--text-secondary)] dark:text-[var(--text-secondary-light-2)]">
        <div>
          <p className="font-bold text-[var(--primary)]">
            <CountUp
              end={500}
              duration={2}
              enableScrollSpy={true}
              scrollSpyOnce={true}
              suffix="+"
              style={{ fontSize: "4em" }}
            />
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">
            Apprenants formés
          </p>
        </div>
        <div>
          <p className="text-4xl font-bold text-[var(--primary)]">
            <CountUp
              style={{ fontSize: "4em" }}
              end={98}
              enableScrollSpy={true}
              scrollSpyOnce={true}
              duration={2}
              suffix="%"
            />
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">
            Taux de satisfaction
          </p>
        </div>
        <div>
          <p className="text-4xl font-bold text-[var(--primary)]">
            <CountUp
              style={{ fontSize: "4em" }}
              end={10}
              enableScrollSpy={true}
              scrollSpyOnce={true}
              duration={2}
            />
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">
            Domaines de formation
          </p>
        </div>
        {/* <div>
          <p className="text-4xl font-bold text-[var(--primary)]">
            <CountUp style={{ fontSize: "4em" }} end={20} enableScrollSpy={true} scrollSpyOnce={true} duration={2} suffix='+' />
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Formateurs experts</p>
        </div> */}
      </div>
    </section>
  );
};

const Testimonials = ({ temoignages }) => {
  return (
    <section className="py-12 px-4 bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] rounded-2xl transition-colors">
      <BounceStagger>
        <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-2 text-[var(--bg-dark)] dark:text-[var(--bg-light)]">
          💬 Témoignages
        </h2>
        <p className="text-center mb-10 text-[var(--text-secondary-light-2)] dark:text-[var(--text-secondary-dark-2)]">
          Voici ce que nos apprenants disent de leur expérience chez Innov-T.
        </p>
      </BounceStagger>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {temoignages.map((temoin, index) => (
          <div
            key={index}
            className="bg-white dark:bg-[#1e1e2f] rounded-xl shadow hover:shadow-lg transition p-6 flex flex-col gap-4 border border-gray-200 dark:border-white/10"
          >
            <Quote className="w-6 h-6 text-[var(--primary)]" />
            <p className="text-sm text-[var(--text-secondary-light-2)] dark:text-[var(--text-secondary-dark-2)] italic">
              "{temoin.message}"
            </p>
            <div className="mt-auto">
              <p className="font-semibold text-[var(--text-light)] dark:text-[var(--text-dark)]">
                {temoin.nom}
              </p>
              <p className="text-xs text-[var(--text-secondary-light-1)] dark:text-[var(--text-secondary-dark-1)]">
                {temoin.poste}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CallToAction = () => {
  return (
    <section className="py-16 px-6 mx-auto max-w-6xl text-center flex flex-col items-center gap-6">
      <div className="rounded-full p-4 shadow-md bg-[var(--bg-dark)] dark:bg-[var(--bg-light)]">
        <Rocket className="text-[var(--primary)] w-10 h-10" />
      </div>
      <BounceStagger>
        {/* Icône illustrée */}

        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-color)]">
          🚀 Prêt à transformer votre avenir professionnel ?
        </h2>

        <p className="text-lg max-w-2xl mx-auto text-[var(--text-secondary-light-2)] dark:text-[var(--text-secondary-dark-2)]">
          Rejoignez notre communauté d'apprenants et boostez vos compétences
          grâce à des formations certifiantes de qualité.
        </p>

        <Link
          to="/formations"
          className="inline-block bg-[var(--primary)] mt-4 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Commencer maintenant
        </Link>
      </BounceStagger>
    </section>
  );
};

const Home = () => {
  const popularFormations = [
    {
      id: 1,
      titre: "Développement Web Moderne",
      description: "Maîtrisez React, Node.js et les pratiques modernes du web.",
      duree: "6 semaines",
      type: "Particulier",
      inscrits: 58,
    },
    {
      id: 2,
      titre: "DevOps et CI/CD",
      description:
        "Apprenez à automatiser vos déploiements avec Jenkins, Docker et Kubernetes.",
      duree: "4 semaines",
      type: "Spécial samedi",
      inscrits: 42,
    },
    {
      id: 3,
      titre: "Initiation au Trading",
      description:
        "Comprendre les marchés financiers et initiez-vous au day trading.",
      duree: "2 semaines",
      type: "En ligne",
      inscrits: 32,
    },
  ];
  const temoignages = [
    {
      nom: "Sarah Dupont",
      poste: "Développeuse Frontend chez TechNova",
      message:
        "La formation React d’Innov-T m’a permis de décrocher mon premier poste. Très pratique et bien structurée !",
    },
    {
      nom: "Jean-Paul Morel",
      poste: "Chef de projet IT chez DigitGroup",
      message:
        "Les cours sont à jour, les formateurs compétents. Je recommande vivement à tous les professionnels.",
    },
    {
      nom: "Fatima Belkacem",
      poste: "Étudiante en reconversion",
      message:
        "Grâce aux modules clairs et progressifs, j’ai repris confiance et j’ai même lancé mon propre projet.",
    },
    {
      nom: "Omar Haddad",
      poste: "Data Analyst chez Numeria",
      message:
        "Une pédagogie adaptée au rythme de chacun. J’ai pu apprendre Python sans stress, tout en travaillant à côté.",
    },
    {
      nom: "Laura Nguyen",
      poste: "UX Designer",
      message:
        "Les témoignages d’anciens élèves m’ont convaincue. Aujourd’hui, c’est moi qui partage le mien !",
    },
    {
      nom: "Youssef Karim",
      poste: "Développeur Fullstack Freelance",
      message:
        "J’ai renforcé mes bases en backend avec Innov-T. C’est maintenant ma plateforme préférée de formation continue.",
    },
  ];

  return (
    <>
      <section
        id="hero-section"
        className="grid md:grid-cols-[1fr_auto] items-center min-h-[90vh] my-4 px-6 max-w-7xl mx-auto"
      >
        {/* Texte */}

        <div className="text-section space-y-4 text-center md:text-left">
          <BounceStagger>
            <h1 className="text-3xl font-bold capitalize text-[var(--text-color)] dark:text-[var(--text-color)] md:max-w-[50%]">
              Bienvenue sur Innov-T Learning Hub
            </h1>
            <p className="text-[var(--text-secondary)] my-5 max-w-lg mx-auto md:mx-0">
              Des parcours pour progresser dans le développement web, DevOps,
              cybersécurité, mobile, et bien plus encore.
            </p>
            <Link
              to="/formations"
              className="inline-block bg-[var(--primary)] text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Explorer nos formations
            </Link>
          </BounceStagger>
        </div>

        {/* Image */}
        <div
          className="illustration-section hidden md:block ml-auto"
          style={{
            animation: "floatUpDown 3s ease-in-out infinite",
          }}
        >
          <img
            src={illustration}
            alt="Illustration apprentissage"
            className="w-full max-w-md"
          />
          <style>
            {`
      @keyframes floatUpDown {
        0%, 100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-20px);
        }
      }
    `}
          </style>
        </div>
      </section>

      <ImpactStats />
      <PopularCourses popularFormations={popularFormations} />
      <Testimonials temoignages={temoignages} />
      <CallToAction />
    </>
  );
};

export default Home;
