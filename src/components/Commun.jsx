import { useEffect, useRef, useState } from 'react'
import * as I from './Icones.jsx'
import { DELAI, EMAIL, FORMULAIRE, HORAIRES, ROUTES, TELEPHONE } from '../config.js'

const tel = `tel:${TELEPHONE.replace(/\s/g, '')}`
const PHOTOS = {
  proches: 'Un patient en fauteuil roulant partage un repas avec trois proches, devant une baie ouverte sur un jardin',
  soins: 'Une soignante auprès d’un patient en fauteuil roulant ; derrière eux, un soignant aide une patiente à marcher à la barre',
  'chambre-accueil': 'Chambre en chêne clair et vert sauge : un lit au dossier relevé, la tablette d’appel sur son bras, un fauteuil et une grande baie sur le jardin',
  'chambre-patients': 'Vue depuis le lit : un fauteuil, une table ronde avec une théière, et une grande baie ouverte sur le jardin',
  hall: 'Hall lumineux avec un comptoir d’accueil en bois',
  jardin: 'Allée de jardin bordée de lavande, avec un banc en bois',
  restaurant: 'Un patient en fauteuil roulant déjeune avec sa femme et sa fille, devant une cuisine ouverte et un jardin',
  activites: 'Deux résidents et une jeune visiteuse jouent à un jeu de société au salon, devant une bibliothèque et un jardin',
  repetition: 'Une patiente s’exerce à monter trois marches avec une professionnelle de santé, dans un appartement aux équipements réglables',
  'tablette-lit': 'Vue depuis l’oreiller : une tablette sur bras articulé affiche douze grands pictogrammes, dont l’appel à la réception',
  'lit-chene': 'Lit en chêne clair, dossier relevé, avec une petite barrière de chaque côté et une tablette de repas au-dessus',
  residence: 'Façade du bâtiment et salon de jardin au soleil',
}

export function Photo({ nom, hauteur, tot }) {
  return <img className="r-photo" src={`./photos/opt/${nom}.webp${nom === 'hall' ? '?v=2' : ''}`} alt={PHOTOS[nom]} style={{ height: hauteur }}
    loading={tot ? 'eager' : 'lazy'} fetchPriority={tot ? 'high' : undefined} />
}

// Lien vers une section : défile sur place si elle existe dans la page, sinon ouvre l'accueil à cette section.
export function Ancre({ vers, children, ...reste }) {
  function aller(e) {
    const cible = document.getElementById(vers)
    if (!cible) return
    e.preventDefault()
    cible.scrollIntoView()
    cible.setAttribute('tabindex', '-1')
    cible.focus({ preventScroll: true })
  }
  return <a href={`./#${vers}`} onClick={aller} {...reste}>{children}</a>
}

export function Section({ fond = '', id, titre, large, children, ...reste }) {
  return (
    <section id={id} className={`r-section ${fond}`} {...reste}>
      <div className={`r-large ${large || 'r-pile'}`}>
        {titre && <h2>{titre}</h2>}
        {children}
      </div>
    </section>
  )
}

export const Bloc = ({ titre, picto, children }) => <div className="r-bloc">{picto && <img className="r-picto" src={`./pictos/${picto}.svg`} alt="" width="76" height="76" loading="lazy" />}<h3>{titre}</h3>{children}</div>
export const Chiffre = ({ v, children }) => <div className="r-chiffre"><strong>{v}</strong><p>{children}</p></div>

export function Heros({ surtitre, titre, texte, photo, legende = 'Image d’illustration', media, children }) {
  return (
    <section className="r-section r-sable r-heros" id="haut">
      <div className="r-large r-duo">
        <div className="r-pile r-serre">
          <p className="r-sur">{surtitre}</p>
          <h1>{titre}</h1>
          <p className="r-chapo">{texte}</p>
          <div className="r-actions">{children}</div>
        </div>
        <figure>{media || <Photo nom={photo} tot />}<figcaption>{legende}</figcaption></figure>
      </div>
    </section>
  )
}

// Vidéo d'ambiance sans son, en boucle. Le bouton permet de l'arrêter ; elle ne démarre pas seule si le visiteur a réduit les animations.
export function VideoAmbiance({ large, mobile, affiche, description }) {
  const video = useRef(null)
  const [lecture, setLecture] = useState(false)
  useEffect(() => {
    const v = video.current
    v.muted = true
    v.src = window.innerWidth < 900 ? mobile : large
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
  }, [large, mobile])
  return (
    <div className="r-ambiance">
      <video ref={video} poster={affiche} loop muted playsInline preload="metadata" width="1920" height="1080" role="img" aria-label={description}
        onPlay={() => setLecture(true)} onPause={() => setLecture(false)} />
      <button type="button" onClick={() => (lecture ? video.current.pause() : video.current.play())}>{lecture ? 'Mettre en pause' : 'Lire la vidéo'}</button>
    </div>
  )
}

const MENU = [['patients', 'Patients et proches'], ['vivre', 'La vie sur place'], ['chambre', 'Votre chambre'], ['reservation', 'Réservation'], ['etablissements', 'Établissements'], ['projet', 'Le projet']]

export function Entete({ page }) {
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)
  const action = page === 'etablissements' ? 'Échanger' : 'Être rappelé'
  useEffect(() => {
    const touche = (e) => e.key === 'Escape' && fermer()
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [])
  return (
    <>
      <a className="r-evitement" href="#contenu" onClick={(e) => { e.preventDefault(); document.getElementById('contenu')?.focus() }}>Aller au contenu</a>
      <header className="r-entete">
        <div className="r-large">
          <a href={ROUTES.accueil} className="r-logo">
            <I.Logo /><span><b>DOMEA</b>{' '}<i>L’art de se rétablir</i></span><span className="r-cache">, accueil</span>
          </a>
          <button type="button" className="r-burger" aria-expanded={ouvert} aria-controls="r-menu" onClick={() => setOuvert(!ouvert)}>{ouvert ? 'Fermer' : 'Menu'}</button>
          <nav id="r-menu" className={ouvert ? 'ouvert' : ''} aria-label="Navigation principale">
            {MENU.map(([cle, nom]) => <a key={cle} href={ROUTES[cle]} aria-current={page === cle ? 'page' : undefined}>{nom}</a>)}
          </nav>
          {TELEPHONE && <a className="r-tel" href={tel}>{TELEPHONE}</a>}
          <Ancre vers="contact" className="r-bouton r-petit r-entete-action">{action}</Ancre>
        </div>
      </header>
    </>
  )
}

export function BarreMobile({ page }) {
  return (
    <div className="r-barre">
      {TELEPHONE ? <a className="r-bouton r-contour" href={tel}>Appeler</a> : <a className="r-bouton r-contour" href={`mailto:${EMAIL}`}>Écrire</a>}
      <Ancre vers="contact" className="r-bouton">{page === 'etablissements' ? 'Échanger' : 'Être rappelé'}</Ancre>
    </div>
  )
}

const PROFILS = ['Patient ou proche', 'Établissement de santé', 'Mutuelle ou assureur', 'Investisseur ou partenaire', 'Presse']

export function Contact({ titre, texte, bouton = 'Être rappelé', profil = PROFILS[0], organisation }) {
  const [etat, setEtat] = useState('') // '', envoi, recu, messagerie, erreur

  function parMessagerie(f) {
    const corps = [
      `Demande : ${bouton}`,
      `Profil : ${f.get('PROFIL')}`,
      `Nom : ${f.get('NOM')}`,
      f.get('ETABLISSEMENT') ? `Établissement : ${f.get('ETABLISSEMENT')}` : null,
      `E-mail : ${f.get('EMAIL')}`,
      f.get('TELEPHONE') ? `Téléphone : ${f.get('TELEPHONE')}` : null,
      f.get('MESSAGE') ? `\n${f.get('MESSAGE')}` : null,
    ].filter((l) => l !== null).join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${bouton} · ${f.get('PROFIL')} · site DOMEA`)}&body=${encodeURIComponent(corps)}`
    setEtat('messagerie')
  }

  // Envoi direct par Brevo s'il est réglé dans config.js ; sinon, e-mail préparé dans la messagerie du visiteur.
  async function envoyer(e) {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    if (!FORMULAIRE) return parMessagerie(f)
    f.append('DEMANDE', bouton)
    f.append('locale', 'fr')
    setEtat('envoi')
    try {
      const r = await fetch(`${FORMULAIRE}?isAjax=1`, { method: 'POST', body: f })
      const rep = await r.json()
      // Sans message de confirmation, Brevo a écarté l'envoi (filtre antirobot) même s'il répond « success »
      if (!r.ok || !rep.success || !rep.message) throw new Error('refus')
      form.reset()
      setEtat('recu')
    } catch {
      setEtat('erreur')
    }
    return undefined
  }

  return (
    <section id="contact" className="r-section r-nuit">
      <div className="r-large r-duo r-haut">
        <div className="r-pile r-serre">
          <h2>{titre}</h2>
          <p>{texte}</p>
          {TELEPHONE && <p><strong>Téléphone</strong><br /><a href={tel}>{TELEPHONE}</a>{HORAIRES && <><br />{HORAIRES}</>}</p>}
          <p><strong>E-mail</strong><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p className="r-urgence">Urgence médicale : appelez le <strong>15</strong> ou le <strong>112</strong>.</p>
        </div>
        <form className="r-form" onSubmit={envoyer}>
          <fieldset>
            <legend>Vous êtes</legend>
            {PROFILS.map((p) => <label key={p} className="r-radio"><input type="radio" name="PROFIL" value={p} defaultChecked={p === profil} />{p}</label>)}
          </fieldset>
          {organisation && <label>Établissement (obligatoire)<input name="ETABLISSEMENT" maxLength="200" autoComplete="organization" required /></label>}
          <label>Nom (obligatoire)<input name="NOM" maxLength="200" autoComplete="name" required /></label>
          <label>E-mail (obligatoire, exemple : nom@domaine.fr)<input type="email" name="EMAIL" autoComplete="email" required /></label>
          <label>Téléphone (pour être rappelé)<input type="tel" name="TELEPHONE" maxLength="40" autoComplete="tel" /></label>
          <label>Message (facultatif, 500 caractères au plus)<textarea name="MESSAGE" rows="3" maxLength="500" /></label>
          <p className="r-note">N’indiquez aucune information médicale.{DELAI && ` Réponse sous ${DELAI}.`}{!FORMULAIRE && ' Le bouton ouvre votre messagerie avec un message prêt à envoyer.'}</p>
          {/* Piège à robots de Brevo : doit rester vide */}
          <input type="text" name="email_address_check" hidden tabIndex={-1} autoComplete="off" />
          <button className="r-bouton" type="submit" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Envoi…' : bouton}</button>
          <p role="status" className="r-note">
            {etat === 'recu' && <strong>Merci, votre demande est bien arrivée. Nous revenons vers vous.</strong>}
            {etat === 'messagerie' && <>Il reste à envoyer le message depuis votre messagerie. Si rien ne s’affiche, écrivez à {EMAIL}.</>}
            {etat === 'erreur' && <>L’envoi n’a pas fonctionné et rien n’a été perdu : vos réponses sont toujours là. Réessayez, ou écrivez à <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
          </p>
          <p className="r-note"><a href="./#donnees-personnelles">Données personnelles</a></p>
        </form>
      </div>
    </section>
  )
}

const LIENS_PIED = [
  ['./#questions', 'Questions fréquentes'],
  [ROUTES.repetition, 'La Répétition générale'],
  ['./#mentions-legales', 'Informations légales'],
  ['./#donnees-personnelles', 'Données personnelles'],
  ['./#accessibilite', 'Accessibilité'],
  ['./#tarifs-et-conditions', 'Tarifs et conditions'],
  ['./#ia-responsable', 'IA responsable'],
  ['./#cookies', 'Cookies'],
  ['./#signaler-un-contenu', 'Signaler un contenu'],
  ['./#plan-du-site', 'Plan du site'],
  ['./#devenir-franchise', 'Devenir franchisé'],
  ['./#espace-confidentiel', 'Espace confidentiel'],
]

export function Pied() {
  return (
    <footer className="r-pied">
      <div className="r-large r-pile r-serre">
        <ul>{LIENS_PIED.map(([h, l]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
        <p>
          DOMEA est un projet d’hébergement de convalescence, en préparation. Les soins y seront assurés par une HAD partenaire et les
          professionnels qu’elle coordonne ; DOMEA n’est pas un établissement de santé et ne réalise aucun soin. Les tarifs et chiffres présentés
          sont indicatifs et issus du prévisionnel du projet. Les photos sont des visuels d’intention.
        </p>
        <p>
          <strong>Urgence médicale : appelez le 15 ou le 112.</strong> Ce site ne remplace pas l’avis de votre médecin.
        </p>
        <p>DOMEA, 51 rue de Ponthieu, 75008 Paris (adresse administrative, pas de lieu d’accueil). <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p>© Domea {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
