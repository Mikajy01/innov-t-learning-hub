import { createServer } from "miragejs";

export function makeServer({ environment = "development" } = {}) {
  return createServer({
    environment,

    routes() {
      this.namespace = "api";

      this.get("/formations", (schema, request) => {
        const domaineParam = request.queryParams.domaines;
        const niveau = request.queryParams.niveau;
        const types = request.queryParams.types?.split(",") || [];
        const upcoming = request.queryParams.upcoming === "true";
        const q = (request.queryParams.q || "").toLowerCase();

        const data = [
          {
        domaine: "Développement Web",
        items: [
          {
            id: "1",
            photoURL: "/images/formations/1.jpg",
            titre: "React Avancé",
            description: "Approfondir vos compétences React.",
            duree: "6 semaines",
            type: "En ligne",
            inscrits: 120,
            dateDebut: "2024-07-01",
            droitInscription: 150,
            niveau: "Avancé",
          },
          {
            id: "2",
            photoURL: "/images/formations/2.jpg",
            titre: "Node.js & Express",
            description: "Créez des API robustes avec Node.js.",
            duree: "4 semaines",
            type: "Présentiel",
            inscrits: 80,
            dateDebut: "2024-08-15",
            droitInscription: 120,
            niveau: "Intermédiaire",
          },
          {
            id: "3",
            photoURL: "/images/formations/3.jpg",
            titre: "Vue.js Essentials",
            description: "Maîtrisez les bases de Vue.js.",
            duree: "5 semaines",
            type: "En ligne",
            inscrits: 60,
            dateDebut: "2024-09-10",
            droitInscription: 100,
            niveau: "Débutant",
          },
        ],
          },
          {
        domaine: "Data Science",
        items: [
          {
            id: "4",
            photoURL: "/images/formations/3.jpg",
            titre: "Python pour la Data Science",
            description: "Analysez des données avec Python.",
            duree: "8 semaines",
            type: "En ligne",
            inscrits: 150,
            dateDebut: "2024-07-20",
            droitInscription: 200,
            niveau: "Débutant",
          },
          {
            id: "5",
            photoURL: "/images/formations/22.jpg",
            titre: "Machine Learning Avancé",
            description: "Approfondissez vos connaissances en ML.",
            duree: "10 semaines",
            type: "Présentiel",
            inscrits: 40,
            dateDebut: "2024-10-01",
            droitInscription: 300,
            niveau: "Avancé",
          },
        ],
          },
          {
        domaine: "Cybersécurité",
        items: [
          {
            id: "6",
            photoURL: "/images/formations/1.jpg",
            titre: "Introduction à la Cybersécurité",
            description: "Les bases pour protéger vos systèmes.",
            duree: "3 semaines",
            type: "En ligne",
            inscrits: 90,
            dateDebut: "2024-08-05",
            droitInscription: 80,
            niveau: "Débutant",
          },
          {
            id: "7",
            photoURL: "/images/formations/1.jpg",
            titre: "Sécurité des Applications Web",
            description: "Protégez vos applications contre les attaques.",
            duree: "6 semaines",
            type: "Présentiel",
            inscrits: 35,
            dateDebut: "2024-09-15",
            droitInscription: 180,
            niveau: "Intermédiaire",
          },
        ],
          },
        ];

        const result = data
          .filter((group) => {
            if (!domaineParam) return true;
            return group.domaine === domaineParam;
          })
          .map((group) => {
            const items = group.items.filter((item) => {
              if (niveau && item.niveau !== niveau) return false;
              if (types.length && !types.includes(item.type)) return false;
              if (upcoming) {
                const today = new Date();
                if (new Date(item.dateDebut) < today) return false;
              }
              if (q) {
                const text = `${item.titre} ${item.description}`.toLowerCase();
                if (!text.includes(q)) return false;
              }
              return true;
            });
            return items.length ? { domaine: group.domaine, items } : null;
          })
          .filter(Boolean);

        return result;
      });

      // Endpoint pour une formation individuelle
      this.get("/formations/:id", (schema, request) => {
        const formations = 
            {
              id: "1",
              photoURL: "/images/formations/1.jpg",
              titre: "React Avancé",
              description: "Approfondir vos compétences React.",
              duree: "6 semaines",
              type: "En ligne",
              inscrits: 120,
              dateDebut: "2024-07-01",
              droitInscription: 150000,
              niveau: "Avancé",
              details: `
## Objectifs de la formation

- Approfondir les hooks avancés (\\\`useReducer\\\`, \\\`useContext\\\`, etc.)
- Maîtriser le routing avec React Router
- Utiliser React Query pour la gestion des données

## Contenu

1. **Hooks avancés**
   - useReducer
   - useCallback, useMemo
   - Context API

2. **Routing**
   - Routes imbriquées
   - Navigation dynamique

3. **State Management**
   - React Query
   - Zustand

## Public cible

Développeurs ayant déjà des bases en React souhaitant passer à un niveau avancé.

## Prérequis

- Avoir suivi une formation React de niveau débutant à intermédiaire
- Maîtriser JavaScript ES6
              `.trim(),
              images: [
  "/images/formations/1.jpg",
  "/images/formations/2.jpg"
],
            }
            // autres objets similaires...
        
        return formations;
      });
    },
  });
}
