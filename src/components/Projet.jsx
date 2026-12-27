import { Ancre, Bloc, Chiffre, Contact, Heros, Photo, Section } from './Commun.jsx'
import { EMAIL, EQUIPE } from '../config.js'

const etapes = [
  ['Hôpital pilote', 'Choisir la ville et obtenir une lettre d’intention.'],
  ['Mesure du besoin', 'Compter avec l’hôpital les journées qui pourraient se faire chez DOMEA.'],
  ['Cadre juridique', 'Présenter le modèle à l’Agence régionale de santé (ARS).'],
  ['Article 51', 'Étudier avec l’hôpital et l’HAD une expérimentation de parcours, évaluée.'],
  ['Bâtiment', 'Identifier un bâtiment à reconvertir près de l’hôpital.'],
  ['Financeurs', 'Présenter le dossier à la Banque des Territoires.'],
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

      <Section id="etapes" titre="Six étapes jusqu’à l’ouverture">
        <div className="r-trois">{etapes.map(([t, p], i) => <Bloc key={t} titre={`${i + 1}. ${t}`}><p>{p}</p></Bloc>)}</div>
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
