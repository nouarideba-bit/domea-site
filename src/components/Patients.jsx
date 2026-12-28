import { ROUTES } from '../config.js'
import { Ancre, Bloc, Contact, Heros, Photo, Section } from './Commun.jsx'

const etapes = [
  ['La veille', 'Vous arrivez serein', 'Vous dormez sur place et rejoignez le bloc à pied le matin.'],
  ['Le jour J', 'L’opération à l’hôpital', 'L’intervention et la première surveillance ont lieu dans le service. Le chirurgien décide de votre transfert quand vous êtes stable.'],
  ['Les jours suivants', 'La convalescence', 'Vous séjournez au calme dans l’espace patients. L’HAD vous apporte les soins prescrits.'],
  ['Le retour', 'Vous rentrez préparé', 'L’HAD et l’équipe soignante organisent votre retour. DOMEA s’occupe du transport et des bagages.'],
]
const parcoursHad = [
  ['La veille', 'Vous accueille avec votre proche, à deux pas du bloc', 'N’intervient pas encore : elle étudie votre dossier avec l’hôpital'],
  ['La sortie du service', 'Prépare votre chambre et installe votre proche près de vous', 'Confirme votre admission et fait livrer les médicaments et le matériel de soins'],
  ['Les soins', 'Laisse votre chambre au calme pour la visite des soignants', 'Vient vous soigner dans votre chambre, selon votre projet de soins et en lien avec votre médecin traitant'],
  ['Les repas', 'Adapte votre assiette à La Table commune : texture, sel, portion', 'Donne les consignes alimentaires, si votre état en demande'],
  ['La nuit', 'Répond à votre appel 24 h sur 24. En cas d’urgence, appelle le 15, puis l’HAD', 'Tient une permanence et conseille ou se déplace si besoin'],
  ['Le retour chez vous', 'Met à disposition le Studio Retour, organise le transport et les bagages', 'Vous fait répéter les gestes utiles, décide de la fin des soins et prépare la suite'],
]
const journee = [
  ['8 h 30', 'Petit-déjeuner en chambre ou au restaurant'],
  ['10 h', 'Visite des professionnels de l’HAD, dans votre chambre'],
  ['12 h 30', 'Déjeuner adapté, avec un proche si vous le souhaitez'],
  ['15 h', 'Promenade au jardin ou lecture au salon'],
  ['19 h 30', 'Dîner au restaurant ou en chambre'],
  ['La nuit', 'Accueil présent, appel relié à la réception, permanence de l’HAD joignable'],
]

export default function Patients() {
  return (
    <>
      <Heros surtitre="Patients et proches. Ouverture visée en 2028." titre="Votre convalescence, au calme et bien entourée."
        texte="Vous récupérez dans une chambre confortable, à deux pas de l’hôpital. L’hospitalisation à domicile (HAD) vous apporte les soins, et vos proches restent près de vous."
        photo="soins" legende="Image d’illustration. Les soins sont assurés par l’HAD partenaire.">
        <Ancre vers="contact" className="r-bouton">Être rappelé</Ancre>
        <Ancre vers="tarifs" className="r-bouton r-contour">Voir les tarifs</Ancre>
      </Heros>

      <Section titre="Un séjour chez DOMEA est-il fait pour vous ?">
        <div className="r-deux">
          <div className="r-carte r-sauge">
            <h3>Oui, si votre état est stable</h3>
            <p>et que vous êtes dans l’une de ces situations :</p>
            <ul><li>vous habitez loin de l’hôpital ;</li><li>vous vivez seul ;</li><li>votre logement n’est pas adapté à votre retour.</li></ul>
            <p>L’HAD confirme ensuite votre admission selon ses critères.</p>
          </div>
          <div className="r-carte r-sable">
            <h3>Non, si votre état demande une surveillance</h3>
            <p>Vous avez besoin d’une surveillance médicale continue ? Dans ce cas, vous restez à l’hôpital. DOMEA est un hébergement, pas une clinique.</p>
          </div>
        </div>
      </Section>

      <Section fond="r-sable" id="etapes" titre="De la veille de l’opération au retour chez vous">
        <ol className="r-parcours">{etapes.map(([q, t, p]) => <li key={q}><span>{q}</span><div><h3>{t}</h3><p>{p}</p></div></li>)}</ol>
      </Section>

      <Section fond="r-sauge" id="had">
        <div className="r-pile r-serre">
          <h2>L’HAD vient à vous, chez DOMEA</h2>
          <p className="r-chapo">L’hospitalisation à domicile (HAD) est un établissement de santé qui se déplace. D’habitude, elle soigne les patients chez eux. Avec DOMEA, elle vous soignera dans votre chambre, au pied de l’hôpital.</p>
          <p>Vous habitez loin, vous vivez seul ou votre logement n’est pas adapté ? DOMEA remplace ce logement le temps de votre convalescence. L’HAD y apporte des soins médicaux et infirmiers coordonnés, plus complexes et plus fréquents que des soins à domicile habituels.</p>
        </div>
        <table className="r-table r-empile">
          <caption className="r-cache">Ce que font DOMEA et l’HAD à chaque étape de votre séjour</caption>
          <thead><tr><th scope="col">Votre séjour</th><th scope="col">DOMEA vous héberge</th><th scope="col">L’HAD vous soigne</th></tr></thead>
          <tbody>{parcoursHad.map(([q, d, h]) => <tr key={q}><th scope="row">{q}</th><td data-l="DOMEA">{d}</td><td data-l="L’HAD">{h}</td></tr>)}</tbody>
        </table>
        <div className="r-trois">
          <Bloc titre="L’hôpital reste tout près"><p>L’équipe qui vous a opéré est à deux pas, si l’HAD ou les secours demandent votre retour.</p></Bloc>
          <Bloc titre="Moins de route, plus de soins"><p>Plusieurs patients au même endroit, c’est moins de trajets pour l’HAD et du temps gagné pour les soins.</p></Bloc>
          <Bloc titre="Vos proches avec vous"><p>Ils apprennent les bons gestes avec l’HAD. Dans la Chambre Duo, la personne que vous aidez garde ses propres intervenants.</p></Bloc>
        </div>
        <p className="r-note">DOMEA ne réalise aucun soin et n’a pas accès à votre dossier médical. Vous gardez le libre choix de vos soignants. Fonctionnement prévu pour l’ouverture : la loi permet à l’HAD d’intervenir sur le lieu de résidence du patient (article L. 6111-1 du code de la santé publique). Son application à DOMEA doit encore être validée avec l’Agence régionale de santé, puis fixée par convention avec l’HAD.</p>
      </Section>

      <Section id="tarifs" titre="Des tarifs clairs">
        <table className="r-table r-empile">
          <caption className="r-cache">Tarifs indicatifs par type de séjour</caption>
          <thead><tr><th scope="col">Séjour</th><th scope="col">Prix indicatif</th><th scope="col">Ce qui est prévu</th></tr></thead>
          <tbody>
            <tr><th scope="row">Avant l’opération</th><td><b>130 € TTC</b> la nuit</td><td>Une nuit sur place, la veille</td></tr>
            <tr><th scope="row">Après l’opération</th><td><b>374 € TTC</b> la nuit, hors soins</td><td>Chambre adaptée, pension complète, accueil 24 h sur 24, appel relié à la réception</td></tr>
            <tr><th scope="row">Un proche avec vous</th><td><b>110 € TTC</b> la nuit</td><td>Chambre accompagnant ou lit d’appoint, accès au restaurant, au salon et au jardin</td></tr>
          </tbody>
        </table>
        <p className="r-note">L’hébergement est réglé par le patient, avec le concours éventuel de sa mutuelle. Les soins sont facturés séparément par l’HAD et pris en charge par l’Assurance Maladie selon vos droits. Tarifs indicatifs, avant ouverture.</p>
        <a className="r-lien" href={ROUTES.reservation}>Voir comment se passera la réservation</a>
      </Section>

      <Section fond="r-colle" large="r-duo">
        <figure><Photo nom="chambre-patients" hauteur={560} /><figcaption>Image 3D d’intention, créée avec l’aide de l’IA.</figcaption></figure>
        <div className="r-pile r-serre">
          <h2>Une journée, trois jours après</h2>
          <dl className="r-horaires">{journee.map(([h, t]) => <div key={h}><dt>{h}</dt><dd>{t}</dd></div>)}</dl>
          <a className="r-lien" href={ROUTES.vivre}>Visiter une chambre à 360° et voir les activités</a>
        </div>
      </Section>

      <Section fond="r-sauge" titre="Rentrer chez soi plus serein">
        <div className="r-deux r-ecart">
          <div id="studio-retour" className="r-pile r-serre">
            <h3>Le Studio Retour</h3>
            <p>Un appartement ordinaire reconstitué, avec une entrée à marches, une salle de bains, une cuisine et un salon.</p>
            <p><strong>Pour vous :</strong> refaire les gestes de la vie courante avant de rentrer, comme entrer dans la douche ou se relever du canapé.</p>
            <p><strong>Pour vos proches :</strong> apprendre avec un professionnel de l’HAD à vous aider sans se blesser.</p>
            <p><a className="r-lien" href={ROUTES.repetition}>Découvrir la Répétition générale, aux mesures de votre logement</a></p>
          </div>
          <div id="chambre-duo" className="r-pile r-serre">
            <h3>La Chambre Duo</h3>
            <p>Vous prenez soin d’un conjoint ou d’un parent ? Deux chambres communicantes vous permettent de rester ensemble.</p>
            <p><strong>Pour vous :</strong> ne plus repousser votre opération faute de solution.</p>
            <p><strong>Pour la personne aidée :</strong> garder ses intervenants habituels, tout près de vous.</p>
            <p><a className="r-lien" href={`${ROUTES.vivre}#visite-duo`}>Visiter la Chambre Duo à 360°</a></p>
          </div>
        </div>
      </Section>

      <Contact titre="Une question sur votre séjour ?" texte="DOMEA n’est pas encore ouvert et aucune réservation n’est possible. Laissez vos coordonnées : nous répondons à vos questions et vous prévenons de l’ouverture." />
    </>
  )
}
