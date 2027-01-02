# Installation de JARVIS

## Publier avec GitHub Pages

1. Ouvre https://github.com/seren1tyy-dev/JARVIS-IOS/settings/pages.
2. Dans **Build and deployment**, choisis **Deploy from a branch**.
3. Sélectionne `main` et le dossier `/(root)`, puis enregistre.
4. Attends la publication GitHub Pages.
5. Ouvre https://seren1tyy-dev.github.io/JARVIS-IOS/app/ dans Safari.
6. Appuie sur **Partager → Sur l’écran d’accueil → Ajouter**.

## Première configuration

1. Ouvre JARVIS et appuie sur ⚙.
2. Colle une clé Gemini créée dans Google AI Studio.
3. Appuie sur **CONNECTER**.
4. Autorise le microphone ou les notifications seulement si tu souhaites utiliser ces fonctions.
5. Pour la dictée de secours iOS, crée le raccourci décrit dans [SHORTCUTS.md](SHORTCUTS.md).

## Fonctionnalités 4.0

- Assistant Gemini avec appels d'outils encadrés et planification en plusieurs étapes.
- Dictée vocale via navigateur ou raccourci iOS nommé `JARVIS`.
- Analyse d'image via l'appareil photo ou la photothèque et Gemini.
- Missions persistantes avec ajout, consultation et validation.
- Notifications de tâches échues lorsque JARVIS est ouvert et que les notifications sont autorisées.
- Analyse heuristique de liens suspects.
- Raccourci Maison via l'application Raccourcis iOS.
- Mémoire locale, export JSON et suppression des souvenirs.

## Limites importantes

- JARVIS est une web app, pas un agent natif iOS. Il ne peut pas contrôler toutes les applications ni accéder librement aux données du téléphone.
- Les schémas d'ouverture d'applications peuvent varier selon iOS et les applications installées.
- La reconnaissance vocale du navigateur n'est pas prise en charge partout. Le raccourci iOS nécessite une configuration manuelle.
- Les notifications iPhone nécessitent un mode compatible, une app web ajoutée à l'écran d'accueil sur les versions iOS qui l'exigent, et une autorisation explicite. Les échéances sont vérifiées quand la page est active ; aucune livraison en arrière-plan n'est garantie.
- La fonction de sécurité analyse quelques caractéristiques d'une URL. Elle ne consulte pas une base de réputation et ne prouve pas qu'un site est sain.
- La Maison/HomeKit n'est pas directement connectée : le bouton ouvre Raccourcis et l'utilisateur doit créer/autoriser une scène.
- La clé Gemini est stockée dans le navigateur et utilisée côté client. Pour une application publique, il faut un backend sécurisé.
- Les souvenirs et tâches restent dans le stockage local du navigateur ; effacer les données du site peut les supprimer.

