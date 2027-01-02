# Raccourcis iOS pour JARVIS 4.0

## Dictée vocale de secours

Si la reconnaissance vocale Safari n'est pas disponible, le bouton **PARLER À JARVIS** lance un raccourci iOS nommé exactement `JARVIS`.

Crée ce raccourci :

1. Ouvre Raccourcis et crée un raccourci nommé `JARVIS`.
2. Ajoute **Dicter du texte** (français, arrêt après une pause).
3. Ajoute **Encoder le texte** en encodage URL / composant URL.
4. Ajoute l'action **URL** avec cette adresse suivie du texte encodé :
   `https://seren1tyy-dev.github.io/JARVIS-IOS/app/?say=`
5. Ajoute **Ouvrir les URL** et enregistre.

Quand le raccourci ouvre JARVIS avec le paramètre `say`, l'application envoie automatiquement la phrase à l'assistant.

Tu peux aussi dire « Dis Siri, JARVIS » après avoir créé le raccourci.

## Maison / HomeKit

JARVIS ne pilote pas HomeKit directement depuis Safari. Le bouton **Maison** ouvre l'application Raccourcis. Pour l'utiliser :

1. Crée un raccourci, par exemple `JARVIS - Soirée`.
2. Ajoute l'action Maison pour exécuter une scène ou contrôler un accessoire compatible.
3. Vérifie manuellement le fonctionnement du raccourci dans Raccourcis.
4. Lance-le depuis Raccourcis après que JARVIS a ouvert l'application.

Ne donne pas à un raccourci plus d'autorisations que nécessaire.

## Autres automatisations possibles

| Raccourci | Actions conseillées |
|---|---|
| `JARVIS - Agenda` | Rechercher les événements du calendrier du jour |
| `JARVIS - Rappels` | Rechercher les rappels non terminés |
| `JARVIS - Notes` | Demander une entrée, puis créer une note |
| `JARVIS - Météo` | Obtenir la météo actuelle |
| `JARVIS - Recherche` | Demander une requête, encoder le texte, ouvrir une recherche |

## Limites iOS

- Une page web ne peut pas garder le micro ouvert en permanence ni écouter « JARVIS » en arrière-plan.
- Siri doit être activé et le raccourci créé manuellement.
- iOS peut demander une autorisation à la première exécution.
- Une page web ne reçoit pas un accès illimité aux données de l'iPhone.
- Les actions sensibles peuvent demander confirmation.
