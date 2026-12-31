import { useState } from 'react'
import { EMAIL, ROUTES } from '../config.js'
import { Contact, Section } from './Commun.jsx'
import CALQUES from './calques.json'

// Chaque objet illustré correspond à un calque (public/photos/chambre) calculé dans la même scène 3D que la chambre.
const OBJETS = [
  { cle: 'lettre', nom: 'La lettre du premier matin', texte: 'Un proche vous écrit avant l’opération. Sa lettre vous attend sur le lit, à votre réveil chez DOMEA.' },
  { cle: 'fruits', nom: 'La corbeille du marché', texte: 'Des fruits de saison, entiers, coupés ou en compote, selon ce que vous pouvez manger.' },
  { cle: 'bouquet', nom: 'Le bouquet qui dure', texte: 'Des fleurs séchées, sans eau et presque sans parfum : les fleurs fraîches ne conviennent pas toujours après une opération.' },
  { cle: 'lavande', nom: 'Le pied de lavande', texte: 'Il pousse sur la terrasse, devant votre baie. Le jour du départ, vous le rapportez chez vous.' },
  { cle: 'photos', nom: 'Vos photos', texte: 'Envoyez-les avant votre arrivée. Elles sont encadrées et posées au-dessus du lit.' },
  { cle: 'plaid', nom: 'Le plaid de la maison', texte: 'Votre couverture préférée, lavée puis posée sur le lit avant votre arrivée.' },
  { cle: 'oiseaux', nom: 'La fenêtre aux oiseaux', texte: 'Une mangeoire devant la baie, et un petit guide pour reconnaître les visiteurs depuis votre lit.' },
  { cle: 'infusion', nom: 'L’infusion du jardin', texte: 'Verveine ou menthe cueillies sur place, servies dans une théière à l’heure que vous aimez.' },
  { cle: 'livres', nom: 'Le chevet du lecteur', texte: 'Vos genres préférés, en gros caractères ou en version audio.' },
  { cle: 'enfant', nom: 'Le panier du petit visiteur', texte: 'Un doudou, des crayons et des jeux calmes, pour que les enfants aient envie de revenir.' },
]
const ATTENTIONS = [
  { cle: 'recette', picto: '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 11h20"/><path d="M9 4c0 1.5 1 1.5 1 3M14 4c0 1.5 1 1.5 1 3"/>', nom: 'La recette de famille', texte: 'Confiez-nous la recette d’un plat qui vous est cher. Le chef la prépare et l’adapte à vos besoins.' },
  { cle: 'musique', picto: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', nom: 'La musique du réveil', texte: 'Votre liste de chansons démarre doucement, à l’heure choisie sur la tablette.' },
  { cle: 'ambiance', picto: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', nom: 'Votre lumière du soir', texte: 'Teinte, intensité et heure du coucher sont réglées avant votre arrivée.' },
  { cle: 'animal', picto: '<circle cx="6.5" cy="10" r="2"/><circle cx="10" cy="5.5" r="2"/><circle cx="14" cy="5.5" r="2"/><circle cx="17.5" cy="10" r="2"/><path d="M12 12c-3 0-5.5 3.5-5.5 5.5S9 20.5 12 19.5s5.5 1 5.5-2-2.5-5.5-5.5-5.5z"/>', nom: 'Le rendez-vous au jardin', texte: 'Retrouvez votre chien ou votre chat dehors, sur un banc, avec l’accord de l’équipe soignante.' },
  { cle: 'carnet', picto: '<rect x="5" y="3" width="13" height="18" rx="2"/><path d="M9 8h5M9 12h5M9 16h3"/>', nom: 'Le carnet des petits pas', texte: 'Chaque jour, une petite victoire à écrire ou à dessiner, seul ou avec un proche.' },
  { cle: 'habitudes', picto: '<path d="M3 21h18"/><path d="M6 21V3h12v18"/><path d="M6 3l7 2.5V21"/><circle cx="11" cy="13" r="0.6"/>', nom: 'Vos habitudes', texte: 'Porte fermée ou entrouverte, réveil tardif, journal du matin : dites-nous ce qui compte.' },
]
const COMPOSITIONS = [
  ['Comme à la maison', ['photos', 'plaid', 'livres', 'recette']],
  ['Côté jardin', ['lavande', 'oiseaux', 'infusion', 'fruits']],
  ['Entouré des miens', ['lettre', 'photos', 'enfant', 'carnet']],
]
const TOUS = [...OBJETS, ...ATTENTIONS]

function Choix({ o, actif, basculer }) {
  return (
    <button type="button" className="r-envie" aria-pressed={actif} onClick={() => basculer(o.cle)}>
      {o.picto && <svg className="r-picto" viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: o.picto }} />}
      <strong>{o.nom}</strong><span>{o.texte}</span><em>{actif ? 'Choisi' : 'Ajouter'}</em>
    </button>
  )
}

export default function Chambre() {
  const [choix, setChoix] = useState(['lettre', 'fruits'])
  const basculer = (c) => setChoix((l) => (l.includes(c) ? l.filter((x) => x !== c) : [...l, c]))
  const liste = TOUS.filter((o) => choix.includes(o.cle))
  const illustres = OBJETS.filter((o) => choix.includes(o.cle))
  const corps = `Bonjour,\n\nVoici ce que j’aimerais trouver dans ma chambre DOMEA :\n${liste.map((o) => `- ${o.nom}`).join('\n')}\n\nUne autre idée :\n`
  return (
    <>
      <section className="r-section r-sable r-heros" id="haut">
        <div className="r-large r-pile">
          <div className="r-pile r-serre">
            <p className="r-sur">Votre chambre. Ouverture visée en 2028.</p>
            <h1>Une chambre à votre image.</h1>
            <p className="r-chapo">On se rétablit mieux entouré de ce que l’on aime. Choisissez quelques attentions : elles apparaissent dans la chambre.</p>
          </div>
          <div className="r-compositeur">
            <div className="r-compo-fixe">
            <div className="r-compo" role="img" aria-label={illustres.length ? `Chambre DOMEA avec : ${illustres.map((o) => o.nom.toLowerCase()).join(', ')}` : 'Chambre DOMEA, sans objet choisi'}>
              <img src="./photos/chambre/base.webp" alt="" width="1600" height="900" fetchPriority="high" />
              {OBJETS.map(({ cle }) => CALQUES[cle] && (
                <img key={cle} src={`./photos/chambre/${cle}.webp`} alt="" className={choix.includes(cle) ? 'vu' : ''} style={{ left: `${CALQUES[cle][0]}%`, top: `${CALQUES[cle][1]}%`, width: `${CALQUES[cle][2]}%` }} />
              ))}
            </div>
            <div className="r-compo-outils">
              <p><strong>Pour commencer :</strong></p>
              {COMPOSITIONS.map(([nom, l]) => <button key={nom} type="button" className="r-bouton r-contour r-petit" onClick={() => setChoix(l)}>{nom}</button>)}
              <button type="button" className="r-lien r-effacer" onClick={() => setChoix([])}>Tout retirer</button>
            </div>
            </div>
            <div className="r-compo-liste">{OBJETS.map((o) => <Choix key={o.cle} o={o} actif={choix.includes(o.cle)} basculer={basculer} />)}</div>
          </div>
        </div>
      </section>

      <Section titre="Des attentions qui ne se voient pas">
        <div className="r-envie-grille">{ATTENTIONS.map((o) => <Choix key={o.cle} o={o} actif={choix.includes(o.cle)} basculer={basculer} />)}</div>
      </Section>

      <Section fond="r-sauge" large="r-duo r-haut">
        <div className="r-pile r-serre">
          <h2>Vos envies</h2>
          <div aria-live="polite">{liste.length ? <ul className="r-envies">{liste.map((o) => <li key={o.cle}>{o.nom}</li>)}</ul> : <p>Vous n’avez encore rien choisi.</p>}</div>
          <p><a className="r-bouton" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Ma chambre DOMEA')}&body=${encodeURIComponent(corps)}`}>Envoyer mes envies par e-mail</a></p>
          <p className="r-note">Votre choix reste sur cette page tant que vous ne l’envoyez pas. N’indiquez aucune information médicale.</p>
        </div>
        <div className="r-pile r-serre">
          <h3>Joli, et sans risque</h3>
          <ul className="r-envies">
            <li>L’HAD dit ce qui convient à votre état : aliments, plantes, textiles.</li>
            <li>Aucune bougie : la lumière d’ambiance se règle sur la tablette.</li>
            <li>Rien ne traîne au sol, pour circuler sans risque de chute.</li>
            <li>Les textiles venus de chez vous sont lavés avant d’entrer dans la chambre.</li>
          </ul>
          <p className="r-note">Attentions envisagées pour l’ouverture. Celles comprises dans le séjour et celles en supplément seront précisées avant toute réservation. Image 3D d’intention : l’aménagement définitif pourra différer.</p>
          <a className="r-lien" href={ROUTES.vivre}>Visiter la chambre à 360°</a>
        </div>
      </Section>

      <Contact titre="Une autre idée pour votre chambre ?" texte="Racontez-nous ce qui vous ferait du bien pendant une convalescence. Le projet se prépare : c’est le bon moment pour en tenir compte." bouton="Envoyer mon idée" />
    </>
  )
}
