import { Link } from "react-router-dom";
import { Instagram, Linkedin, Facebook } from "lucide-react";
import logo from "../../assets/logo-light.png";

export const Footer = () => {
  return (
    <footer className="bg-[var(--bg-color)] dark:bg-[var(--bg-dark)] rounded-xl text-[var(--text-secondary-dark-1)] dark:text-[var(--text-secondary-light-1)] py-12 px-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        {/* Colonne 1 : Logo + slogan */}
        <div className="flex flex-col items-start gap-4">
          <img
            src={logo}
            alt="Logo Innov-T"
            className="h-12 transform scale-[200%] translate-x-3 w-auto invert-0 brightness-0 dark:invert dark:brightness-0"
          />
          <p className="text-sm max-w-xs text-[var(--text-secondary-1)]">
            Innov-T — Transformez vos compétences avec nos formations
            certifiantes.
          </p>
        </div>

        {/* Colonne 2 : Liens utiles */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold mb-3 text-[var(--text-color)]">
            Liens utiles
          </h3>
          <Link
            to="/"
            className="hover:text-blue-500 dark:hover:text-[var(--primary)] text-[var(--text-secondary-2)] transition"
          >
            Accueil
          </Link>
          <Link
            to="/formations"
            className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition text-[var(--text-secondary-2)]"
          >
            Formations
          </Link>
          <Link
            to="/about"
            className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition text-[var(--text-secondary-2)]"
          >
            À propos
          </Link>
          <Link
            to="/mentions-legales"
            className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition text-[var(--text-secondary-2)]"
          >
            Mentions légales
          </Link>
        </div>

        {/* Colonne 3 : Contact */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold mb-3 text-[var(--text-color)]">
            Contact
          </h3>
          <p className="text-[var(--text-secondary-2)]">
            Email :{" "}
            <a
              href="mailto:innovtmadagascar@gmail.com"
              className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition text-[var(--text-secondary-2)]"
            >
              innovtmadagascar@gmail.com
            </a>
          </p>
          <p className="text-[var(--text-secondary-2)]">
            Téléphone :{" "}
            <a
              href="tel:+261343413112"
              className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition"
            >
              +261 34 34 131 12
            </a>
          </p>
        </div>

        {/* Colonne 4 : Réseaux sociaux */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold mb-3 text-[var(--text-color)]">
            Réseaux sociaux
          </h3>
          <div className="flex gap-6 text-[var(--text-secondary-dark-2)] dark:text-[var(--text-secondary-light-2)]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition text-[var(--text-secondary-2)]"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition text-[var(--text-secondary-2)]"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-blue-500 dark:hover:text-[var(--primary)] transition text-[var(--text-secondary-2)]"
            >
              <Facebook size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[var(--text-secondary-dark-2)] dark:border-[var(--text-secondary-light-2)] pt-6 text-center text-sm text-[var(--text-color)]">
        &copy; {new Date().getFullYear()} Innov-T. Tous droits réservés. Made
        with ❤️ by Annie
      </div>
    </footer>
  );
};
