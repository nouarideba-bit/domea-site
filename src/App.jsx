import { MotionConfig } from 'framer-motion'
import { BarreMobile, Entete, Pied } from './components/Commun.jsx'
import { Page, usePage } from './components/Pages.jsx'
import Accueil from './components/Accueil.jsx'
import Patients from './components/Patients.jsx'
import Vivre from './components/Vivre.jsx'
import Chambre from './components/Chambre.jsx'
import Etablissements from './components/Etablissements.jsx'
import Reservation from './components/Reservation.jsx'
import Repetition from './components/Repetition.jsx'
import Projet from './components/Projet.jsx'

const VUES = { accueil: Accueil, patients: Patients, vivre: Vivre, chambre: Chambre, reservation: Reservation, repetition: Repetition, etablissements: Etablissements, projet: Projet }

// L'attribut data-page de chaque fichier .html dit quelle page afficher ;
// les pages légales, franchise et espace confidentiel suivent l'ancre de l'accueil.
export default function App() {
  const annexe = usePage()
  const page = document.documentElement.dataset.page
  const Vue = VUES[page] || Accueil
  return (
    <MotionConfig reducedMotion="user">
      <Entete page={annexe ? null : page} />
      {annexe
        ? <div id="contenu" tabIndex={-1}><Page cle={annexe} /></div>
        : <main id="contenu" tabIndex={-1} className="r-page"><Vue /></main>}
      <Pied />
      {!annexe && page !== 'reservation' && <BarreMobile page={page} />}
    </MotionConfig>
  )
}
