import { Ancre, Bloc, Contact, Heros, Photo, Section } from './Commun.jsx'
import { ROUTES } from '../config.js'

const questions = [
  ['Combien coûte un séjour, et qui le paie ?', 'Les tarifs affichés sont indicatifs : 130 € TTC la nuit avant l’opération, 374 € TTC la nuit de convalescence (pension complète, hors soins), 110 € TTC pour un accompagnant. L’hébergement est réglé par le patient, avec le concours éventuel de sa mutuelle. Les soins sont pris en charge par l’Assurance Maladie, via l’HAD.'],
  ['Qui peut séjourner chez DOMEA ?', 'La veille d’une opération, tout patient qui habite loin. Après l’opération, un patient stable, admis par l’HAD selon ses critères. Les proches peuvent l’accompagner pendant tout le séjour.'],
  ['DOMEA est-il une clinique ?', 'Non. C’est un hébergement temporaire non médicalisé. Les patients qui ont besoin d’une surveillance médicale continue restent à l’hôpital.'],
  ['Que se passe-t-il en cas de problème ?', 'Un appel relie chaque chambre à la réception, présente 24 h sur 24. En cas d’urgence, le personnel appelle le 15, puis la permanence de l’HAD.'],
  ['Quand et où DOMEA ouvrira-t-il ?', 'L’ouverture du premier site est visée en 2028, à Paris ou en Île-de-France.'],
]

export default function Accueil() {
  return (
    <>
      <Heros surtitre="Hôtel de convalescence à Paris et en Île-de-France. Ouverture visée en 2028." titre="Se rétablir à l’hôtel, au pied de l’hôpital."
        texte="Avant ou après une opération, une chambre confortable pour vous et vos proches. Les soins seront assurés par une hospitalisation à domicile (HAD) partenaire." photo="proches">
        <Ancre vers="contact" className="r-bouton">Être rappelé</Ancre>
        <a href={ROUTES.etablissements} className="r-bouton r-contour">Je suis un établissement de santé</a>
      </Heros>

      <section className="r-nuit r-bandeau" aria-label="Nos engagements">
        <ul className="r-large">
          <li><strong>Accueil 24 h sur 24</strong>Une présence jour et nuit</li>
          <li><strong>Soins par une HAD</strong>Des professionnels de santé</li>
          <li><strong>Protocole d’alerte écrit</strong>Le 15, puis la permanence de l’HAD</li>
          <li><strong>Proches hébergés</strong>Sur place, pendant tout le séjour</li>
        </ul>
      </section>

      <Section titre="Vous êtes…">
        <div className="r-deux">
          <div className="r-carte r-sable">
            <h3>Patient ou proche</h3>
            <p>Vous habitez loin, vous vivez seul ou votre logement n’est pas adapté ? Découvrez comment se passerait votre séjour, et soyez informé de l’ouverture.</p>
            <a href={ROUTES.patients} className="r-lien">Découvrir le séjour</a>
          </div>
          <div className="r-carte r-nuit">
            <h3>Établissement de santé</h3>
            <p>Hôpital, clinique ou mutuelle : libérez des lits de chirurgie et préparez des sorties sereines dès J+1. Nous recherchons notre hôpital pilote.</p>
            <a href={ROUTES.etablissements} className="r-bouton r-blanc">Voir l’offre aux établissements</a>
          </div>
        </div>
      </Section>

      <Section fond="r-sable" titre="Un séjour en trois temps, à votre rythme" id="sejour">
        <div className="r-trois">
          <Bloc titre="Avant l’opération"><p>Vous dormez sur place la veille et rejoignez le bloc à pied, sans trajet matinal.</p><p className="r-prix"><b>130 € TTC</b> la nuit</p></Bloc>
          <Bloc titre="Après l’opération"><p>De J+1 à J+10, vous récupérez au calme en pension complète. L’HAD vous apporte les soins, comme chez vous.</p><p className="r-prix"><b>374 € TTC</b> la nuit, hors soins</p></Bloc>
          <Bloc titre="Avec vos proches"><p>Un conjoint, un enfant ou un parent reste près de vous et partage vos repas.</p><p className="r-prix"><b>110 € TTC</b> la nuit</p></Bloc>
        </div>
        <p className="r-note">Tarifs indicatifs. Les soins sont facturés séparément par l’HAD et pris en charge par l’Assurance Maladie.</p>
        <div className="r-actions r-toujours"><a className="r-bouton r-contour" href={ROUTES.reservation}>Voir un exemple de réservation</a></div>
      </Section>

      <Section large="r-duo">
        <figure><Photo nom="chambre-accueil" hauteur={560} /><figcaption>Image 3D d’intention, créée avec l’aide de l’IA.</figcaption></figure>
        <div className="r-pile r-serre">
          <h2>Votre sécurité, sans zone d’ombre</h2>
          <div><h3>Qui me soigne ?</h3><p>L’HAD partenaire et les professionnels qu’elle coordonne. DOMEA vous héberge et ne réalise aucun soin.</p><a className="r-lien" href={`${ROUTES.patients}#had`}>Comprendre le rôle de l’HAD</a></div>
          <div><h3>Qui décide de mon admission ?</h3><p>L’HAD, selon ses critères, une fois votre état stable.</p></div>
          <div><h3>Et la nuit ?</h3><p>L’accueil reste présent et chaque chambre dispose d’un appel relié à la réception. En cas d’urgence : le 15, puis la permanence de l’HAD.</p></div>
        </div>
      </Section>

      <Section titre="Un lieu où l’on se repose vraiment" fond="r-colle">
        <p>Toutes les chambres font 27 m². Elles sont accessibles PMR, domotisées et climatisées, chaud et froid. <a className="r-lien" href={`${ROUTES.vivre}#domotique`}>Voir la chambre connectée</a></p>
        <div className="r-galerie">
          <figure><Photo nom="residence" hauteur={400} /><figcaption>La terrasse et le jardin</figcaption></figure>
          <figure><Photo nom="hall" hauteur={400} /><figcaption>Le hall et l’accueil</figcaption></figure>
        </div>
        <div className="r-actions r-toujours"><a className="r-bouton" href={ROUTES.vivre}>Visiter une chambre à 360°</a><a className="r-bouton r-contour" href={`${ROUTES.vivre}#restaurant`}>Restaurant et activités</a></div>
        <p className="r-note">Images d’illustration. Le bâtiment reste à choisir.</p>
      </Section>

      <Section fond="r-sauge" titre="Deux idées pour rentrer chez soi plus serein">
        <div className="r-trois">
          <div><h3>La Répétition générale</h3><p>Avant l’opération, un proche mesure votre logement. Notre Studio Retour est réglé à ces mesures, et vous répétez votre retour dans le décor de chez vous.</p><a className="r-lien" href={ROUTES.repetition}>Essayer avec mon logement</a></div>
          <div><h3>La Chambre Duo</h3><p>Deux chambres communicantes, pour le patient et pour la personne dont il s’occupe. Il n’a plus à repousser son opération.</p><a className="r-lien" href={`${ROUTES.patients}#chambre-duo`}>En savoir plus<span className="r-cache"> sur la Chambre Duo</span></a></div>
          <Photo nom="jardin" hauteur={210} />
        </div>
      </Section>

      <Section large="r-duo">
        <div className="r-pile r-serre">
          <h2>Un projet en préparation</h2>
          <p>Un premier site de 100 chambres, 80 pour les patients et 20 pour les accompagnants, envisagé à Paris ou en Île-de-France.</p>
          <a href={ROUTES.projet} className="r-lien">Suivre le projet</a>
        </div>
        <ol className="r-etapes">
          <li>Choisir l’hôpital pilote et mesurer le besoin</li>
          <li>Présenter le cadre à l’Agence régionale de santé</li>
          <li>Choisir le bâtiment et réunir les financeurs</li>
          <li>Ouvrir, avec un objectif fixé à 2028</li>
        </ol>
      </Section>

      <Section fond="r-sable" id="questions" large="r-faq">
        <h2>Vos questions</h2>
        <div>{questions.map(([q, r], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{r}</p></details>)}</div>
      </Section>

      <Contact titre="Parlons-en de vive voix" texte="DOMEA n’est pas encore ouvert et aucune réservation n’est possible. Nous vous rappelons pour répondre à vos questions et vous tenir informé de l’ouverture." />
    </>
  )
}
