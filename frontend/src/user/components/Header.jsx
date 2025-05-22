import { useState, useEffect } from "react";
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import logo from "../../assets/logo-light.svg";

// props attendus
export const Header = ({ onLoginClick, user, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("theme") === "dark" ||
        (!localStorage.getItem("theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const toggleProfileMenu = () => {
    setProfileMenuOpen((prev) => !prev);
  };

  const closeProfileMenu = () => {
    setProfileMenuOpen(false);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Style pour les liens de navigation
  const navLinkClass = ({ isActive }) =>
    `transition text-xl md:text-base ${
      isActive
        ? "text-blue-600 font-semibold"
        : "dark:text-[var(--text-dark)] text-[var(--text-light)] hover:text-blue-600"
    }`;

  return (
    <header className="sticky w-full top-0 left-0 z-30 bg-gradient-to-t from-[var(--bg-color)]/90 backdrop-blur-xl transition-all duration-300 shadow-[0_0_20px_-19px_rgba(0,100,200,1)]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/">
          <img src={logo} alt="Logo" className="h-10 w-auto cursor-pointer" />
        </Link>
        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 items-center">
          <NavLink to="/" className={navLinkClass}>
            Accueil
          </NavLink>
          <NavLink to="/formations" className={navLinkClass}>
            Formations
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            À propos
          </NavLink>
        </nav>
        <div className="flex items-center justify-center gap-2">
          {user ? (
            <div className="relative">
              <img
                src={user.photoURL || "/default-avatar.png"}
                alt="Avatar"
                className="w-10 h-10 rounded-full cursor-pointer"
                onClick={toggleProfileMenu}
              />

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 shadow-lg rounded-lg z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      closeProfileMenu();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="hidden bg-[var(--primary)] text-white px-4 py-2 rounded hover:bg-blue-700 transition md:block"
            >
              Se connecter
            </button>
          )}
          {/* Theme switcher */}
          <button
            onClick={() => {
              setDarkMode(!darkMode);
              setMenuOpen(false);
            }}
            aria-label="Basculer mode clair/sombre"
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-gray-800" />
            )}
          </button>
          {/* Burger Button */}
          <button
            className="md:hidden flex flex-col justify-between items-end w-10 h-5 gap-1 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            <span
              className={`block h-1 w-6 bg-[var(--text-color)] transition-transform duration-300 ${
                menuOpen ? "-rotate-45 translate-y-2 origin-center" : ""
              }`}
            />
            <span
              className={`block h-1 w-6 bg-[var(--text-color)] transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-1 w-4 bg-[var(--text-color)] transition-transform duration-300 ${
                menuOpen ? "rotate-45 -translate-y-2 origin-center w-6" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        style={{ opacity: 0.9 }}
        className={`fixed z-20 w-full flex items-center justify-center md:hidden transform-translate-x-full bg-[var(--bg-color)] backdrop-blur-5xl shadow-[0_0_20px_-19px_rgba(0,100,200,1)] transition-all duration-300 overflow-hidden  ${
          menuOpen
            ? "h-[calc(100vh-64px)] py-4 translate-x-0"
            : "h-0 py-0 translate-x-full"
        }`}
      >
        <nav className="flex flex-col items-center space-y-6">
          <NavLink
            to="/"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Accueil
          </NavLink>
          <NavLink
            to="/about"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            À propos
          </NavLink>
          <NavLink
            to="/formations"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Formations
          </NavLink>
          {!user && (
            <button
              onClick={onLoginClick}
              className="bg-[var(--primary)] text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Se connecter
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
