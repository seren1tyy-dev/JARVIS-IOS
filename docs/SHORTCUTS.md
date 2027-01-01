# Installer JARVIS avec Raccourcis (iOS 26)

Les noms d’actions peuvent varier légèrement selon la langue et la version d’iOS. Cherchez l’action par son nom dans la galerie Raccourcis.

## 1. Créer le raccourci principal

1. Ouvrir **Raccourcis** → **+**.
2. Nommer le raccourci `JARVIS`.
3. Ajouter **Choisir dans le menu**.
4. Titre : `Que puis-je faire pour vous ?`
5. Ajouter les options : Parler à JARVIS, Musique, Météo, Recherche Internet, Agenda, Rappels, Notes.

## 2. Branches

### Parler à JARVIS
- Ajouter l’action ChatGPT **Parler à ChatGPT Voice**, si elle est proposée par l’application installée.
- Sinon, ajouter **Ouvrir l’app** → ChatGPT. Touchez ensuite le bouton vocal dans ChatGPT.

### Musique
- **Ouvrir l’app** → Spotify.
- Optionnel : utiliser une action Spotify proposée dans la galerie si elle existe sur votre appareil.

### Météo
- **Obtenir la météo actuelle**.
- **Afficher le résultat** ou **Énoncer le texte** pour lire le résultat à voix haute.
- Autoriser l’accès à la localisation uniquement si souhaité. Sinon, configurez une ville fixe.

### Recherche Internet
- **Demander une entrée** → type Texte → question « Que souhaitez-vous rechercher ? »
- **URL** → `https://www.google.com/search?q=` suivi de la variable fournie par Demander une entrée.
- **Ouvrir les URL**.

### Agenda
- **Ouvrir l’app** → Calendrier.
- Pour afficher les prochains événements, utilisez **Rechercher des événements du calendrier**, puis **Afficher le résultat**. Vérifiez les filtres avant exécution.

### Rappels
- **Ouvrir l’app** → Rappels.
- Pour lire les tâches, utilisez **Rechercher des rappels** puis **Afficher le résultat**. Commencez en lecture seule.

### Notes
- **Ouvrir l’app** → Notes.
- Pour créer une note, ajoutez **Créer une note** et demandez le texte avec **Demander une entrée**.

### Mode Concentration
- Ajouter **Définir le mode de concentration** et choisir le mode explicitement.
- Pour éviter une activation involontaire, commencez par une action manuelle.

## 3. Lancer JARVIS

- Dans Raccourcis, touchez la tuile JARVIS.
- Dites « Dis Siri, JARVIS ».
- Dans les détails du raccourci, utilisez **Ajouter à l’écran d’accueil**.

## 4. Tester

Testez chaque branche séparément. Si une action n’apparaît pas, vérifiez que l’application correspondante est installée et à jour. Ne remplacez pas une action manquante par une action au nom inventé.
