# Raccourcis iOS pour JARVIS (iOS 26)

## Bouton vocal de JARVIS sur iPhone

Sur iPhone, la reconnaissance vocale intégrée au navigateur n'est pas disponible de façon fiable dans toutes les versions de Safari et dans les web apps installées. La version actuelle du bouton essaie l'API du navigateur lorsqu'elle existe ; sinon, elle lance automatiquement le raccourci iOS nommé exactement **JARVIS**.

Crée ce raccourci une seule fois :
1. Dans Raccourcis, crée un raccourci nommé **JARVIS**.
2. Ajoute **Dicter du texte** (langue Français, arrêt après une pause).
3. Ajoute **Encoder le texte** en encodage URL / composant URL.
4. Ajoute **URL** avec cette adresse, suivie du résultat encodé :
   `https://seren1tyy-dev.github.io/JARVIS-IOS/app/?say=`
5. Ajoute **Ouvrir les URL** et enregistre.

Le bouton PARLER À JARVIS lance ce raccourci si l'API vocale du navigateur n'est pas disponible. Le raccourci dicte la phrase, puis ouvre la page avec le texte reconnu. Tu peux aussi dire **« Dis Siri, JARVIS »**.

## Autres raccourcis iOS

| Nom | Actions conseillées |
|---|---|
| `JARVIS - Agenda` | Rechercher les événements du calendrier (aujourd’hui), puis afficher le résultat |
| `JARVIS - Rappels` | Rechercher les rappels non terminés, puis afficher le résultat |
| `JARVIS - Notes` | Demander une entrée, puis Créer une note |
| `JARVIS - Météo` | Obtenir la météo actuelle, puis Énoncer le texte |
| `JARVIS - Recherche` | Demander une entrée, construire une URL Google avec la requête encodée, ouvrir l’URL |

Spotify est lancé avec son schéma d’application `spotify://`.

## Limites iOS

- Une page web ne peut pas garder le micro ouvert en permanence ni écouter le mot « JARVIS » en arrière-plan.
- Siri doit être activé et le raccourci créé manuellement.
- iOS peut demander une autorisation à la première exécution.
- Les raccourcis ne donnent pas à une page web un accès illimité aux données de l’iPhone.
- Les actions sensibles peuvent demander confirmation.
