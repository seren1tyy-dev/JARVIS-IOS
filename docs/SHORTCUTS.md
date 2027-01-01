# Raccourcis iOS pour JARVIS (iOS 26)

## Mode vocal avec Siri — recommandé sur iPhone

La page web ne peut pas écouter en permanence. Pour obtenir un fonctionnement proche du mode mains libres de Windows, crée un raccourci iOS nommé exactement **JARVIS** :

1. Ouvre l’app **Raccourcis** et touche **+**.
2. Nomme le raccourci **JARVIS**.
3. Ajoute l’action **Dicter du texte** (langue : Français ; arrêter l’écoute : après une pause).
4. Ajoute l’action **Encoder le texte** si elle est disponible, en encodage URL / composant URL.
5. Ajoute l’action **URL** et construis cette adresse :
   `https://seren1tyy-dev.github.io/JARVIS-IOS/app/?say=` suivie du résultat de l’action d’encodage.
6. Ajoute l’action **Ouvrir les URL**.
7. Enregistre le raccourci.

Ensuite, dis **« Dis Siri, JARVIS »**. Siri lance le raccourci, dicte ta demande, puis ouvre JARVIS avec le texte reconnu. JARVIS traite la commande : par exemple « ouvre Spotify ».

Si l’action **Encoder le texte** n’apparaît pas, insère directement la variable de texte dicté après `?say=` dans l’action URL ; si la phrase contient des caractères spéciaux, l’encodage URL est préférable.

## Autres raccourcis iOS

JARVIS peut lancer les raccourcis suivants par leur nom exact via `shortcuts://run-shortcut?name=...` :

| Nom | Actions conseillées |
|---|---|
| `JARVIS - Agenda` | Rechercher les événements du calendrier (aujourd’hui), puis afficher le résultat |
| `JARVIS - Rappels` | Rechercher les rappels non terminés, puis afficher le résultat |
| `JARVIS - Notes` | Demander une entrée, puis Créer une note |
| `JARVIS - Météo` | Obtenir la météo actuelle, puis Énoncer le texte |
| `JARVIS - Recherche` | Demander une entrée, construire une URL Google avec la requête encodée, ouvrir l’URL |

Spotify est lancé avec son schéma d’application `spotify://` ; aucun raccourci Spotify distinct n’est nécessaire.

## Bouton vocal de la page

Le bouton utilise `SpeechRecognition` / `webkitSpeechRecognition` si le navigateur les expose. Si cette API est absente, JARVIS indique de passer par Siri. La synthèse vocale utilise la voix française installée sur l’iPhone.

## Limites iOS

- Une page web ne peut pas garder le micro ouvert en permanence ni écouter le mot « JARVIS » en arrière-plan.
- Siri doit être activé et le raccourci doit être créé manuellement par l’utilisateur.
- iOS peut demander une autorisation à la première exécution.
- Les raccourcis ne donnent pas à une page web un accès illimité aux données de l’iPhone.
- Les actions sensibles doivent demander confirmation.
