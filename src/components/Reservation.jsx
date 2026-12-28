import { useEffect, useRef, useState } from 'react'
import { Contact, Section } from './Commun.jsx'

// Démonstration du parcours de réservation : tout reste dans la page, rien n'est envoyé ni enregistré.
const TARIFS = { avant: 130, apres: 374, proche: 110 }
const ETAPES = ['Votre séjour', 'Votre proche', 'Vos coordonnées', 'Vérification']
const HISTOIRE = [
  'Jeanne se fait opérer dans une semaine. Elle indique la date : son séjour se construit tout seul.',
  'Son mari Paul l’accompagne. Il reste sur place, même la nuit où Jeanne est à l’hôpital.',
  'Quatre lignes suffisent. Aucune information médicale n’est demandée.',
  'Jeanne relit ses dates et son prix, puis envoie sa demande. Elle ne paie rien à cette étape.',
  'La demande est partie. Jeanne voit la suite et sait qui fait quoi.',
]

const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const enChamp = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const lire = (s) => { const [a, m, j] = s.split('-').map(Number); return a > 2000 && m && j ? new Date(a, m - 1, j) : null }
const dire = (d) => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
const euros = (n) => `${n.toLocaleString('fr-FR')}\u00a0€`
const nuits = (n) => `${n}\u00a0nuit${n > 1 ? 's' : ''}`

// Exemple : arrivée dans une semaine, opération le lendemain (reportée au lundi si elle tombe un week-end).
function exemple() {
  let op = plus(new Date(), 8)
  while (op.getDay() === 0 || op.getDay() === 6) op = plus(op, 1)
  return {
    operation: enChamp(op), veille: true, apres: 2, proche: true, nuitOperation: true, couchage: 'Chambre accompagnant',
    nom: 'Jeanne Martin', telephone: '06 39 98 12 34', email: 'jeanne@exemple.fr', nomProche: 'Paul Martin',
  }
}

function calculer(s) {
  const op = lire(s.operation)
  if (!op) return null
  const jours = []
  if (s.veille) jours.push({ d: plus(op, -1), t: 'Arrivée chez DOMEA', nuit: 'DOMEA' })
  jours.push({ d: op, t: s.veille ? 'Opération, vous rejoignez le bloc à pied' : 'Opération', nuit: 'Hôpital' })
  for (let i = 1; i <= s.apres; i += 1) jours.push({ d: plus(op, i), t: i === 1 ? 'Installation chez DOMEA, soins par l’HAD' : 'Convalescence, soins par l’HAD', nuit: 'DOMEA' })
  jours.push({ d: plus(op, s.apres + 1), t: 'Retour à la maison', nuit: null })
  const nProche = s.proche ? s.apres + (s.veille ? 1 : 0) + (s.veille && s.nuitOperation ? 1 : 0) : 0
  const lignes = [
    s.veille && ['Avant l’opération', `${nuits(1)} × ${euros(TARIFS.avant)} TTC`, TARIFS.avant],
    ['Convalescence, pension complète', `${nuits(s.apres)} × ${euros(TARIFS.apres)} TTC`, s.apres * TARIFS.apres],
    s.proche && ['Votre proche', `${nuits(nProche)} × ${euros(TARIFS.proche)} TTC`, nProche * TARIFS.proche],
  ].filter(Boolean)
  return { op, jours, lignes, total: lignes.reduce((t, l) => t + l[2], 0), arrivee: jours.find((j) => j.nuit === 'DOMEA').d, depart: jours[jours.length - 1].d }
}

const Choix = ({ nom, valeur, actuel, choisir, titre, texte }) => (
  <label className={`r-choix ${valeur === actuel ? 'actif' : ''}`}>
    <input type="radio" name={nom} checked={valeur === actuel} onChange={() => choisir(valeur)} />
    <span><strong>{titre}</strong>{texte && <small>{texte}</small>}</span>
  </label>
)

export default function Reservation() {
  const [s, setS] = useState(exemple)
  const [etape, setEtape] = useState(0) // 0 à 3, puis 4 = confirmation
  const [demo, setDemo] = useState(false)
  const titre = useRef(null)
  const carte = useRef(null)
  const parPersonne = useRef(false)
  const c = calculer(s)
  const maj = (champ) => (v) => { setDemo(false); setS((x) => ({ ...x, [champ]: v })) }
  const saisir = (champ) => (e) => maj(champ)(e.target.value)

  // La démonstration avance seule ; toute action du visiteur l'arrête.
  useEffect(() => {
    if (!demo) return undefined
    const t = setTimeout(() => (etape < 4 ? setEtape(etape + 1) : setDemo(false)), 6000)
    return () => clearTimeout(t)
  }, [demo, etape])

  useEffect(() => {
    if (!parPersonne.current) return
    parPersonne.current = false
    titre.current?.focus({ preventScroll: true })
    if (carte.current.getBoundingClientRect().top < 0) carte.current.scrollIntoView()
  }, [etape])

  const aller = (n) => { setDemo(false); parPersonne.current = true; setEtape(n) }
  function lancer() { setS(exemple()); setEtape(0); setDemo(true); carte.current.scrollIntoView() }
  function valider(e) { e.preventDefault(); if (c) aller(etape + 1) }

  return (
    <>
      <section className="r-section r-sable r-heros" id="haut">
        <div className="r-large r-pile">
          <div className="r-pile r-serre">
            <p className="r-sur">Réservation, démonstration</p>
            <h1>Réserver sera aussi simple que ça.</h1>
            <p className="r-chapo">Une date d’opération, un proche, quatre lignes. Regardez l’exemple de Jeanne, ou essayez avec vos propres dates.</p>
            <div className="r-actions r-toujours">
              <button type="button" className="r-bouton" onClick={demo ? () => setDemo(false) : lancer}>{demo ? 'Mettre en pause' : 'Voir la démonstration (30 s)'}</button>
            </div>
          </div>

          <p className="r-avis"><strong>Démonstration.</strong> L’ouverture de DOMEA est visée en 2028 : aucune réservation n’est possible aujourd’hui. Rien de ce que vous saisissez ici n’est envoyé ni enregistré.</p>

          <div className="r-resa" ref={carte}>
            <div className="r-resa-carte">
              <ol className="r-pas">
                {ETAPES.map((nom, i) => (
                  <li key={nom} className={i < etape ? 'fait' : i === etape ? 'ici' : ''} aria-current={i === etape ? 'step' : undefined}>
                    <span className="r-pas-n">{i < etape ? '✓' : i + 1}</span><span className="r-pas-nom">{nom}</span>
                  </li>
                ))}
              </ol>
              <p className="r-histoire" aria-live="polite">{HISTOIRE[etape]}</p>

              <form onSubmit={valider} className="r-etape" key={etape}>
                <h2 ref={titre} tabIndex={-1}>{['Quand êtes-vous opéré ?', 'Venez-vous accompagné ?', 'Comment vous joindre ?', 'Tout est bon ?', 'Votre demande est envoyée'][etape]}</h2>

                {etape === 0 && (
                  <>
                    <label className="r-champ">Date de l’opération (obligatoire)<input type="date" required value={s.operation} onChange={saisir('operation')} /></label>
                    <fieldset><legend>La nuit d’avant</legend>
                      <Choix nom="veille" valeur actuel={s.veille} choisir={maj('veille')} titre="Je dors chez DOMEA la veille" texte="Sans trajet le matin de l’opération" />
                      <Choix nom="veille" valeur={false} actuel={s.veille} choisir={maj('veille')} titre="J’arrive directement à l’hôpital" />
                    </fieldset>
                    <div className="r-champ" role="group" aria-labelledby="r-nuits">
                      <span id="r-nuits">Nuits après votre sortie de l’hôpital</span>
                      <div className="r-compte">
                        <button type="button" aria-label="Une nuit de moins" disabled={s.apres <= 1} onClick={() => maj('apres')(s.apres - 1)}>−</button>
                        <output aria-live="polite">{nuits(s.apres)}</output>
                        <button type="button" aria-label="Une nuit de plus" disabled={s.apres >= 10} onClick={() => maj('apres')(s.apres + 1)}>+</button>
                      </div>
                    </div>
                  </>
                )}

                {etape === 1 && (
                  <>
                    <fieldset><legend>Un proche reste avec vous</legend>
                      <Choix nom="proche" valeur actuel={s.proche} choisir={maj('proche')} titre="Oui, une personne m’accompagne" texte={`${euros(TARIFS.proche)} la nuit`} />
                      <Choix nom="proche" valeur={false} actuel={s.proche} choisir={maj('proche')} titre="Non, je viens seul" texte="Un proche pourra être ajouté plus tard" />
                    </fieldset>
                    {s.proche && (
                      <fieldset><legend>Où dort-il ?</legend>
                        <Choix nom="couchage" valeur="Chambre accompagnant" actuel={s.couchage} choisir={maj('couchage')} titre="Dans une chambre accompagnant" texte="Une chambre à lui, dans l’hôtel" />
                        <Choix nom="couchage" valeur="Lit d’appoint" actuel={s.couchage} choisir={maj('couchage')} titre="Dans ma chambre, sur un lit d’appoint" />
                      </fieldset>
                    )}
                    {s.proche && s.veille && (
                      <label className="r-case"><input type="checkbox" checked={s.nuitOperation} onChange={(e) => maj('nuitOperation')(e.target.checked)} />Il reste aussi la nuit de l’opération, pendant que je suis à l’hôpital</label>
                    )}
                  </>
                )}

                {etape === 2 && (
                  <>
                    <label className="r-champ">Votre nom (obligatoire)<input required value={s.nom} onChange={saisir('nom')} autoComplete="off" /></label>
                    <label className="r-champ">Téléphone (obligatoire)<input required type="tel" value={s.telephone} onChange={saisir('telephone')} autoComplete="off" /></label>
                    <label className="r-champ">E-mail (obligatoire, exemple : nom@domaine.fr)<input required type="email" value={s.email} onChange={saisir('email')} autoComplete="off" /></label>
                    {s.proche && <label className="r-champ">Nom de votre proche (obligatoire)<input required value={s.nomProche} onChange={saisir('nomProche')} autoComplete="off" /></label>}
                    <p className="r-note">Toutes les chambres sont accessibles PMR : vous n’avez rien à demander. Vos besoins de santé se règlent avec l’HAD, jamais ici.</p>
                  </>
                )}

                {etape === 3 && c && (
                  <dl className="r-recap">
                    <div><dt>Séjour</dt><dd>Du {dire(c.arrivee)} au {dire(c.depart)}<button type="button" onClick={() => aller(0)}>Modifier<span className="r-cache"> le séjour</span></button></dd></div>
                    <div><dt>Opération</dt><dd>Le {dire(c.op)}, nuit à l’hôpital</dd></div>
                    <div><dt>Accompagnant</dt><dd>{s.proche ? `${s.nomProche}, ${s.couchage.toLowerCase()}` : 'Aucun'}<button type="button" onClick={() => aller(1)}>Modifier<span className="r-cache"> l’accompagnant</span></button></dd></div>
                    <div><dt>Contact</dt><dd>{s.nom}, {s.telephone}<button type="button" onClick={() => aller(2)}>Modifier<span className="r-cache"> le contact</span></button></dd></div>
                    <div><dt>À payer maintenant</dt><dd><strong>0 €</strong></dd></div>
                  </dl>
                )}

                {etape === 4 && (
                  <>
                    <ol className="r-suite">
                      <li className="fait"><strong>Demande reçue</strong><span>Vous recevez un récapitulatif par e-mail.</span></li>
                      <li><strong>L’hôpital et l’HAD donnent leur accord</strong><span>DOMEA les contacte. L’HAD confirme votre admission selon ses critères.</span></li>
                      <li><strong>Votre chambre est confirmée</strong><span>Vous recevez vos horaires et le nom de la personne qui vous accueille.</span></li>
                      <li><strong>Un appel la veille de votre arrivée</strong><span>Pour répondre à vos dernières questions.</span></li>
                    </ol>
                    <p className="r-note">Fin de la démonstration : aucune demande n’a été envoyée.</p>
                  </>
                )}

                <div className="r-etape-bas">
                  {etape > 0 && etape < 4 && <button type="button" className="r-bouton r-contour" onClick={() => aller(etape - 1)}>Retour</button>}
                  {etape < 4 && <button type="submit" className="r-bouton">{etape === 3 ? 'Envoyer ma demande' : 'Continuer'}</button>}
                  {etape === 4 && <button type="button" className="r-bouton r-contour" onClick={() => aller(0)}>Recommencer avec mes dates</button>}
                </div>
              </form>
            </div>

            <aside className="r-resa-resume" aria-label="Votre séjour en résumé">
              <h2>Votre séjour</h2>
              {c ? (
                <>
                  <ol className="r-frise">
                    {c.jours.map((j) => (
                      <li key={enChamp(j.d)} className={j.nuit === 'DOMEA' ? 'domea' : j.nuit ? 'hopital' : 'retour'}>
                        <strong>{dire(j.d)}</strong><span>{j.t}</span>{j.nuit && <em>{j.nuit === 'DOMEA' ? 'Nuit chez DOMEA' : 'Nuit à l’hôpital'}</em>}
                      </li>
                    ))}
                  </ol>
                  <table className="r-prix-table">
                    <caption className="r-cache">Détail du prix indicatif de votre séjour</caption>
                    <tbody>{c.lignes.map(([n, d, t]) => <tr key={n}><th scope="row">{n}<small>{d}</small></th><td>{euros(t)}</td></tr>)}</tbody>
                    <tfoot><tr><th scope="row">Total indicatif TTC</th><td>{euros(c.total)}</td></tr></tfoot>
                  </table>
                  <p>Hors soins. Prix indicatifs, toutes taxes comprises. Les soins sont facturés par l’HAD et pris en charge par l’Assurance Maladie selon vos droits ; votre mutuelle peut participer à l’hébergement.</p>
                </>
              ) : <p>Indiquez la date de votre opération pour voir votre séjour.</p>}
            </aside>
          </div>
        </div>
      </section>

      <Section titre="Pourquoi c’est plus simple">
        <div className="r-trois">
          <div className="r-bloc"><h3>Une seule date à connaître</h3><p>Celle de l’opération. L’arrivée, les nuits et le retour se calculent autour d’elle.</p></div>
          <div className="r-bloc"><h3>Un seul interlocuteur</h3><p>DOMEA fait le lien avec l’hôpital et l’HAD. Vous n’avez pas à coordonner les plannings.</p></div>
          <div className="r-bloc"><h3>Un prix visible tout de suite</h3><p>Le total se met à jour à chaque choix, avant de donner vos coordonnées.</p></div>
        </div>
      </Section>

      <Contact titre="Être prévenu de l’ouverture des réservations" texte="Laissez vos coordonnées : nous vous écrirons quand les premières chambres pourront être réservées." bouton="Me prévenir" />
    </>
  )
}
