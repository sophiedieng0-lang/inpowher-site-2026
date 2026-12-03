import { Navigate, Route, Routes } from "react-router";
import EllesLOntFait from "./pages/EllesLOntFait";
import Histoire from "./pages/Histoire";
import Home from "./pages/Home";
import Parcours from "./pages/Parcours";
import ParcoursIndex from "./pages/ParcoursIndex";
import Studio from "./pages/Studio";
import Trip from "./pages/Trip";
import Ecole from "./pages/Ecole";
import Outils from "./pages/Outils";
import BusinessSchool from "./pages/BusinessSchool";
import { estEcole } from "./lib/domaine";

export default function App() {
  /* Un seul site, deux portes. Sur school.inpowher.org la racine affiche
     l'école ; sur inpowher.org elle affiche la page d'accueil habituelle.
     Le reste des routes fonctionne sur les deux domaines. */
  const ecole = estEcole();

  return (
    <Routes>
      <Route path="/" element={ecole ? <BusinessSchool /> : <Home />} />
      <Route path="/business-school" element={<BusinessSchool />} />
      <Route path="/parcours" element={<ParcoursIndex />} />
      <Route path="/parcours/:id" element={<Parcours />} />
      <Route path="/studio" element={<Studio />} />
      <Route path="/elles-l-ont-fait" element={<EllesLOntFait />} />
      <Route path="/histoire" element={<Histoire />} />
      <Route path="/trip" element={<Trip />} />
      <Route path="/ecole" element={<Ecole />} />
      <Route path="/outils" element={<Outils />} />

      {/* Anciennes adresses : on ne casse aucun lien déjà partagé */}
      <Route path="/use-cases" element={<Navigate to="/elles-l-ont-fait" replace />} />
      <Route path="/parcours/lancer" element={<Navigate to="/parcours/starther" replace />} />
      <Route path="/parcours/croissance" element={<Navigate to="/parcours/scalher" replace />} />
      <Route path="/parcours/side-hustle" element={<Navigate to="/parcours/nexther" replace />} />

      <Route path="*" element={<Home />} />
    </Routes>
  );
}
