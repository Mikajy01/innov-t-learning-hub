import { Header } from "./Header";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import Login from "./login";
import { useState } from "react";
import RegisterFormation from "./RegisterFormation";
import ScrollToTop from "./ScrollToTop";

const defaultUser = {
  name: "Jean Dupont",
  email: "jean@example.com",
  photoURL: "https://i.pravatar.cc/150?u=jean",
};
export const LayoutUser = () => {
  const [user, setUser] = useState(defaultUser);
  const [showLogin, setShowLogin] = useState(false);

  const loggedIn = (user) => {
    setUser(user);
    setShowLogin(false);
  };
  return (
    <div className="flex flex-col min-h-screen">
      <Header onLoginClick={() => setShowLogin(true)} user={user} onLogout={()=>{setUser(undefined)}} />
      <ScrollToTop/>
      <main className="flex-grow max-w-7xl mx-auto px-4 mb-8 w-full">
        <Outlet />
      </main>
      {showLogin && <Login onClose={() => setShowLogin(false)} onLogin={loggedIn} />}
      <Footer />
      <div className="fixed -z-20 top-36 -right-36 size-[20dvw] rounded-full bg-cyan-500 blur-3xl opacity-10"></div>
      <div className="fixed -z-20 -bottom-36 -left-36 size-[30dvw] rounded-full bg-indigo-200 blur-3xl opacity-15"></div>
    </div>
  );
};
//
