import { Ancre, Bloc, Chiffre, Contact, Heros, Photo, Section } from './Commun.jsx'
import { EMAIL, EQUIPE } from '../config.js'

const suite = [
  ['Études et autorisations', 'Plans, accessibilité, sécurité incendie, puis permis ou autorisation de travaux.'],
  ['Travaux et équipements', 'Chambres de 27 m², domotique, appel relié à la réception, cuisine et jardin.'],
  ['Équipe et procédures', 'Recrutement, formation à l’accueil et à l’alerte, exercices avec l’HAD.'],
  ['Ouverture progressive', 'Visite de la commission de sécurité, arrêté d’ouverture, puis accueil par paliers.'],
]

export default function Projet() {
  return (
    <>
      <Heros surtitre="Le projet" titre="Un premier hébergement de convalescence, visé pour 2028."
        texte="Un site pilote à Paris ou en Île-de-France, au pied d’un hôpital. Puis un modèle à reproduire près d’autres hôpitaux."
        photo="residence" legende="Image d’illustration. Le bâtiment reste à choisir.">
        <Ancre vers="contact" className="r-bouton">Rejoindre le projet</Ancre>
        <Ancre vers="concept" className="r-bouton r-contour">Découvrir le concept</Ancre>
      </Heros>

      <Section id="concept">
        <div className="r-pile r-serre">
          <p className="r-sur">Le concept</p>
          <h2>Entre l’hôpital et la maison, il manquait un lieu.</h2>
          <p>Après une opération, on n’a pas toujours besoin de rester à l’hôpital, sans être tout à fait prêt à rentrer chez soi.</p>
          <p>DOMEA imagine un lieu pour ce moment-là : le confort et l’accueil d’un hôtel, à deux pas de l’hôpital, avec un proche à ses côtés si on le souhaite. On y reprend des forces à son rythme et on y prépare son retour.</p>
          <p className="r-note">Le projet se construira avec des acteurs de la santé. Nous en présentons le détail à nos partenaires, en toute confidentialité.</p>
        </div>
      </Section>

      <Section fond="r-nuit" titre="Le site pilote en chiffres">
        <div className="r-quatre">
          <Chiffre v="100">chambres, dont 80 pour les patients et 20 pour les accompagnants</Chiffre>
          <Chiffre v="27 m²">par chambre, toutes accessibles PMR</Chiffre>
        </div>
        <p className="r-note">Prévisions du projet, à confirmer avec l’hôpital pilote.</p>
      </Section>

      <Section>
        <h2>Du financement au premier séjour</h2>
        <div className="r-quatre">{suite.map(([n, p]) => <Bloc key={n} titre={n}><p>{p}</p></Bloc>)}</div>
        <p className="r-note">Feuille de route indicative. L’ouverture visée en 2028 dépend du bâtiment retenu et des autorisations.</p>
      </Section>

      <Section fond="r-sauge" large="r-duo">
        <div className="r-pile r-serre">
          <h2>Utile aux patients, utile au territoire</h2>
          <p><strong>Des aides mieux ciblées.</strong> Le Studio Retour produit, avec l’HAD, un bilan anonyme et agrégé des besoins d’adaptation des logements.</p>
          <p><strong>Moins de soins repoussés.</strong> La Chambre Duo répond aux aidants qui renoncent à se faire opérer.</p>
          <p><strong>Des emplois locaux.</strong> Ils sont créés sur place et non délocalisables.</p>
        </div>
        <Photo nom="jardin" hauteur={420} />
      </Section>

      {EQUIPE.length > 0 && (
        <Section titre="L’équipe">
          <div className="r-trois">{EQUIPE.map((m) => <div key={m.nom} className="r-pile r-serre"><img className="r-photo" src={`./${m.photo}`} alt="" style={{ aspectRatio: '4 / 5' }} loading="lazy" /><p><strong>{m.nom}</strong><br />{m.fonction}</p>{m.texte && <p>{m.texte}</p>}</div>)}</div>
        </Section>
      )}

      <Section fond="r-sable" titre="Avancer avec nous">
        <div className="r-trois">
          <Bloc titre="Investisseurs et partenaires"><p>Le dossier est réservé aux personnes autorisées, dans un espace confidentiel. Demandez un accès, ou connectez-vous si vous en avez un.</p><p><Ancre vers="contact" className="r-lien">Demander un accès</Ancre><br /><a href="./#espace-confidentiel" className="r-lien">Se connecter</a></p></Bloc>
          <Bloc titre="Ouvrir un DOMEA dans votre région"><p>Vous connaissez un hôpital et un territoire ? Étudions ensemble une ouverture en franchise.</p><p><a href="./#devenir-franchise" className="r-lien">Devenir franchisé</a></p></Bloc>
          <Bloc titre="Presse"><p>Une question ou une demande d’interview ? Écrivez-nous.</p><p><a href={`mailto:${EMAIL}`} className="r-lien">Contacter la presse</a></p></Bloc>
        </div>
      </Section>

      <Contact titre="Rejoindre le projet" texte="Investisseur, partenaire ou collectivité : dites-nous qui vous êtes, nous revenons vers vous." profil="Investisseur ou partenaire" />
    </>
  )
}
