<div align="center">

[![Pruebas](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml/badge.svg)](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml)

<img src="favicon.svg" alt="Logo de Matthew Garay OS" width="88" height="88">

# Matthew Garay · Portfolio

**Un portfolio personnel qui fonctionne comme un bureau Linux : fenêtres, dock, Activités, navigateur GitHub, fichiers, jeux et terminal.**

HTML, CSS et JavaScript purs &nbsp;·&nbsp; Sans framework ni étape de compilation &nbsp;·&nbsp; Six langues

[English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [中文](README.zh.md) · [हिन्दी](README.hi.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="Le bureau avec la fenêtre À propos, le centre logiciel et le dock" width="780"></a><br><sub><b>Bureau</b> · le site en ligne sur matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="Le navigateur GitHub avec le profil et les dépôts" width="380"><br><sub><b>Navigateur GitHub</b> · profil, dépôts et README en direct</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="Le terminal avec la liste d’aide" width="380"><br><sub><b>Terminal</b> · commandes, complétion par Tab et historique</sub></td>
  </tr>
</table>

</div>

## Comment l’ouvrir

1. **Visitez le site :** [matthewgaray.dev](https://matthewgaray.dev). L’écran de démarrage s’affiche une fois par session du navigateur, puis le bureau s’ouvre.
2. **Ou lancez une copie locale :** clonez le dépôt, ou téléchargez-le avec **Code → Download ZIP**, puis ouvrez un terminal dans le dossier :

```bash
python -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`. Le site a besoin d’un serveur HTTP car certaines fonctions chargent des fichiers et du JSON ; ouvrir `index.html` directement peut les bloquer.

> [!IMPORTANT]
> Le formulaire de contact n’envoie rien sans votre configuration. Par défaut, il ouvre l’application de messagerie de la personne qui écrit, avec le message prêt. Vous pouvez activer l’envoi direct vers votre boîte en deux étapes (voir ci-dessous).

## Fonctionnalités

| Domaine | Ce qu’il fait |
|---|---|
| **Six langues** | Espagnol, anglais, portugais, français, chinois simplifié et hindi. Choisissez-la dans la barre supérieure ou dans *Réglages*. Le choix est gardé dans le navigateur et `<html lang>` est mis à jour. |
| **Bureau** | Fenêtres à déplacer, redimensionner, réduire, agrandir, fermer et ancrer à moitié de l’écran (`Ctrl+Alt+Shift+←/→`). Dock, fonds d’écran, menu contextuel et notifications. |
| **Activités et lanceur** | `Ctrl+Esc` ou `Ctrl+K` ouvrent Activités, un moteur de recherche d’applications et de fichiers. |
| **Contact** | Fenêtre de contact avec les liens e-mail, LinkedIn et GitHub, et téléchargement de la carte vCard. Écrire un message ouvre une application séparée, **Envoyer un message** (avec sa propre fenêtre et son icône dans le dock) : formulaire en trois étapes avec ce dont vous avez besoin (offre d’emploi, projet freelance, support informatique, collaboration), votre nom et la façon de vous répondre (e-mail, LinkedIn ou WhatsApp), puis le message avec un modèle suggéré. Repli avec `mailto:` et bouton pour copier l’adresse. |
| **Navigateur GitHub** | Barre d’adresse avec précédent, suivant, recharger et accueil, et onglets. Affiche le profil, la liste des dépôts avec recherche instantanée et filtre par langage, puis le README et les fichiers de chaque dépôt. Données publiques uniquement. |
| **Moniteur** | Performances réelles du navigateur (FPS, mémoire, connexion, latence, batterie) et chiffres réels de GitHub (dépôts publics, étoiles, abonnés). |
| **Fichiers** | Explorateur avec des chemins pour À propos, Projets, Skills et Contact. Aperçu des documents texte ; les PDF affichent un avis. Menu contextuel et raccourcis clavier. |
| **Terminal** | `help`, `lang es\|en\|pt\|fr\|zh\|hi`, `github`, `repos`, `gh …`, `contact`, `cv`, `whoami`, `neofetch`, `clear` et plus. Tab complète les commandes et les noms de fichiers ; les flèches rappellent l’historique. |
| **Réglages** | Thème (clair, sombre, Ubuntu classique), fond d’écran, couleur d’accent et langue. |
| **Jeux** | Tetris, 2048, Pong, Snake et Démineur, avec les meilleurs scores enregistrés. |

## Activer l’envoi direct (facultatif)

1. Créez une **clé d’accès publique** gratuite sur [web3forms.com](https://web3forms.com) avec votre adresse e-mail.
2. Collez-la entre les guillemets de `const WEB3FORMS_KEY = '';` en haut de `js/contacto.js`. La clé est publique par conception ; ce n’est pas un mot de passe.

Sans clé, le formulaire utilise `mailto:` et le site n’envoie rien.

## Lancer les tests

Les tests utilisent l’exécuteur intégré de Node et n’ont aucune dépendance :

```bash
node --test
```

Ils couvrent la complétion du terminal, les règles de Tetris, les mouvements de 2048 et la détection de fin de partie.

## Personnaliser

| Quoi | Où |
|---|---|
| Tout le texte de l’interface (six langues) | `js/i18n.js` : une ligne par clé, dans l’ordre es, en, pt, fr, zh, hi |
| Projets | `PROYECTOS` dans `js/archivos.js` |
| Messages et modèles du formulaire | Clés `form.*` dans `js/i18n.js` ; la logique est dans `js/contacto.js` |
| Coordonnées | Les liens du modèle `#contacto` dans `index.html` ; le formulaire de message est dans le modèle `#formulario` |
| Applications | Chaque `<template>` de `index.html` est une application : `data-title`, `data-icon`, `data-app` |
| Couleurs et thèmes | `css/tema.css` |
| CV | Placez le PDF dans `assets/cv.pdf`. Sans ce fichier, la visionneuse affiche « CV en préparation ». |

## Structure du projet

```
index.html            bureau, barre supérieure, dock, Activités et modèles d’applications
css/tema.css          jetons de thème : clair, sombre et Ubuntu classique ; polices CJK et devanagari
css/escritorio.css    bureau, barre, dock, fenêtres, Activités, avis, démarrage et mobile
css/apps.css          contenu des applications : onglets du navigateur, moniteur, explorateur, formulaires et réglages
js/util.js            logique pure (complétion, Tetris, 2048), testée dans test/
js/i18n.js            dictionnaire en six langues, sélecteur et changement de langue
js/escritorio.js      fenêtres, dock, ancrage des fenêtres, Activités, raccourcis et fonds d’écran
js/archivos.js        projets, système de fichiers virtuel, visionneuse du CV
js/gestion.js         fichiers de l’utilisateur : enregistrement, corbeille, restauration et éditeur de texte
js/explorador.js      application Fichiers : barre, aperçu, menu contextuel et raccourcis
js/barra.js           menu d’état, calendrier, menu du bureau et arrêt
js/navegador.js       navigateur GitHub avec onglets, recharger et vues du README et des fichiers
js/github.js          données GitHub avec cache de 5 minutes
js/apps.js            centre logiciel, terminal, démineur, canevas et réglages
js/programas.js       calculatrice, notes, snake et moniteur
js/juegos.js          Tetris, 2048 et Pong
js/contacto.js        fenêtre de contact et formulaire de message en trois étapes ; mailto: ou Web3Forms
js/boot.js            écran de démarrage (une fois par session)
test/                 tests Node
assets/               captures d’écran, image de couverture et le CV (facultatif)
favicon.svg           icône de l’onglet
```

## Notes et limites

- **API GitHub :** le navigateur, le moniteur et le terminal utilisent l’API publique sans authentification, qui autorise environ 60 requêtes par heure et par visiteur. Les réponses sont gardées 5 minutes dans le navigateur ; *Recharger* et *Actualiser* demandent des données récentes. Quand la limite est atteinte, les dernières données enregistrées s’affichent, avec un lien vers le profil GitHub.
- **Données publiques uniquement :** le navigateur affiche le profil public et les dépôts publics. Les dépôts privés ne sont jamais affichés.
- **Couverture linguistique :** l’interface, les applications, la sortie du terminal, les textes des projets et le résumé du CV sont traduits. Les descriptions des dépôts viennent de GitHub dans leur langue d’origine. Les noms de dossiers utilisés dans les chemins du terminal gardent leur nom interne et sont affichés traduits.
- **Polices chinoises et hindi :** Ubuntu n’inclut pas les glyphes CJK ni devanagari ; la page utilise les polices de secours du système.
- **Données enregistrées :** fichiers, notes, scores, langue et réglages sont gardés dans le stockage local du navigateur. Effacer les données du site les supprime.
- **Valeurs de disponibilité :** les valeurs de la commande `hire` sont des exemples à vérifier avant publication.
- **Commentaires du code** en espagnol.

## Contact

<div align="center">

<a href="https://matthewgaray.dev" title="Site web"><img src="assets/contact/web.svg" alt="Site web" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/Matthew-Garay" title="GitHub"><img src="assets/contact/github.svg" alt="GitHub" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://www.linkedin.com/in/matthewgarayperez/" title="LinkedIn"><img src="assets/contact/linkedin.svg" alt="LinkedIn" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="mailto:1911.garay.perez@gmail.com" title="Gmail"><img src="assets/contact/gmail.svg" alt="Gmail" width="52" height="52"></a>

</div>

<br>

---

<div align="center">

<sub><b>Matthew Garay · Portfolio</b> &nbsp;·&nbsp; <a href="LICENSE">Licence MIT</a></sub>

</div>
