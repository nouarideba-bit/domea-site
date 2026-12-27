// Réglages du site. Un champ laissé vide n'est pas affiché.
export const EMAIL = 'contact@domea-services.com'
export const TELEPHONE = '' // ex. '01 23 45 67 89' : ajoute « Appeler » dans l'en-tête, le contact et la barre mobile
export const HORAIRES = '' // ex. 'du lundi au vendredi, de 9 h à 18 h'
export const DELAI = '' // ex. '48 h ouvrées' : affiche « Réponse sous … »
export const FONDATEURS = [
  { nom: 'Nouari Deba', fonction: 'Cofondateur', email: 'n.deba@domea-services.com', tel: '06 67 89 60 10' },
  { nom: 'Seyhan Selcuk', fonction: 'Cofondateur', email: 's.selcuk@domea-services.com', tel: '06 66 58 20 03' },
] // affichés dans le bloc Contact
export const EQUIPE = [] // ex. [{ nom: 'Prénom Nom', fonction: 'Fonction', photo: 'photos/portrait.jpg', texte: '…' }]

// Chaque page a sa propre adresse (fichiers .html à la racine).
export const ROUTES = {
  accueil: './',
  patients: './patients.html',
  vivre: './vivre.html',
  reservation: './reservation.html',
  repetition: './repetition.html',
  etablissements: './etablissements.html',
  projet: './projet.html',
}

// Anciennes ancres de la page unique : redirigées vers les nouvelles pages.
export const ANCIENNES_ANCRES = {
  sejours: './patients.html',
  parcours: './patients.html#etapes',
  proches: './patients.html#tarifs',
  'studio-retour': './patients.html#studio-retour',
  'chambre-duo': './patients.html#chambre-duo',
  etablissements: './etablissements.html',
  projet: './projet.html',
  concept: './',
  faq: './#questions',
}
