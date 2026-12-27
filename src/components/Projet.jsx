import { Ancre, Bloc, Chiffre, Contact, Heros, Photo, Section } from './Commun.jsx'
import { EMAIL, EQUIPE } from '../config.js'

const etapes = [
  {
    titre: 'Convaincre l’hôpital pilote',
    but: 'Trouver un établissement prêt à construire le parcours avec nous, au plus près de ses services.',
    actions: ['Comparer plusieurs hôpitaux et cliniques : tension sur les lits, chirurgie programmée, patients éloignés ou isolés', 'Rencontrer la direction, les médecins et les équipes de soins', 'Associer une HAD autorisée sur le secteur'],
    resultat: 'Une lettre d’intention de l’hôpital et l’intérêt d’une HAD.',
  },
  {
    titre: 'Mesurer le besoin',
    but: 'Savoir, chiffres à l’appui, combien de journées pourraient se faire chez DOMEA.',
    actions: ['Analyser avec l’hôpital les séjours et leurs durées', 'Repérer les sorties retardées par l’éloignement, l’isolement ou un logement inadapté', 'Faire relire les résultats par les médecins. DOMEA ne reçoit que des données anonymes et regroupées'],
    resultat: 'Une étude de besoin validée par l’hôpital.',
  },
  {
    titre: 'Sécuriser le cadre juridique',
    but: 'Présenter le modèle à l’Agence régionale de santé (ARS) avant tout engagement sur un bâtiment.',
    actions: ['Décrire le rôle de chacun : l’HAD soigne, DOMEA héberge', 'Faire confirmer les règles d’un hébergement non médicalisé', 'Préparer la convention entre l’hôpital, l’HAD et DOMEA'],
    resultat: 'La position de l’ARS et un projet de convention.',
  },
  {
    titre: 'Étudier une expérimentation Article 51',
    but: 'Voir avec l’hôpital, l’HAD et l’ARS si le parcours peut être testé dans ce dispositif d’innovation en santé.',
    actions: ['Définir les patients concernés et le parcours', 'Choisir les mesures : durée de séjour, retours à l’hôpital, satisfaction', 'Prévoir une évaluation indépendante'],
    resultat: 'Une lettre d’intention déposée auprès de l’ARS, si le dispositif convient.',
  },
  {
    titre: 'Trouver le bon bâtiment',
    but: 'Reconvertir un immeuble tout près de l’hôpital, confortable et accessible à tous.',
    actions: ['Étudier en priorité les hôtels et résidences existants', 'Vérifier l’accessibilité, la sécurité incendie et l’urbanisme', 'Chiffrer les travaux avec un architecte et un bureau de contrôle'],
    resultat: 'Une étude de faisabilité et un accord sous conditions avec le propriétaire.',
  },
  {
    titre: 'Réunir les financeurs',
    but: 'Présenter un dossier complet à la Banque des Territoires et à d’autres partenaires.',
    actions: ['Distinguer le financement des murs et celui du service', 'Rencontrer banques, investisseurs, mutuelles et collectivités', 'S’appuyer sur l’étude de besoin et l’avis de l’ARS'],
    resultat: 'Des accords de financement écrits.',
  },
]

const suite = [
  ['Études et autorisations', 'Plans, accessibilité, sécurité incendie, puis permis ou autorisation de travaux.'],
  ['Travaux et équipements', 'Chambres de 27 m², domotique, appel relié à la réception, cuisine et jardin.'],
  ['Équipe et procédures', 'Recrutement, formation à l’accueil et à l’alerte, exercices avec l’HAD.'],
  ['Ouverture progressive', 'Visite de la commission de sécurité, arrêté d’ouverture, puis accueil par paliers.'],
]

export default function Projet() {
  return (
    <>
      <Heros surtitre="Le projet" titre="Un premier hôtel de convalescence, visé pour 2028."
        texte="Un site pilote à Paris ou en Île-de-France, au pied d’un hôpital. Puis un modèle à reproduire près d’autres hôpitaux."
        photo="residence" legende="Image d’illustration. Le bâtiment reste à choisir.">
        <Ancre vers="contact" className="r-bouton">Rejoindre le projet</Ancre>
        <Ancre vers="etapes" className="r-bouton r-contour">Voir les étapes</Ancre>
      </Heros>

      <Section fond="r-nuit" titre="Le site pilote en chiffres">
        <div className="r-quatre">
          <Chiffre v="100">chambres, dont 80 pour les patients et 20 pour les accompagnants</Chiffre>
          <Chiffre v="27 m²">par chambre, toutes accessibles PMR</Chiffre>
          <Chiffre v="30">emplois directs, en plus des soignants de l’HAD</Chiffre>
          <Chiffre v="64">lits d’hôpital libérés, l’équivalent de deux services</Chiffre>
        </div>
        <p className="r-note">Prévisions du projet, à confirmer avec l’hôpital pilote.</p>
      </Section>

      <Section id="etapes">
        <div className="r-pile r-serre">
          <h2>Six étapes jusqu’à l’ouverture</h2>
          <p>Certaines avanceront en parallèle : le projet sera présenté à l’ARS en même temps qu’aux hôpitaux.</p>
        </div>
        <ol className="r-trois r-feuille">
          {etapes.map((x, i) => (
            <li key={x.titre} className="r-bloc">
              <h3>{i + 1}. {x.titre}</h3>
              <p>{x.but}</p>
              <details>
                <summary>Les actions prévues<span className="r-cache"> : {x.titre}</span></summary>
                <ul>{x.actions.map((y) => <li key={y}>{y}</li>)}</ul>
              </details>
              <p className="r-resultat"><strong>Résultat attendu.</strong> {x.resultat}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section fond="r-colle">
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
