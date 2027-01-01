# Raccourcis iOS pour JARVIS (iOS 26)

Crée ces raccourcis dans l'app **Raccourcis**. JARVIS les lance par leur nom avec le lien iOS `shortcuts://run-shortcut?name=...`. Les noms doivent correspondre exactement.

| Nom du raccourci | Actions conseillées |
|---|---|
| Spotify | Ouverture directe via le lien officiel `https://open.spotify.com/` ; aucun raccourci à créer |
| `JARVIS - Agenda` | Rechercher les événements du calendrier (aujourd’hui), puis afficher le résultat |
| `JARVIS - Rappels` | Rechercher les rappels non terminés, puis afficher le résultat |
| `JARVIS - Notes` | Demander une entrée, puis Créer une note |
| `JARVIS - Météo` | Obtenir la météo actuelle, puis Énoncer le texte |
| `JARVIS - Recherche` | Demander une entrée, construire une URL Google avec la requête encodée, ouvrir l’URL |

## Voix
- Ajoute le raccourci principal JARVIS à Siri et dis « Dis Siri, JARVIS ».
- Sur la page web, le bouton Parler à JARVIS utilise la reconnaissance vocale du navigateur si elle est disponible. Sur iOS, la disponibilité dépend de Safari/iOS et des permissions.
- Si le navigateur ne propose pas cette API, utilise le micro de dictée du clavier iOS, ou Siri pour lancer le raccourci.
- La synthèse vocale utilise la voix française installée sur l'iPhone.

## Permissions et confirmation
Teste chaque raccourci séparément. iOS peut demander une autorisation la première fois. Les actions d'envoi, de suppression, d'achat ou de modification doivent toujours demander confirmation. Les URL de raccourcis ne donnent pas à une page web un accès illimité aux données de l'iPhone.
