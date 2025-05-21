
import { Users, Clock, Tag, Quote, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom'
import illustration from "../../assets/hero-illustration.png";
import CountUp from 'react-countup';


const rankingIcons = ['🥇', '🥈', '🥉'];

const PopularCourses = ({ popularFormations }) => {
  return (
    <section className="py-12 px-4 min-h-50">
      <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-2">
        🏆 Formations Populaires
      </h2>
      <p className="text-center  mb-10">
        Découvrez nos formations les plus suivies chez Innov-T.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {popularFormations.map((formation, index) => (
          <div
            key={formation.id}
            className="relative bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] rounded-xl shadow hover:shadow-lg transition "
          >
            {/* Classement top 3 */}
            {index < 3 && (
              <h3 className="absolute top-0 -right-3 z-4">
                {rankingIcons[index]}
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


const ImpactStats = () => {
  return (
    <section className="bg-[var(--text-color)] rounded-2xl py-16 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-10 text-[var(--text-dark)] dark:text-[var(--text-light)]">
        Nos chiffres clés
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-[var(--text-secondary)] dark:text-[var(--text-secondary-light-2)]">
        <div>
          <p className="font-bold text-[var(--primary)]">
            <CountUp end={500} duration={2} enableScrollSpy={false} scrollSpyOnce={true}  suffix='+'  style={{ fontSize: "2em" }}/>
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Apprenants formés</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-[var(--primary)]">
            <CountUp style={{ fontSize: "2em" }} end={98} enableScrollSpy={true} scrollSpyOnce={true} duration={2} suffix='%' />
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Taux de satisfaction</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-[var(--primary)]">
            <CountUp style={{ fontSize: "2em" }} end={10} enableScrollSpy={true} scrollSpyOnce={true} duration={4} />
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Domaines de formation</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-[var(--primary)]">
            <CountUp style={{ fontSize: "2em" }} end={20} enableScrollSpy={true} scrollSpyOnce={true} duration={2} suffix='+' />
          </p>
          <p className="text-sm mt-2 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Formateurs experts</p>
        </div>
      </div>
    </section>
  );
};

const Testimonials = ({ temoignages }) => {
  return (
    <section className="py-12 px-4 bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] rounded-2xl transition-colors">
      <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-2 text-[var(--bg-dark)] dark:text-[var(--bg-light)]">
        💬 Témoignages
      </h2>
      <p className="text-center mb-10 text-[var(--text-secondary-light-2)] dark:text-[var(--text-secondary-dark-2)]">
        Voici ce que nos apprenants disent de leur expérience chez Innov-T.
      </p>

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
              <p className="font-semibold text-[var(--text-light)] dark:text-[var(--text-dark)]">{temoin.nom}</p>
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
      {/* Icône illustrée */}
      <div className="rounded-full p-4 shadow-md bg-[var(--bg-dark)] dark:bg-[var(--bg-light)]">
        <Rocket className="text-[var(--primary)] w-10 h-10" />
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-color)]">
        🚀 Prêt à transformer votre avenir professionnel ?
      </h2>

      <p className="text-lg max-w-2xl mx-auto text-[var(--text-secondary-light-2)] dark:text-[var(--text-secondary-dark-2)]">
        Rejoignez notre communauté d'apprenants et boostez vos compétences grâce à des formations certifiantes de qualité.
      </p>

      <Link
        to="/signup"
        className="inline-block bg-[var(--primary)] text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
      >
        Commencer maintenant
      </Link>
    </section>
  );
};



const Home = () => {
  const popularFormations = [
  {
    id: 1,
    titre: 'Développement Web Moderne',
    description: 'Maîtrisez React, Node.js et les pratiques modernes du web.',
    duree: '6 semaines',
    type: 'Particulier',
    inscrits: 58
  },
  {
    id: 2,
    titre: 'DevOps et CI/CD',
    description: 'Apprenez à automatiser vos déploiements avec Jenkins, Docker et Kubernetes.',
    duree: '4 semaines',
    type: 'Spécial samedi',
    inscrits: 42
  },
  {
    id: 3,
    titre: 'Initiation au Trading',
    description: 'Comprendre les marchés financiers et initiez-vous au day trading.',
    duree: '2 semaines',
    type: 'En ligne',
    inscrits: 32
  },
]
  const temoignages = [
  {
    nom: 'Sarah Dupont',
    poste: 'Développeuse Frontend chez TechNova',
    message: 'La formation React d’Innov-T m’a permis de décrocher mon premier poste. Très pratique et bien structurée !'
  },
  {
    nom: 'Jean-Paul Morel',
    poste: 'Chef de projet IT chez DigitGroup',
    message: 'Les cours sont à jour, les formateurs compétents. Je recommande vivement à tous les professionnels.'
  },
  {
    nom: 'Fatima Belkacem',
    poste: 'Étudiante en reconversion',
    message: 'Grâce aux modules clairs et progressifs, j’ai repris confiance et j’ai même lancé mon propre projet.'
  },
  {
    nom: 'Omar Haddad',
    poste: 'Data Analyst chez Numeria',
    message: 'Une pédagogie adaptée au rythme de chacun. J’ai pu apprendre Python sans stress, tout en travaillant à côté.'
  },
  {
    nom: 'Laura Nguyen',
    poste: 'UX Designer',
    message: 'Les témoignages d’anciens élèves m’ont convaincue. Aujourd’hui, c’est moi qui partage le mien !'
  },
  {
    nom: 'Youssef Karim',
    poste: 'Développeur Fullstack Freelance',
    message: 'J’ai renforcé mes bases en backend avec Innov-T. C’est maintenant ma plateforme préférée de formation continue.'
  }
];


  return (
      <>
   <section
  id="hero-section"
  className="grid md:grid-cols-[1fr_auto] items-center min-h-[90vh] my-4 px-6 max-w-7xl mx-auto"
>
  {/* Texte */}
  <div className="text-section space-y-4 text-center md:text-left">
    <h1 className="text-3xl font-bold capitalize text-[var(--text-color)] dark:text-[var(--text-color)] md:max-w-[50%]">
      Bienvenue sur Innov-T Learning Hub
    </h1>
    <p className="text-[var(--text-secondary)] my-5 max-w-lg mx-auto md:mx-0">
      Des parcours pour progresser dans le développement web, DevOps, cybersécurité, mobile, et bien plus encore.
    </p>
    <Link
      to="/about"
      className="inline-block bg-[var(--primary)] text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
    >
      Explorer nos formations
    </Link>
  </div>

  {/* Image */}
<div className="illustration-section hidden md:block ml-auto" 
     style={{
       animation: 'floatUpDown 3s ease-in-out infinite',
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
  )
}

export default Home