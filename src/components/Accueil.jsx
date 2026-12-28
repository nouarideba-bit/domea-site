import { Ancre, Bloc, Contact, Heros, Section, VideoAmbiance } from './Commun.jsx'
import { ROUTES } from '../config.js'

const situations = [
  ['loin', 'Vous habitez loin de l’hôpital', 'Vous éviterez un long trajet juste après l’opération. L’équipe qui vous a opéré restera proche.'],
  ['seul', 'Vous vivez seul', 'Une personne sera présente à l’accueil, le jour et la nuit. Vos repas seront préparés.'],
  ['logement', 'Votre logement n’est pas adapté', 'Escaliers, baignoire, étage sans ascenseur : votre chambre, elle, sera accessible. Vous aurez le temps d’organiser votre retour.'],
  ['matin', 'Vous êtes opéré tôt le matin', 'Vous dormirez sur place la veille. Vous partirez pour l’hôpital sans long trajet.'],
  ['proche', 'Vous souhaitez un proche à vos côtés', 'Il aura une chambre accompagnant ou un lit d’appoint. Vous partagerez vos repas.'],
  ['aidant', 'Vous vous occupez de quelqu’un', 'La Chambre Duo réunira deux chambres communicantes. La personne que vous aidez restera près de vous et gardera ses intervenants.'],
]
const films = [
  ['La chambre et ses équipements', 'Des pictogrammes présentent les rideaux, la lumière, la température, la télévision, le lit, les repas et l’appel.', 'chambre-connectee-hd.mp4?v=2', 'film-affiche',
    'Film de la chambre connectée DOMEA, 47 secondes, avec musique et textes à l’écran', 'Durée : 47 secondes. Images 3D d’intention, créées avec l’aide de l’IA. Personne fictive. Première version de la chambre.'],
  ['La tablette, du bout du doigt', 'Rideaux, lit, lumière, mode nuit, appel : tout se commande depuis le lit.', 'tablette-domea.mp4', 'film-tablette-affiche',
    'Film de la tablette DOMEA, 38 secondes, avec musique et textes à l’écran', 'Durée : 38 secondes. Images 3D d’intention, créées avec l’aide de l’IA. Équipements prévus pour l’ouverture.'],
]
const etapes = [
  ['Avant l’opération', 'Vous préparerez votre venue avec nous. L’HAD étudiera votre dossier avec l’hôpital. Vous pourrez dormir sur place la veille.'],
  ['Pendant la convalescence', 'Vous rejoindrez votre chambre quand le chirurgien et l’HAD auront donné leur accord. Les soignants viendront à vous. Le reste du temps, vous vous reposerez.'],
  ['Le retour chez vous', 'L’HAD décidera de la fin des soins et préparera la suite. DOMEA organisera le transport et les bagages.'],
]
const tarifs = [
  ['Avant l’opération', '130 € TTC'],
  ['Après l’opération, en pension complète, hors soins', '374 € TTC'],
  ['Pour un proche', '110 € TTC'],
]
const questions = [
  ['Qui décidera de ma venue ?', 'Le chirurgien confirmera que votre état est stable. L’HAD décidera ensuite de votre admission, selon ses critères. DOMEA n’interviendra pas dans cette décision.'],
  ['Que se passera-t-il en cas de problème, la nuit par exemple ?', 'Vous appellerez la réception depuis votre chambre. En cas d’urgence, l’accueil appellera le 15, puis l’HAD, qui tient une permanence jour et nuit.'],
  ['Puis-je réserver dès maintenant ?', 'Non. DOMEA n’est pas encore ouvert. Vous pouvez laisser vos coordonnées pour poser une question ou être informé de l’ouverture.'],
]

export default function Accueil() {
  return (
    <>
      <Heros surtitre="Paris et Île-de-France. Ouverture visée en 2028." titre="Votre convalescence, près de l’hôpital."
        texte="Après une opération, vous récupérerez dans une chambre calme. Un proche pourra rester avec vous. Les soins seront assurés par une hospitalisation à domicile (HAD) partenaire." legende="Images d’illustration. Les soins seront assurés par l’HAD partenaire."
        media={<VideoAmbiance large="./videos/accueil.mp4" mobile="./videos/accueil-mobile.mp4" affiche="./photos/opt/accueil-affiche.webp"
          description="Vidéo sans son : un couple sur un banc de jardin, une soignante qui aide une dame à se lever, une soignante auprès d’un patient, un couple au jardin" />}>
        <Ancre vers="contact" className="r-bouton">Être rappelé</Ancre>
        <a href={ROUTES.etablissements} className="r-bouton r-contour">Je suis un professionnel de santé</a>
      </Heros>

      <Section titre="Vous êtes…">
        <div className="r-trois r-profils">
          <a className="r-carte r-sable" href={ROUTES.patients}>
            <h3>Futur patient</h3>
            <p>Une opération est prévue ? Voyez comment se passerait votre séjour.</p>
            <span className="r-lien">Découvrir le séjour</span>
          </a>
          <a className="r-carte r-sauge" href={`${ROUTES.patients}#chambre-duo`}>
            <h3>Proche ou aidant</h3>
            <p>Vous accompagnez un parent ou un conjoint ? Vous pourrez séjourner près de lui.</p>
            <span className="r-lien">Voir les solutions pour les proches</span>
          </a>
          <a className="r-carte r-nuit" href={ROUTES.etablissements}>
            <h3>Professionnel de santé</h3>
            <p>Vous préparez des sorties d’hospitalisation ? Découvrez le rôle de chacun et notre recherche d’un hôpital pilote.</p>
            <span className="r-lien">Voir la page dédiée</span>
          </a>
        </div>
      </Section>

      <Section fond="r-sauge" titre="La chambre DOMEA en vidéo" id="videos">
        <div className="r-deux r-films">
          {films.map(([titre, texte, fichier, affiche, description, legende]) => (
            <figure key={fichier}>
              <video controls playsInline preload="none" width="1920" height="1080" poster={`./photos/opt/${affiche}.webp`} aria-label={description}>
                <source src={`./videos/${fichier}`} type="video/mp4" />
              </video>
              <h3>{titre}</h3>
              <p>{texte}</p>
              <figcaption>{legende}</figcaption>
            </figure>
          ))}
        </div>
        <a className="r-lien" href={`${ROUTES.vivre}#film`}>Voir la vie sur place et lire la description des films</a>
      </Section>

      <Section fond="r-sable" id="bref">
        <div className="r-pile r-serre">
          <h2>Un hébergement, pas une clinique</h2>
          <p className="r-chapo">Après une opération, on peut être en état de quitter l’hôpital sans être prêt à rentrer chez soi. DOMEA est conçu pour ce moment. Vous y trouverez une chambre adaptée, des repas et une présence jour et nuit.</p>
        </div>
        <div className="r-trois">
          <Bloc titre="L’hôpital vous opère"><p>Il assure l’intervention et la première surveillance. Le chirurgien décide de votre sortie quand votre état est stable.</p></Bloc>
          <Bloc titre="L’HAD vous soigne"><p>L’hospitalisation à domicile est un établissement de santé qui se déplace. Ses professionnels viendront dans votre chambre.</p></Bloc>
          <Bloc titre="DOMEA vous héberge"><p>Notre équipe s’occupera de l’accueil, de la chambre et des repas. Elle ne réalisera aucun soin et n’aura pas accès à votre dossier médical.</p></Bloc>
        </div>
      </Section>

      <Section titre="Dans quels cas venir chez DOMEA ?" id="situations">
        <div className="r-trois">
          {situations.map(([p, t, d]) => <Bloc key={p} picto={p} titre={t}><p>{d}</p></Bloc>)}
        </div>
        <p className="r-note">DOMEA ne convient pas si vous avez besoin d’une surveillance médicale continue. Dans ce cas, vous restez à l’hôpital.</p>
      </Section>

      <Section fond="r-sauge" titre="Votre séjour, étape par étape" id="sejour">
        <ol className="r-trois r-temps">{etapes.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        <div className="r-actions r-toujours"><a className="r-bouton r-contour" href={`${ROUTES.patients}#etapes`}>Voir le séjour en détail</a></div>
      </Section>

      <Section titre="Informations pratiques" id="infos">
        <div className="r-duo r-haut r-infos">
          <dl className="r-horaires">
            <div><dt>Lieu</dt><dd>À Paris ou en Île-de-France, près d’un hôpital. L’adresse sera publiée dès que le bâtiment sera choisi.</dd></div>
            <div><dt>Accès</dt><dd>Les transports et le stationnement seront précisés avec l’adresse.</dd></div>
            <div><dt>Accessibilité</dt><dd>100 chambres de 27 m² sont prévues, toutes accessibles aux personnes à mobilité réduite.</dd></div>
            <div><dt>Accueil</dt><dd>Une présence est prévue 24 heures sur 24, avec un appel relié à la réception dans chaque chambre.</dd></div>
          </dl>
          <div className="r-carte r-sable" id="tarifs">
            <h3>Tarifs indicatifs, par nuit</h3>
            <dl className="r-tarifs">{tarifs.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}</dl>
            <p>L’hébergement sera à votre charge. Votre mutuelle pourra y participer, selon votre contrat. Les soins seront facturés à part par l’HAD et pris en charge par l’Assurance Maladie selon vos droits.</p>
            <p className="r-note">Tarifs donnés avant ouverture. Ils peuvent évoluer.</p>
          </div>
        </div>
      </Section>

      <Section fond="r-sable" id="questions" large="r-faq">
        <h2>Vos questions</h2>
        <div>{questions.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
      </Section>

      <Contact titre="Une question ? Écrivez-nous." texte="Laissez vos coordonnées, nous vous répondrons. Pour être informé de l’ouverture, précisez-le dans votre message." />
    </>
  )
}
