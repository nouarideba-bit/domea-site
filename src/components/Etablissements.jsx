import { ROUTES } from '../config.js'
import { Ancre, Bloc, Chiffre, Contact, Heros, Section } from './Commun.jsx'

const couts = [['Journée en chirurgie', '1 700 €', 100, '#22324d'], ['Journée en médecine', '1 300 €', 76.5, '#5d6a80'], ['Nuit DOMEA, hébergement seul', '374 € TTC', 22, '#a8492f']]

export default function Etablissements() {
  return (
    <>
      <Heros surtitre="Hôpitaux, cliniques, mutuelles" titre="Libérez des lits, gardez vos patients à deux pas."
        texte="Après une opération, vos patients stables poursuivent leur convalescence au pied de votre établissement. Une HAD assure les soins, DOMEA assure l’hébergement." photo="hall">
        <Ancre vers="contact" className="r-bouton">Réserver un échange de 20 min</Ancre>
        <Ancre vers="roles" className="r-bouton r-contour">Qui fait quoi</Ancre>
      </Heros>

      <Section fond="r-nuit" titre="Des lits occupés par des patients qui pourraient sortir">
        <p className="r-chapo">Beaucoup de patients opérés sont stables dès le lendemain. Ils restent par précaution, parce qu’ils habitent loin, vivent seuls ou rentrent dans un logement inadapté.</p>
        <div className="r-trois">
          <Chiffre v="84 %">d’occupation des lits de médecine, chirurgie et obstétrique à l’hôpital public</Chiffre>
          <Chiffre v="45 700">lits d’hospitalisation complète supprimés en France depuis 2013</Chiffre>
          <Chiffre v="1 700 €">environ, le coût moyen d’une journée en chirurgie</Chiffre>
        </div>
        <p className="r-note">Sources : DREES (2024), Assurance Maladie. Ordres de grandeur.</p>
      </Section>

      <Section titre="Ce que vous y gagnez">
        <div className="r-trois">
          <Bloc titre="Hôpitaux publics et CHU"><p>Libérer des lits, réduire la durée de séjour et rattraper les listes d’attente.</p></Bloc>
          <Bloc titre="Cliniques privées"><p>Développer l’ambulatoire et la récupération rapide (RAAC) en orthopédie, bariatrique ou urologie, avec une sortie dès J+1.</p></Bloc>
          <Bloc titre="Mutuelles et assureurs"><p>Proposer la prise en charge de l’hébergement après une opération, intégrable à vos garanties.</p></Bloc>
        </div>
      </Section>

      <Section fond="r-sable" id="roles" titre="Qui fait quoi">
        <p>DOMEA signe une convention avec votre établissement et avec l’HAD.</p>
        <table className="r-table r-empile">
          <caption className="r-cache">Rôle de votre établissement, de l’HAD partenaire et de DOMEA à chaque étape</caption>
          <thead><tr><td></td><th scope="col">Votre établissement</th><th scope="col">HAD partenaire</th><th scope="col">DOMEA</th></tr></thead>
          <tbody>
            <tr><th scope="row">Admission</th><td data-l="Votre établissement">Le chirurgien décide du transfert quand le patient est stable</td><td data-l="HAD partenaire">Décide de l’admission selon ses critères</td><td data-l="DOMEA">Accueille le patient</td></tr>
            <tr><th scope="row">Soins</th><td data-l="Votre établissement">Intervention et première surveillance</td><td data-l="HAD partenaire">Assure et facture les soins</td><td data-l="DOMEA">Aucun soin réalisé ni facturé</td></tr>
            <tr><th scope="row">Hébergement</th><td data-l="Votre établissement">Peut confier la charge administrative à DOMEA</td><td data-l="HAD partenaire">Intervient dans la chambre, comme à domicile</td><td data-l="DOMEA">Chambre, repas, accueil 24 h sur 24</td></tr>
            <tr><th scope="row">Alerte</th><td data-l="Votre établissement">Lien direct avec l’équipe qui a opéré</td><td data-l="HAD partenaire">Permanence jour et nuit</td><td data-l="DOMEA">Appelle le 15, puis l’HAD</td></tr>
          </tbody>
        </table>
        <p className="r-note">DOMEA ne détient aucune donnée de santé. La charge administrative comprend les déclarations, la coordination et la facturation de l’hébergement temporaire.</p>
        <a className="r-lien" href={`${ROUTES.patients}#had`}>Voir le fonctionnement avec l’HAD, étape par étape</a>
      </Section>

      <Section large="r-duo">
        <div className="r-pile r-serre">
          <h2>Le coût d’une journée, comparé</h2>
          <p>Une nuit DOMEA et la prise en charge par l’HAD coûtent ensemble environ trois fois moins qu’une journée en chirurgie.</p>
          <p className="r-note">Coûts hospitaliers : moyennes publiées, d’après l’Assurance Maladie. Prix DOMEA indicatif, en TTC.</p>
        </div>
        <div className="r-pile r-serre">
          {couts.map(([l, v, p, c]) => <div key={l} className="r-cout"><p><span>{l}</span><strong>{v}</strong></p><div aria-hidden="true"><i style={{ width: `${p}%`, background: c }} /></div></div>)}
          <p className="r-note">Le prix DOMEA ne comprend pas les soins, facturés par l’HAD. Les trois barres ne couvrent donc pas le même périmètre.</p>
        </div>
      </Section>

      <Section fond="r-sauge" titre="Devenir notre établissement pilote">
        <div className="r-quatre">
          <Bloc titre="1. Un échange de 20 min"><p>Nous vous présentons le projet et écoutons vos contraintes.</p></Bloc>
          <Bloc titre="2. La mesure du besoin"><p>Nous comptons avec vos services les journées qui pourraient se faire chez DOMEA.</p></Bloc>
          <Bloc titre="3. Une lettre d’intention"><p>Elle marque votre intérêt pour le projet.</p></Bloc>
          <Bloc titre="4. La convention"><p>Elle fixe les rôles de chacun, avec l’HAD.</p></Bloc>
        </div>
      </Section>

      <Contact titre="Parlons de vos services" texte="20 minutes pour savoir si DOMEA répond à votre besoin, sans engagement." bouton="Réserver un échange" profil="Établissement de santé" organisation />
    </>
  )
}
