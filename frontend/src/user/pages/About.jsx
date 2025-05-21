import { Lightbulb, Users, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="px-6 py-12 max-w-6xl mx-auto space-y-16">

      {/* Intro */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-[var(--text-color)]">À propos d'Innov-T Learning Hub</h1>
        <p className="max-w-2xl mx-auto">
          Innov-T Learning Hub est une plateforme dédiée à la montée en compétences des professionnels et étudiants dans les domaines du numérique.
        </p>
      </section>

      {/* Mission */}
      <section className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <img src="/images/about-mission.jpg" alt="Notre mission" className="rounded-xl shadow" />
        </div>
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-color)]">Notre mission</h2>
          <p className="text-[var(--text-secondary-light-1)] dark:text-[var(--text-secondary-dark-1)]">
            Rendre les compétences numériques accessibles à tous et préparer les talents de demain aux exigences du marché.
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section>
        <h2 className="text-2xl font-semibold text-center mb-8 text-[var(--text-color)]">Nos valeurs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl shadow bg-[var(--bg-dark)] dark:bg-[var(--bg-light)]">
            <Lightbulb className="text-[var(--primary)] w-8 h-8 mb-2" />
            <h3 className="font-semibold text-lg text-[var(--bg-color)]">Innovation</h3>
            <p className="text-sm text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Toujours à la pointe pour proposer des formations pertinentes.</p>
          </div>
          <div className="p-6 rounded-xl shadow bg-[var(--bg-dark)] dark:bg-[var(--bg-light)]">
            <Users className="text-[var(--primary)] w-8 h-8 mb-2" />
            <h3 className="font-semibold text-lg text-[var(--bg-color)]">Communauté</h3>
            <p className="text-sm text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Créer un réseau d'apprenants qui s'entraident et grandissent ensemble.</p>
          </div>
          <div className="p-6 rounded-xl shadow bg-[var(--bg-dark)] dark:bg-[var(--bg-light)]">
            <CheckCircle className="text-[var(--primary)] w-8 h-8 mb-2" />
            <h3 className="font-semibold text-lg text-[var(--bg-color)]">Excellence</h3>
            <p className="text-sm text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">Garantir un contenu de qualité, à jour et aligné avec le marché.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-[var(--text-color)]">Envie de rejoindre l'aventure ?</h2>
        <p className="text-[var(--text-secondary-light-1)] dark:text-[var(--text-secondary-dark-1)]">Découvrez nos formations et donnez un nouvel élan à votre carrière.</p>
        <Link
          to="/formations"
          className="bg-[var(--primary)] text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Explorer nos formations
        </Link>
      </section>
    </div>
  );
};

export default About;
