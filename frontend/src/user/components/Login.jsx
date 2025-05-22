import { X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const Login = ({ onClose, onLogin }) => {
  // Fonction appelée si la connexion Google réussit
  const handleGoogleSuccess = (credentialResponse) => {
    // Décoder le token JWT pour obtenir les infos utilisateur
    const decoded = jwtDecode(credentialResponse.credential);

    console.log("Utilisateur Google connecté :", decoded);

    // Envoyer les données à la fonction parente
    onLogin({
      name: decoded.name, // Nom complet (ex: "Jean Dupont")
      email: decoded.email, // Email (ex: "jean@gmail.com")
      photoURL: decoded.picture, // Photo de profil Google
      token: credentialResponse.credential, // Token JWT (pour vérification côté serveur)
    });
  };

  // Fonction appelée en cas d'échec
  const handleGoogleError = () => {
    console.error("Échec de la connexion Google");
    alert("La connexion Google a échoué. Réessayez.");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logique pour la connexion standard
    console.log("Connexion standard");
    onLogin({
      name: "Jean Dupont",
      email: "JeanDupont@gmail.com",
      photoUrl: "msdjfkqsdf",
    });
  };

  return (
    <GoogleOAuthProvider clientId="491587208660-sictpg32q3g85u7e1bl15p6ej5tp1n70.apps.googleusercontent.com">
      <div
        style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
        className="fixed z-50  inset-0 flex items-center justify-center py-12 sm:px-6 lg:px-8"
      >
        <div className="relative bg-[var(--bg-color)] w-fit rounded-2xl py-12 sm:px-6 lg:px-8">
          <button
            onClick={onClose}
            className="absolute top-5 right-3 text-[var(--text-color)]"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="sm:mx-auto sm:w-full sm:max-w-md">
            <h2 className="mt-6 text-center text-3xl font-extrabold text-[var(--text-color)]">
              Se connecter à Innov-T Learning Hub
            </h2>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[var(--text-secondary-1)]"
                >
                  Adresse email
                </label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Entrer votre email"
                    autoComplete="email"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-[var(--text-secondary-2)] focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[var(--text-secondary-1)]"
                >
                  Mot de passe
                </label>
                <div className="mt-1">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Entrer votre mot de passe"
                    autoComplete="current-password"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-[var(--text-secondary-2)] focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-2 block text-sm text-[var(--text-secondary-1)]"
                  >
                    Se souvenir de moi
                  </label>
                </div>

                <div className="text-sm">
                  <a
                    href="#"
                    className="font-medium text-indigo-600 hover:text-indigo-500"
                  >
                    Mot de passe oublié?
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Se connecter
                </button>
              </div>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-[var(--bg-color)] text-[var(--text-secondary-2)]">
                    Ou continuer avec
                  </span>
                </div>
              </div>

              {/* Bouton Google Login */}
              <div className="mt-6 flex items-center justify-center w-full">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                  useOneTap // Affiche le popup "Se connecter avec Google" automatiquement
                  render={({ onClick }) => (
                    <button
                      onClick={onClick}
                      className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                    >
                      <FcGoogle className="h-5 w-5 mr-2" />
                      Se connecter avec Google
                    </button>
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default Login;
