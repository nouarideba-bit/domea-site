import { Bloc, Contact, Photo, Section } from './Commun.jsx'
import Visite from './Visite.jsx'
import { ROUTES } from '../config.js'

const LEGENDE = 'Visuel 3D d’intention, créé avec l’aide de l’IA.'

export default function Vivre() {
  return (
    <>
      <section className="r-section r-sable r-heros" id="haut">
        <div className="r-large r-pile">
          <div className="r-pile r-serre">
            <p className="r-sur">La vie sur place. Ouverture visée en 2028.</p>
            <h1>Entrez, visitez votre chambre.</h1>
            <p className="r-chapo">27 m², sans marche, avec une salle d’eau adaptée. Toutes les chambres sont accessibles aux personnes à mobilité réduite (PMR), domotisées et climatisées, en chaud comme en froid.</p>
          </div>
          <Visite />
        </div>
      </section>

      <Section id="film" fond="r-sable">
        <div className="r-pile r-serre">
          <p className="r-sur">Le film</p>
          <h2>Toute la chambre, d’un geste</h2>
          <p>Rideaux, volets, lumières, température, porte, lit : découvrez en moins d’une minute ce que la tablette commande.</p>
        </div>
        <figure>
          <video className="r-schema" controls playsInline preload="none" width="1920" height="1080" poster="./photos/opt/film-affiche.webp" aria-label="Film de la chambre connectée DOMEA, 53 secondes, avec musique et textes à l’écran">
            <source src="./videos/chambre-connectee-4k.mp4" type="video/mp4" media="(min-width: 1000px)" />
            <source src="./videos/chambre-connectee-hd.mp4" type="video/mp4" />
          </video>
          <figcaption>{LEGENDE} Personne fictive. Équipements prévus pour l’ouverture.</figcaption>
        </figure>
      </Section>

      <Section id="domotique" fond="r-colle">
        <div className="r-pile r-serre">
          <p className="r-sur">La chambre connectée</p>
          <h2>Toutes les chambres sont domotisées et climatisées</h2>
          <p>Tout se commande sans se lever, et une alerte part vite en cas de besoin.</p>
        </div>
        <figure>
          <picture>
            <source media="(max-width: 760px)" srcSet="./photos/opt/chambre-connectee-mobile.webp" />
            <img className="r-schema" src="./photos/opt/chambre-connectee.webp" width="1920" height="1080" loading="lazy" alt="Chambre DOMEA avec dix pictogrammes reliés entre eux : volets et rideaux, lumière, appel et alertes, chaud ou froid, télévision, porte coulissante, salle d’eau, plateau-repas, lit et barrières, le tout commandé par la tablette" />
          </picture>
          <figcaption>{LEGENDE}</figcaption>
        </figure>
        <div className="r-trois">
          <Bloc picto="climat" titre="Chaud ou froid, à votre goût"><p>Climatisation réversible et thermostat connecté. Volets et fenêtres motorisés, pour aérer et doser la lumière sans effort.</p></Bloc>
          <Bloc picto="lumiere" titre="La lumière, jour et nuit"><p>Intensité et couleur réglables depuis le lit. La nuit, un chemin lumineux au sol s’allume pour éviter les chutes.</p></Bloc>
          <Bloc picto="lit" titre="Un lit qui s’adapte"><p>Hauteur et inclinaison réglables, matelas ajustable, table à la bonne hauteur. La porte d’entrée s’ouvre d’un geste.</p></Bloc>
          <Bloc picto="eau" titre="Une salle d’eau sûre"><p>Une eau à température contrôlée, pour ne pas se brûler, et un robinet qui s’ouvre sans le toucher.</p></Bloc>
          <Bloc picto="appel" titre="Une alerte qui part vite"><p>Appel à portée de main, capteurs de présence et de chute, détection d’incendie et de gaz. La réception répond 24&nbsp;h sur&nbsp;24.</p></Bloc>
          <Bloc picto="tablette" titre="Des commandes pour chacun"><p>Tablette à gros pictogrammes, application mobile ou voix. Infrarouge ou commande par le regard, selon vos capacités motrices.</p></Bloc>
        </div>
        <p className="r-note">Équipements prévus pour l’ouverture. Les capteurs de présence et de chute, et les nouvelles transmises à un proche, ne sont activés qu’avec votre accord. La domotique ne remplace ni la présence de l’équipe, ni les soins de l’HAD.</p>
      </Section>

      <Section id="tablette" large="r-duo">
        <figure><Photo nom="tablette" hauteur={480} /><figcaption>{LEGENDE} Personne fictive.</figcaption></figure>
        <div className="r-pile r-serre">
          <p className="r-sur">La tablette</p>
          <h2>Toute la chambre se commande depuis le lit</h2>
          <p>Après une opération, se lever pour tirer un rideau est déjà un effort. Sur son bras articulé, la tablette vient sur le côté du lit, à portée de main.</p>
          <p><strong>La chambre :</strong> volets, lumière, chaud ou froid, télévision, porte, lit, salle d’eau, mode nuit.</p>
          <p><strong>Le séjour :</strong> repas, appel vidéo avec vos proches, images pour se faire comprendre sans parler, réception 24&nbsp;h sur&nbsp;24.</p>
          <p>Un bouton d’appel se porte aussi au poignet. Les prises sont en haut de la tête de lit, à côté de l’oreiller.</p>
        </div>
      </Section>

      <Section id="lit" fond="r-sauge" large="r-duo">
        <div className="r-pile r-serre">
          <p className="r-sur">Le lit</p>
          <h2>Un lit adapté, sans l’air d’un lit d’hôpital</h2>
          <p>Le dossier et la hauteur se règlent d’un geste. Un plateau vient au-dessus du lit pour manger, lire ou écrire.</p>
          <p>Après une opération, l’équilibre manque souvent. De chaque côté, de petites barrières coulissantes se relèvent, puis disparaissent dans le cadre du lit. Une veilleuse intégrée guide vos gestes la nuit.</p>
          <p className="r-note">Modèle d’intention, à valider avec le fabricant et l’HAD. Les barrières s’utilisent selon l’avis des soignants et avec votre accord.</p>
        </div>
        <figure><Photo nom="lit" hauteur={480} /><figcaption>{LEGENDE}</figcaption></figure>
      </Section>

      <Section id="visite-duo" fond="r-sable">
        <div className="r-pile">
          <div className="r-pile r-serre">
            <p className="r-sur">La Chambre Duo</p>
            <h2>Deux chambres, une seule porte entre vous</h2>
            <p>Vous prenez soin d’un conjoint ou d’un parent ? Chacun a sa chambre et son lit. La porte communicante reste ouverte quand vous le souhaitez.</p>
          </div>
          <Visite chambre="duo" />
          <p><a className="r-lien" href={`${ROUTES.patients}#chambre-duo`}>Pour qui est la Chambre Duo ?</a></p>
        </div>
      </Section>

      <Section id="restaurant" large="r-duo">
        <figure><Photo nom="restaurant" hauteur={480} /><figcaption>{LEGENDE}</figcaption></figure>
        <div className="r-pile r-serre">
          <p className="r-sur">Le restaurant</p>
          <h2>La Table commune : des plats adaptés aux besoins de chacun</h2>
          <p>Après une opération, on mange souvent seul, pendant que ses proches déjeunent ailleurs. Chez DOMEA, patients et proches se retrouvent à la même table, chacun avec un plat adapté à ses besoins.</p>
          <p>Pour le patient, la cuisine adapte la texture, le sel et la portion, selon les consignes de l’équipe soignante.</p>
        </div>
      </Section>

      <Section fond="r-colle">
        <div className="r-quatre">
          <Bloc titre="Une cuisine ouverte"><p>Des plats de saison préparés sous vos yeux. Les bonnes odeurs font partie du séjour.</p></Bloc>
          <Bloc titre="Petites portions"><p>Peu d’appétit après l’opération ? Les plats existent en petite portion, et une collation reste possible entre les repas.</p></Bloc>
          <Bloc titre="En salle ou en chambre"><p>La même carte partout, avec une seconde assiette pour le proche qui vous tient compagnie.</p></Bloc>
          <Bloc titre="Des herbes du jardin"><p>Thym, romarin et menthe poussent sur la terrasse. Chacun peut venir les cueillir.</p></Bloc>
        </div>
      </Section>

      <Section fond="r-sable" titre="Un exemple de déjeuner">
        <table className="r-table r-empile">
          <thead><tr><td></td><th scope="col">Pour tous</th><th scope="col">Déclinaison possible pour le patient</th></tr></thead>
          <tbody>
            <tr><th scope="row">Entrée</th><td data-l="Pour tous">Velouté de légumes de saison</td><td data-l="Pour le patient">Sans sel ajouté, herbes du jardin</td></tr>
            <tr><th scope="row">Plat</th><td data-l="Pour tous">Poisson blanc, légumes rôtis, huile d’olive</td><td data-l="Pour le patient">Poisson émietté et légumes fondants, petite portion</td></tr>
            <tr><th scope="row">Dessert</th><td data-l="Pour tous">Pommes au four, crumble</td><td data-l="Pour le patient">Compote tiède</td></tr>
          </tbody>
        </table>
        <p className="r-note">Exemple donné à titre d’illustration. Le régime du patient suit toujours les consignes de l’équipe soignante.</p>
      </Section>

      <Section id="activites" large="r-duo">
        <div className="r-pile r-serre">
          <p className="r-sur">Les activités</p>
          <h2>Le temps passe mieux à plusieurs</h2>
          <p>Une convalescence est faite d’heures calmes. Nous prévoyons des activités douces, seul, en famille ou entre résidents. Rien n’est obligatoire.</p>
        </div>
        <figure><Photo nom="activites" hauteur={480} /><figcaption>{LEGENDE}</figcaption></figure>
      </Section>

      <Section fond="r-colle">
        <div className="r-trois">
          <Bloc titre="Jeux de société"><p>Dames, échecs, cartes et puzzles au salon, avec des versions à gros caractères. À emprunter aussi pour jouer en chambre.</p></Bloc>
          <Bloc titre="Lecture et musique"><p>Une bibliothèque en libre accès, des livres en grands caractères, des livres audio et des moments d’écoute.</p></Bloc>
          <Bloc titre="Le jardin"><p>Une promenade courte avec des bancs réguliers, et des bacs à hauteur de fauteuil pour jardiner assis.</p></Bloc>
          <Bloc titre="Atelier aux herbes"><p>Cueillir, sentir, préparer une infusion ou une vinaigrette avec le chef.</p></Bloc>
          <Bloc titre="Un film le soir"><p>Une projection au salon, pour finir la journée ensemble.</p></Bloc>
          <Bloc titre="La Répétition générale"><p>Répéter les gestes du quotidien dans un Studio réglé aux mesures de votre logement, avec un professionnel de l’HAD.</p><p><a className="r-lien" href={ROUTES.repetition}>Découvrir la Répétition générale</a></p></Bloc>
        </div>
        <p className="r-note">Activités envisagées pour l’ouverture, à adapter à l’état de chacun et aux consignes de l’équipe soignante.</p>
      </Section>

      <Contact titre="Une idée, une envie ?" texte="DOMEA se prépare. Dites-nous ce qui compterait pour vous ou pour un proche pendant une convalescence : le projet peut encore en tenir compte." bouton="Envoyer mon message" />
    </>
  )
}
