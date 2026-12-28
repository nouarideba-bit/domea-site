import { ROUTES } from '../config.js'
import { Ancre, Contact, Heros, Photo, Section } from './Commun.jsx'

const etapes = [
  ['La veille', 'Vous arrivez', 'Vous pourrez dormir sur place et rejoindre l’hôpital le matin, sans long trajet.'],
  ['Le jour J', 'L’opération', 'L’intervention et la première surveillance ont lieu à l’hôpital. Le chirurgien décide de votre sortie quand votre état est stable.'],
  ['Les jours suivants', 'La convalescence', 'Vous récupérerez au calme dans votre chambre. L’HAD viendra vous apporter les soins prescrits.'],
  ['Le retour', 'Vous rentrez chez vous', 'L’HAD préparera la suite de vos soins. DOMEA organisera le transport et les bagages.'],
]
const parcoursHad = [
  ['Avant votre arrivée', 'Prépare votre chambre', 'Étudie votre dossier avec l’hôpital et décide de votre admission'],
  ['Les soins', 'Laisse votre chambre au calme pendant les visites', 'Vient vous soigner, en lien avec votre médecin traitant'],
  ['Les repas', 'Adapte vos repas : texture, sel, portion', 'Donne les consignes alimentaires, si besoin'],
  ['La nuit', 'Répond à votre appel. En cas d’urgence, appelle le 15, puis l’HAD', 'Tient une permanence et se déplace si besoin'],
  ['Le retour chez vous', 'Organise le transport et les bagages', 'Décide de la fin des soins et prépare la suite'],
]
const journee = [
  ['8 h 30', 'Petit-déjeuner en chambre ou au restaurant'],
  ['10 h', 'Visite des professionnels de l’HAD, dans votre chambre'],
  ['12 h 30', 'Déjeuner, avec un proche si vous le souhaitez'],
  ['15 h', 'Promenade au jardin ou lecture au salon'],
  ['19 h 30', 'Dîner au restaurant ou en chambre'],
  ['La nuit', 'Accueil présent et appel relié à la réception'],
]

export default function Patients() {
  return (
    <>
      <Heros surtitre="Patients et proches. Ouverture visée en 2028." titre="Votre séjour, de la veille de l’opération au retour chez vous."
        texte="Vous récupérerez dans une chambre calme, près de l’hôpital. L’hospitalisation à domicile (HAD) vous apportera les soins. Un proche pourra rester avec vous."
        photo="soins" legende="Image d’illustration. Les soins seront assurés par l’HAD partenaire.">
        <Ancre vers="contact" className="r-bouton">Être rappelé</Ancre>
        <Ancre vers="tarifs" className="r-bouton r-contour">Voir les tarifs</Ancre>
      </Heros>

      <Section titre="Ce séjour est-il fait pour vous ?">
        <div className="r-deux">
          <div className="r-carte r-sauge">
            <h3>Oui, si votre état est stable</h3>
            <p>et si vous êtes dans l’une de ces situations :</p>
            <ul><li>vous habitez loin de l’hôpital ;</li><li>vous vivez seul ;</li><li>votre logement n’est pas adapté à votre retour.</li></ul>
            <p>L’HAD décide ensuite de votre admission, selon ses critères.</p>
          </div>
          <div className="r-carte r-sable">
            <h3>Non, si vous devez être surveillé en continu</h3>
            <p>Dans ce cas, vous restez à l’hôpital. DOMEA est un hébergement, pas une clinique.</p>
          </div>
        </div>
      </Section>

      <Section fond="r-sable" id="etapes" titre="Les étapes de votre séjour">
        <ol className="r-parcours">{etapes.map(([q, t, p]) => <li key={q}><span>{q}</span><div><h3>{t}</h3><p>{p}</p></div></li>)}</ol>
      </Section>

      <Section id="had">
        <div className="r-pile r-serre">
          <h2>Qui s’occupe de vous ?</h2>
          <p className="r-chapo">L’hospitalisation à domicile (HAD) est un établissement de santé qui se déplace. Ses professionnels viendront vous soigner dans votre chambre. DOMEA s’occupera de l’hébergement.</p>
        </div>
        <table className="r-table r-empile">
          <caption className="r-cache">Ce que feront DOMEA et l’HAD à chaque étape de votre séjour</caption>
          <thead><tr><th scope="col">Votre séjour</th><th scope="col">DOMEA vous héberge</th><th scope="col">L’HAD vous soigne</th></tr></thead>
          <tbody>{parcoursHad.map(([q, d, h]) => <tr key={q}><th scope="row">{q}</th><td data-l="DOMEA">{d}</td><td data-l="L’HAD">{h}</td></tr>)}</tbody>
        </table>
        <p className="r-note">DOMEA ne réalisera aucun soin et n’aura pas accès à votre dossier médical. Vous garderez le libre choix de vos soignants. Ce fonctionnement doit encore être validé avec l’Agence régionale de santé, puis fixé par convention avec l’HAD.</p>
      </Section>

      <Section fond="r-sauge" id="proches" titre="Avec vos proches">
        <div className="r-trois">
          <Colonne titre="Un proche avec vous"><p>Il aura une chambre accompagnant ou un lit d’appoint. Il partagera vos repas, le salon et le jardin.</p></Colonne>
          <Colonne id="chambre-duo" titre="La Chambre Duo"><p>Vous vous occupez d’un conjoint ou d’un parent ? Deux chambres communicantes vous permettront de rester ensemble. Il gardera ses intervenants habituels.</p><a className="r-lien" href={`${ROUTES.vivre}#visite-duo`}>Visiter la Chambre Duo à 360°</a></Colonne>
          <Colonne id="studio-retour" titre="Le Studio Retour"><p>Un appartement reconstitué pour refaire les gestes du quotidien avant de rentrer, avec un professionnel de l’HAD. Vos proches apprendront à vous aider.</p><a className="r-lien" href={ROUTES.repetition}>Découvrir la Répétition générale</a></Colonne>
        </div>
      </Section>

      <Section large="r-duo">
        <figure><Photo nom="chambre-patients" hauteur={560} /><figcaption>Image 3D d’intention, créée avec l’aide de l’IA.</figcaption></figure>
        <div className="r-pile r-serre">
          <h2>Exemple d’une journée</h2>
          <dl className="r-horaires">{journee.map(([h, t]) => <div key={h}><dt>{h}</dt><dd>{t}</dd></div>)}</dl>
          <a className="r-lien" href={ROUTES.vivre}>Voir la vie sur place</a>
        </div>
      </Section>

      <Section fond="r-sable" id="tarifs" titre="Tarifs indicatifs, par nuit">
        <table className="r-table r-empile">
          <caption className="r-cache">Tarifs indicatifs par type de séjour</caption>
          <thead><tr><th scope="col">Séjour</th><th scope="col">Prix indicatif</th><th scope="col">Ce qui est prévu</th></tr></thead>
          <tbody>
            <tr><th scope="row">Avant l’opération</th><td><b>130 € TTC</b></td><td>Une nuit sur place, la veille</td></tr>
            <tr><th scope="row">Après l’opération</th><td><b>374 € TTC</b>, hors soins</td><td>Chambre adaptée, pension complète, accueil 24 h sur 24</td></tr>
            <tr><th scope="row">Un proche avec vous</th><td><b>110 € TTC</b></td><td>Chambre accompagnant ou lit d’appoint, accès au restaurant, au salon et au jardin</td></tr>
          </tbody>
        </table>
        <p className="r-note">L’hébergement sera à votre charge. Votre mutuelle pourra y participer, selon votre contrat. Les soins seront facturés à part par l’HAD et pris en charge par l’Assurance Maladie selon vos droits. Tarifs donnés avant ouverture : ils peuvent évoluer.</p>
        <a className="r-lien" href={ROUTES.reservation}>Voir un exemple de réservation</a>
      </Section>

      <Contact titre="Une question sur votre séjour ?" texte="DOMEA n’est pas encore ouvert et aucune réservation n’est possible. Laissez vos coordonnées, nous vous répondrons." />
    </>
  )
}

const Colonne = ({ titre, id, children }) => <div id={id}><h3>{titre}</h3>{children}</div>
