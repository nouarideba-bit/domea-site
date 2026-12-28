import { ROUTES } from '../config.js'
import { Ancre, Bloc, Contact, Heros, Section } from './Commun.jsx'

export default function Etablissements() {
  return (
    <>
      <Heros surtitre="Hôpitaux, cliniques et mutuelles. Ouverture visée en 2028." titre="Un hébergement de convalescence, près de votre établissement."
        texte="Après une opération, vos patients stables pourront récupérer à proximité de vos équipes. Une HAD partenaire assurera les soins, DOMEA assurera l’hébergement." photo="hall">
        <Ancre vers="contact" className="r-bouton">Demander un échange</Ancre>
        <Ancre vers="roles" className="r-bouton r-contour">Voir qui fait quoi</Ancre>
      </Heros>

      <Section titre="Pour quels patients ?">
        <div className="r-deux">
          <div className="r-carte r-sauge">
            <h3>Un patient stable, qui ne peut pas rentrer tout de suite</h3>
            <ul><li>Son domicile est éloigné de l’hôpital.</li><li>Il vit seul.</li><li>Son logement n’est pas adapté à son retour.</li><li>Il s’occupe d’un proche dépendant.</li></ul>
          </div>
          <div className="r-carte r-sable">
            <h3>Pas pour un patient à surveiller en continu</h3>
            <p>Un patient qui a besoin d’une surveillance médicale continue reste hospitalisé. DOMEA est un hébergement, pas un établissement de santé.</p>
          </div>
        </div>
      </Section>

      <Section fond="r-sable" id="roles">
        <div className="r-pile r-serre">
          <h2>Qui fait quoi</h2>
          <p>Une convention fixera le rôle de chacun, entre votre établissement, l’HAD et DOMEA.</p>
        </div>
        <table className="r-table r-empile">
          <caption className="r-cache">Rôle de votre établissement, de l’HAD partenaire et de DOMEA à chaque étape</caption>
          <thead><tr><td></td><th scope="col">Votre établissement</th><th scope="col">HAD partenaire</th><th scope="col">DOMEA</th></tr></thead>
          <tbody>
            <tr><th scope="row">Admission</th><td data-l="Votre établissement">Le chirurgien décide de la sortie quand le patient est stable</td><td data-l="HAD partenaire">Décide de l’admission selon ses critères</td><td data-l="DOMEA">Accueille le patient</td></tr>
            <tr><th scope="row">Soins</th><td data-l="Votre établissement">Intervention et première surveillance</td><td data-l="HAD partenaire">Assure et facture les soins</td><td data-l="DOMEA">Aucun soin réalisé ni facturé</td></tr>
            <tr><th scope="row">Hébergement</th><td data-l="Votre établissement">Oriente le patient</td><td data-l="HAD partenaire">Intervient dans la chambre</td><td data-l="DOMEA">Chambre, repas, accueil 24 h sur 24</td></tr>
            <tr><th scope="row">Alerte</th><td data-l="Votre établissement">Lien direct avec l’équipe qui a opéré</td><td data-l="HAD partenaire">Permanence jour et nuit</td><td data-l="DOMEA">Appelle le 15, puis l’HAD</td></tr>
          </tbody>
        </table>
        <p className="r-note">DOMEA n’aura pas accès au dossier médical. Le fonctionnement avec l’HAD doit encore être validé avec l’Agence régionale de santé.</p>
        <a className="r-lien" href={`${ROUTES.patients}#had`}>Voir le fonctionnement avec l’HAD, étape par étape</a>
      </Section>

      <Section titre="Ce que DOMEA peut vous apporter">
        <div className="r-trois">
          <Bloc titre="Hôpitaux publics"><p>Une solution de sortie pour les patients stables qui restent hospitalisés faute de logement adapté ou d’entourage.</p></Bloc>
          <Bloc titre="Cliniques privées"><p>Un hébergement à proximité pour les patients opérés qui habitent loin ou vivent seuls.</p></Bloc>
          <Bloc titre="Mutuelles et assureurs"><p>Une prestation d’hébergement que vous pourrez étudier dans vos garanties.</p></Bloc>
        </div>
      </Section>

      <Section fond="r-sauge" titre="Devenir établissement pilote">
        <ol className="r-quatre r-temps">
          <li><h3>Un échange</h3><p>Nous vous présentons le projet et écoutons vos contraintes.</p></li>
          <li><h3>L’étude du besoin</h3><p>Avec vos services, nous évaluons combien de patients seraient concernés.</p></li>
          <li><h3>La lettre d’intention</h3><p>Elle marque votre intérêt pour le projet.</p></li>
          <li><h3>La convention</h3><p>Elle fixe les rôles de chacun, avec l’HAD.</p></li>
        </ol>
      </Section>

      <Contact titre="Parlons de vos patients" texte="Laissez vos coordonnées. Nous vous proposerons un échange de 20 minutes." bouton="Demander un échange" profil="Établissement de santé" organisation />
    </>
  )
}
