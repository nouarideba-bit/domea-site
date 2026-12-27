import { useState } from 'react'
import { Ancre, Bloc, Contact, Heros, Section } from './Commun.jsx'
import { ROUTES } from '../config.js'

// Simulateur : les réglages restent dans la page, rien n'est envoyé ni enregistré.
const DOUCHES = {
  plain: { nom: 'Douche de plain-pied', h: 0, geste: 'Entrer dans la douche et en sortir sur un sol mouillé', question: 'Un siège de douche serait-il utile les premiers jours ?' },
  bac: { nom: 'Douche avec un bac', h: 15, geste: 'Passer le rebord du bac de douche', question: 'Une barre d’appui à l’entrée de la douche serait-elle utile ?' },
  baignoire: { nom: 'Baignoire', h: 50, geste: 'Entrer dans la baignoire et en sortir', question: 'Faut-il une planche de bain, ou une autre solution pour les premières semaines ?' },
}
const RAMPES = { aucune: 'Aucune rampe', un: 'D’un seul côté', deux: 'Des deux côtés' }
const E = 1.45 // pixels par centimètre
const SOL = 292

function Dessin({ marches, rampe, lit, douche }) {
  const larg = 44
  const haut = 17 * E
  const top = SOL - marches * haut
  const fin = 40 + marches * larg
  const hLit = lit * E
  const hBac = DOUCHES[douche].h * E
  const rampes = rampe === 'aucune' ? 0 : rampe === 'un' ? 1 : 2
  return (
    <svg viewBox="0 0 940 330" role="img" aria-label={`Studio réglé : ${marches === 0 ? 'aucune marche' : `${marches} marche${marches > 1 ? 's' : ''}`}, ${RAMPES[rampe].toLowerCase()}, lit à ${lit} centimètres, ${DOUCHES[douche].nom.toLowerCase()}`}>
      <rect x="0" y="0" width="940" height={SOL} fill="#f3f0ea" />
      <rect x="0" y={SOL} width="940" height="38" fill="#d9c4a4" />
      <path d={`M310 0V${SOL}M650 0V${SOL}`} stroke="#fff" strokeWidth="8" />

      <g fill="#c79a6b">
        {Array.from({ length: marches }, (_, i) => <rect key={i} x={40 + i * larg} y={SOL - (i + 1) * haut} width={fin + 40 - (40 + i * larg)} height={(i + 1) * haut} stroke="#8a6238" strokeWidth="2" />)}
      </g>
      {marches > 0 && Array.from({ length: rampes }, (_, i) => (
        <path key={i} d={`M${40 + i * 9} ${SOL - i * 6}V${SOL - 90 * E * 0.85 - i * 6}L${fin + i * 9} ${top - 90 * E * 0.85 + haut - i * 6}V${top - i * 6}`} fill="none" stroke={i ? '#7d8f69' : '#22324d'} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      ))}

      <g>
        <path d={`M370 ${SOL}V${SOL - hLit + 34}M588 ${SOL}V${SOL - hLit + 34}`} stroke="#8a6238" strokeWidth="9" />
        <rect x="356" y={SOL - hLit + 24} width="246" height="14" rx="4" fill="#c79a6b" />
        <rect x="358" y={SOL - hLit} width="242" height="26" rx="9" fill="#fff" stroke="#cfc8b9" strokeWidth="2" />
        <rect x="430" y={SOL - hLit - 5} width="172" height="24" rx="9" fill="#9aab86" />
        <rect x="364" y={SOL - hLit - 18} width="54" height="22" rx="10" fill="#fff" stroke="#cfc8b9" strokeWidth="2" />
        <path d={`M350 ${SOL}V${SOL - hLit - 58}`} stroke="#8a6238" strokeWidth="10" strokeLinecap="round" />
        <path d={`M624 ${SOL}V${SOL - hLit}M617 ${SOL}h14M617 ${SOL - hLit}h14`} stroke="#a8492f" strokeWidth="3" />
      </g>

      <g>
        <rect x="690" y="60" width="210" height={SOL - 60} fill="#e4ebe9" />
        <path d="M862 230V92q0-14-14-14h-16" fill="none" stroke="#7d8591" strokeWidth="6" strokeLinecap="round" />
        <path d="M818 80h28l6 12h-40z" fill="#7d8591" />
        {hBac > 0 && <rect x="690" y={SOL - hBac} width="210" height={hBac} rx={hBac > 40 ? 14 : 4} fill="#fff" stroke="#9aa3ad" strokeWidth="3" />}
        {hBac === 0 && <path d={`M690 ${SOL + 2}h210`} stroke="#7d8f69" strokeWidth="6" />}
        {hBac > 0 && <path d={`M676 ${SOL}V${SOL - hBac}M669 ${SOL}h14M669 ${SOL - hBac}h14`} stroke="#a8492f" strokeWidth="3" />}
      </g>

      <g fontFamily="var(--sans)" fontSize="19" fontWeight="600" fill="#22324d">
        <text x="40" y="32">{marches === 0 ? 'Entrée sans marche' : `${marches} marche${marches > 1 ? 's' : ''}`}</text>
        <text x="345" y="32">Lit à {lit} cm</text>
        <text x="690" y="32">{DOUCHES[douche].nom}</text>
      </g>
    </svg>
  )
}

function Reglage({ legende, options, actuel, choisir }) {
  return (
    <fieldset className="r-reglage"><legend>{legende}</legend>
      <div>{Object.entries(options).map(([cle, nom]) => (
        <label key={cle} className={cle === actuel ? 'actif' : ''}><input type="radio" name={legende} checked={cle === actuel} onChange={() => choisir(cle)} />{nom}</label>
      ))}</div>
    </fieldset>
  )
}

function Simulateur() {
  const [marches, setMarches] = useState(3)
  const [rampe, setRampe] = useState('aucune')
  const [lit, setLit] = useState(45)
  const [douche, setDouche] = useState('baignoire')
  const m = `${marches} marche${marches > 1 ? 's' : ''}`
  const gestes = [
    marches > 0 && `Monter et descendre ${m}${rampe === 'aucune' ? ' sans rampe' : ' en se tenant à la rampe'}`,
    `Se lever d’un lit à ${lit} cm, puis se recoucher`,
    DOUCHES[douche].geste,
  ].filter(Boolean)
  const questions = [
    marches > 0 && rampe === 'aucune' && 'Faut-il poser une rampe avant le retour ?',
    'La hauteur du lit convient-elle, ou faut-il l’adapter ?',
    DOUCHES[douche].question,
  ].filter(Boolean)
  return (
    <div className="r-simu">
      <div className="r-simu-dessin"><Dessin {...{ marches, rampe, lit, douche }} /></div>
      <div className="r-simu-bas">
        <div className="r-simu-reglages">
          <h3>Chez vous</h3>
          <div className="r-champ" role="group" aria-labelledby="r-marches"><span id="r-marches">Marches à l’entrée</span>
            <div className="r-compte">
              <button type="button" aria-label="Une marche de moins" disabled={marches === 0} onClick={() => setMarches(marches - 1)}>−</button>
              <output aria-live="polite">{marches}</output>
              <button type="button" aria-label="Une marche de plus" disabled={marches === 5} onClick={() => setMarches(marches + 1)}>+</button>
            </div>
          </div>
          {marches > 0 && <Reglage legende="Rampe" options={RAMPES} actuel={rampe} choisir={setRampe} />}
          <label className="r-champ">Hauteur du lit : {lit} cm<input type="range" min="35" max="65" value={lit} onChange={(e) => setLit(Number(e.target.value))} aria-valuetext={`${lit} centimètres`} /></label>
          <Reglage legende="Salle de bains" options={Object.fromEntries(Object.entries(DOUCHES).map(([k, v]) => [k, v.nom]))} actuel={douche} choisir={setDouche} />
        </div>
        <div className="r-simu-liste">
          <h3>Votre répétition</h3>
          <p><strong>Les gestes à essayer</strong></p>
          <ul>{gestes.map((g) => <li key={g}>{g}</li>)}</ul>
          <p><strong>Les questions à poser à l’HAD</strong></p>
          <ul>{questions.map((q) => <li key={q}>{q}</li>)}</ul>
          <p className="r-note">Exemple indicatif, qui ne remplace pas l’avis d’un professionnel de santé. Rien n’est envoyé ni enregistré.</p>
        </div>
      </div>
    </div>
  )
}

export default function Repetition() {
  return (
    <>
      <Heros surtitre="La Répétition générale. Ouverture visée en 2028." titre="Répétez votre retour, dans le décor de chez vous."
        texte="Avant l’opération, un proche mesure votre logement. Le Studio Retour de DOMEA est réglé à ces mesures. Vous essayez, puis vous rentrez en sachant faire."
        photo="repetition" legende="Visuel 3D d’intention, créé avec l’aide de l’IA.">
        <Ancre vers="essai" className="r-bouton">Essayer avec mon logement</Ancre>
        <Ancre vers="contact" className="r-bouton r-contour">Être rappelé</Ancre>
      </Heros>

      <Section titre="Quatre temps, de votre salon au nôtre">
        <div className="r-quatre">
          <Bloc titre="1. On mesure"><p>Avant l’opération, un proche relève quelques hauteurs et filme les passages difficiles. Dix minutes, un téléphone et un mètre.</p></Bloc>
          <Bloc titre="2. On règle"><p>Le Studio Retour s’adapte : nombre de marches, rampe, hauteur du lit, rebord de la douche.</p></Bloc>
          <Bloc titre="3. On répète"><p>Pendant la convalescence, vous refaites vos gestes avec un professionnel de l’HAD. Votre proche apprend à vous aider.</p></Bloc>
          <Bloc titre="4. On rentre"><p>Vous repartez avec la liste des aménagements utiles chez vous, et l’habitude de les utiliser.</p></Bloc>
        </div>
      </Section>

      <Section fond="r-sable" id="essai" titre="Réglez le Studio à la mesure de votre logement">
        <Simulateur />
      </Section>

      <Section titre="Ce que cela change">
        <div className="r-trois">
          <Bloc titre="Pour vous"><p>Vous découvrez les difficultés dans un lieu sûr, accompagné, plutôt que seul le premier soir.</p></Bloc>
          <Bloc titre="Pour vos proches"><p>Ils savent quoi préparer avant votre retour, et comment vous aider sans se blesser.</p></Bloc>
          <Bloc titre="Pour l’HAD et l’hôpital"><p>La sortie se prépare sur des éléments concrets : les mesures réelles du logement.</p></Bloc>
        </div>
        <p className="r-avis"><strong>À notre connaissance, une première.</strong> Des hôpitaux ont déjà des appartements d’entraînement. L’idée nouvelle est de préparer le lieu avant l’opération, aux mesures de chaque patient. Le dispositif sera construit et testé avec l’HAD et l’hôpital partenaires.</p>
      </Section>

      <Section fond="r-sauge" titre="Votre logement reste privé">
        <p>Vous choisissez ce que vous montrez, et des mesures suffisent si vous préférez ne rien filmer. Les exercices sont encadrés par l’HAD : DOMEA met le lieu à disposition et ne réalise aucun soin.</p>
        <p><a className="r-lien" href={`${ROUTES.patients}#etapes`}>Voir toutes les étapes du séjour</a></p>
      </Section>

      <Contact titre="Envie d’en parler ?" texte="Patients, proches, ergothérapeutes, HAD : vos remarques nous aident à construire la Répétition générale avant l’ouverture." bouton="Envoyer mon message" />
    </>
  )
}
