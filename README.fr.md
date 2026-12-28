<div align="center">

<img src="favicon.svg" alt="Logo de Matthew OS" width="88" height="88">

# Matthew Garay · Portfolio

**Un portfolio personnel qui fonctionne comme un bureau : fenêtres, dock, Activités, jeux et fichiers.**

HTML, CSS et JavaScript purs &nbsp;·&nbsp; Sans framework ni étape de compilation &nbsp;·&nbsp; Quatre langues

[English](README.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [Português](README.pt.md) &nbsp;·&nbsp; **Français**

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="Le bureau avec la fenêtre sobre-mi.md, le centre logiciel et le dock" width="780"></a><br><sub><b>Bureau</b> · le site en ligne sur matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/games.webp" alt="Fenêtres de Tetris, 2048 et Pong sur le bureau" width="380"><br><sub><b>Jeux</b> · Tetris, 2048 et Pong, avec les meilleurs scores enregistrés</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/files.webp" alt="L’explorateur de fichiers affichant le dossier Documents avec sa barre d’outils" width="380"><br><sub><b>Fichiers</b> · créer, renommer, corbeille et restaurer</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="Le terminal exécutant neofetch" width="380"><br><sub><b>Terminal</b> · neofetch, gh, cat, mkdir et plus</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/contact.webp" alt="La fenêtre de contact avec le formulaire" width="380"><br><sub><b>Contact</b> · un formulaire sans serveur propre</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="L’application navigateur avec les dépôts GitHub" width="380"><br><sub><b>Navigateur</b> · profil et dépôts GitHub</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/resized-windows.webp" alt="Quatre fenêtres disposées en grille 2 par 2" width="380"><br><sub><b>Disposition des fenêtres</b> · elles se réorganisent quand l’écran rétrécit</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="assets/screenshots/mobile.webp" alt="Une seule fenêtre sur un écran de téléphone" width="200"><br><sub><b>Mobile</b> · une fenêtre à la fois sous 760 px</sub></td>
  </tr>
</table>

</div>

<br>

## Comment l’ouvrir

<table>
  <tr>
    <td width="33%" valign="top"><a href="#option-1--ouvrir-le-site-recommandé"><b>1 · Ouvrir le site</b></a><br><sub>Pour la plupart des gens. Rien à installer.</sub></td>
    <td width="33%" valign="top"><a href="#option-2--copie-locale"><b>2 · Copie locale</b></a><br><sub>Lisez le code, modifiez-le et lancez-le sur votre ordinateur.</sub></td>
    <td width="33%" valign="top"><a href="#option-3--publiez-votre-propre-copie"><b>3 · Votre propre copie</b></a><br><sub>Publiez une copie avec vos informations sur Cloudflare Pages ou GitHub Pages.</sub></td>
  </tr>
</table>

> [!IMPORTANT]
> Le formulaire de contact ne fonctionne qu’après l’activation de FormSubmit pour l’adresse de destination. Voir [Notes et limites](#notes-et-limites).

### Option 1 · Ouvrir le site (recommandé)

Rendez-vous sur **[matthewgaray.dev](https://matthewgaray.dev)**. L’écran de démarrage s’affiche une fois par session du navigateur, puis le bureau s’ouvre. Appuyez sur `Ctrl+Échap` (ou sur la seule touche Super) pour ouvrir Activités.

### Option 2 · Copie locale

**1.** Clonez le dépôt, ou téléchargez-le avec **Code → Download ZIP** puis décompressez-le :

```bash
git clone https://github.com/Matthew-Garay/Portfolio-Matthew-Garay.git
cd Portfolio-Matthew-Garay
```

**2.** Servez le dossier avec n’importe quel serveur statique. Python suffit :

```bash
python -m http.server 8000
```

**3.** Ouvrez <http://localhost:8000>.

Un serveur est nécessaire, car la page charge ses scripts et le CV avec des chemins relatifs. Ouvrir `index.html` directement depuis le gestionnaire de fichiers fonctionne pour presque toutes les applications, mais pas pour la visionneuse du CV.

### Option 3 · Publiez votre propre copie

Le site est statique : n’importe quel hébergement statique convient.

**Cloudflare Pages**

1. Faites un fork du dépôt, puis créez un projet Pages à partir de celui-ci.
2. Laissez la commande de build vide et indiquez `/` comme dossier de sortie.
3. Remplacez vos coordonnées et l’adresse du formulaire (voir [Personnalisez-le](#personnalisez-le)).

**GitHub Pages**

1. Faites un fork du dépôt.
2. Dans **Settings → Pages**, publiez depuis la branche `main`, dossier `/ (root)`.

## Ce qu’il contient

| Domaine | Ce que vous pouvez faire |
|---|---|
| **Bureau** | Déplacer, réduire, agrandir et fermer les fenêtres. Le dock garde les applications épinglées et ouvertes. Sous 760 px, une seule fenêtre est affichée à la fois. |
| **Disposition des fenêtres** | Quand la fenêtre du navigateur rétrécit, les fenêtres ouvertes se disposent en grille pour qu’aucune ne sorte de l’écran. |
| **Activités** | Recherchez des applications et des projets avec `Ctrl+Échap`. Les flèches déplacent la sélection et Entrée ouvre. |
| **Centre logiciel** | Chaque projet présente son problème, sa solution, son résultat, sa pile technique et ses liens. Les démos en ligne n’apparaissent que lorsqu’elles sont confirmées. |
| **Formulaire de contact** | Envoie le message à ma boîte mail via [FormSubmit](https://formsubmit.co). Affiche les états d’envoi, de réussite et d’erreur, et propose de réessayer ainsi qu’une solution de repli avec `mailto:`. |
| **Navigateur** | Profil GitHub, dépôts et README, lus depuis l’API publique de GitHub, avec des filtres par langage et par nom. |
| **Terminal** | Des commandes réelles sur le même système de fichiers que l’application Fichiers (voir le tableau ci-dessous). Tab complète et les flèches rappellent l’historique. |
| **Jeux** | Tetris, 2048 et Pong contre l’ordinateur. Les meilleurs scores sont enregistrés dans le navigateur. Le serpent et le démineur sont dans `Programas/Juegos`. |
| **Fichiers** | Créez, renommez, mettez à la corbeille, restaurez et supprimez définitivement des fichiers et des dossiers dans `Documents`. Menu du clic droit, barre d’outils et touches `Suppr` et `F2`. |
| **Éditeur de texte** | Les fichiers texte s’ouvrent dans un éditeur intégré qui enregistre pendant la frappe (`Ctrl+S` enregistre aussi). |
| **Petites applications** | Calculatrice, notes, serpent, démineur, une toile de dessin, un moniteur de performances et les réglages (thème, couleur d’accent et fond d’écran). |
| **Menu d’état** | Wi-Fi, son, thème et arrêt. Cliquez sur l’horloge pour les réglages et le parcours professionnel. |
| **Raccourcis** | La liste complète se trouve dans `atajos.txt` sur le bureau, avec le bouton « Réinitialiser le bureau ». |

### Commandes du terminal

| Commande | Ce qu’elle fait |
|---|---|
| `ayuda` (ou `help`) | Affiche toutes les commandes |
| `ls`, `cd`, `pwd`, `cat` | Parcourt le système de fichiers et affiche les documents et le résumé du CV (`cat cv.txt`) |
| `mkdir`, `touch`, `rm` | Crée un dossier ou un fichier texte dans `Documents`, ou met un élément à la corbeille |
| `abrir` (ou `open`) | Ouvre un programme, un document ou un projet |
| `proyectos` (ou `projects`) | Liste les projets |
| `gh repos`, `gh projects`, `gh info <repo>`, `gh open <repo>` | Dépôts publics GitHub et centre logiciel |
| `commits`, `logros` | Commits publics d’aujourd’hui et succès calculés à partir de votre activité publique |
| `neofetch`, `whoami`, `sysinfo`, `uptime`, `fecha` | Profil, informations sur l’appareil et durée de la session |
| `contacto` (ou `contact`), `hire`, `cv` | Coordonnées, disponibilité et téléchargement du CV |
| `ping [domaine]`, `web <url>` | Vérifie qu’un site répond, ou ouvre une adresse dans le navigateur |
| `lang <es\|en\|pt\|fr>` | Change la langue de toute l’interface |
| `clear` (ou `cls`) | Efface l’écran |

## Langues

L’interface est disponible en quatre langues. Utilisez le sélecteur en haut à droite, ou tapez `lang fr` dans le terminal.

| Code | Langue |
|---|---|
| `ES` | Español (par défaut) |
| `EN` | English |
| `PT` | Português |
| `FR` | Français |

À la première visite, la langue vient du navigateur (`navigator.languages`). Ensuite, le choix est enregistré dans le `localStorage` sous la clé `portfolio_lang`, et l’attribut `<html lang>`, le titre et la description de la page sont mis à jour. Les noms propres (Matthew Garay, TESCo, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare) ne sont jamais traduits.

## Lancer les tests

Les tests utilisent le lanceur de tests intégré à Node, sans dépendance :

```bash
node --test test/
```

Ils couvrent l’autocomplétion du terminal, les règles de Tetris (rotation et suppression de lignes), les déplacements de 2048 et la détection de fin de partie.

## Personnalisez-le

| Quoi | Où |
|---|---|
| Tout le texte de l’interface | `js/i18n.js` : une ligne par texte, dans l’ordre es, en, pt, fr |
| Projets (cartes, terminal, calendrier) | `PROYECTOS` dans `js/archivos.js` |
| Textes des projets (problème, solution, résultat) | Clés `caso.<id>.problema`, `caso.<id>.solucion` et `caso.<id>.resultado` dans `js/i18n.js` |
| Parcours dans le calendrier | `TRAYECTORIA` dans `js/barra.js` (les projets sont ajoutés automatiquement) |
| Disponibilité (commande `hire`) | Clés `hire.*` dans `js/i18n.js` |
| Coordonnées | Les liens du modèle `#contacto` dans `index.html` |
| Destinataire du formulaire | L’`action` du formulaire dans `index.html` (`formsubmit.co/ajax/<adresse>`) |
| Applications | Chaque `<template>` de `index.html` est une application : `data-title`, `data-icon`, `data-app` |
| Icônes | `js/iconos.js` |
| Couleurs, thèmes et fonds d’écran | `css/tema.css` |
| CV | Placez le PDF dans `assets/cv.pdf`. La visionneuse l’affiche et le télécharge sous le nom `Matthew-Garay-CV.pdf`. Sans ce fichier, elle affiche le message « CV en préparation ». |

## Structure du projet

```
index.html            bureau, barre supérieure, dock, vue Activités et modèles des applications
css/tema.css          variables du thème : couleurs claires et sombres, accents, typographie
css/escritorio.css    bureau, barre supérieure, dock, fenêtres, Activités, avis, démarrage et mobile
css/apps.css          contenu des applications : cartes de projets, navigateur, jeux, explorateur, éditeur et formulaire
js/util.js            logique pure (autocomplétion, Tetris, 2048), testée dans test/
js/i18n.js            dictionnaire de traduction, sélecteur et changement de langue
js/escritorio.js      fenêtres, dock, Activités, fonds d’écran, raccourcis et disposition des fenêtres
js/archivos.js        projets, système de fichiers virtuel et visionneuse du CV
js/gestion.js         fichiers de l’utilisateur : enregistrement, corbeille, restauration et éditeur de texte
js/explorador.js      application Fichiers : barre d’outils, menu du clic droit et raccourcis
js/barra.js           menu d’état, calendrier, menu contextuel du bureau et arrêt
js/navegador.js       navigateur GitHub
js/github.js          données GitHub avec un cache de 30 minutes
js/apps.js            centre logiciel, terminal, démineur, toile de dessin et réglages
js/programas.js       calculatrice, notes, serpent et moniteur
js/juegos.js          Tetris, 2048 et Pong
js/contacto.js        formulaire de contact (FormSubmit) avec états et solution de repli
js/boot.js            écran de démarrage (une fois par session du navigateur)
test/                 tests Node
assets/               captures des projets, captures du README, image de couverture et le CV (facultatif)
favicon.svg           icône de l’onglet
```

## Notes et limites

- **Activation du formulaire** : FormSubmit envoie un e-mail de confirmation à l’adresse de destination la première fois que le formulaire est utilisé. Les messages ne sont livrés qu’après la confirmation de ce lien, une seule fois. Les messages suivants ne demandent pas de nouvelle confirmation.
- **API GitHub** : le navigateur, le panneau d’activité et le terminal utilisent l’API publique sans authentification, qui autorise environ 60 requêtes par heure et par visiteur. Quand la limite est atteinte, les données en cache sont utilisées.
- **Couverture des langues** : toute l’interface, les applications, la sortie du terminal, les textes des projets et le résumé du CV sont traduits. Restent en espagnol, par choix : les descriptions de dépôts qui viennent de GitHub, le texte de secours pour les navigateurs sans JavaScript, les noms des dossiers internes utilisés dans les chemins du terminal (`Documentos`, `Proyectos`, `Programas`, `Papelera`, que l’interface affiche traduits) et les commentaires du code.
- **Commentaires du code** : les commentaires des fichiers JavaScript sont en espagnol.
- **Fichier du CV** : `assets/cv.pdf` n’est pas encore dans le dépôt, donc la visionneuse du CV et la commande `cv` affichent le message « en préparation ».
- **Polices** : Ubuntu et Ubuntu Mono sont chargées depuis Google Fonts ; sans connexion, les polices du système sont utilisées.
- **Fichiers enregistrés** : les fichiers et dossiers que vous créez, les scores et les notes sont conservés dans le stockage local de ce navigateur (`mos-archivos`, `mos-tetris`, `mos-2048`, `mos-pong`, `mos-notas`). Effacer les données du site les supprime. Les fichiers système (`sobre-mi.md`, `cv.pdf`, `contacto.vcf`, `habilidades.tree`) ne peuvent pas être modifiés.
- **Données de disponibilité** : les valeurs de la commande `hire` sont des exemples et doivent être vérifiées avant publication.

## Licence

Publié sous [licence MIT](LICENSE).
