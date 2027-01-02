# Confidentialité et sécurité JARVIS

- Les souvenirs et les missions sont conservés dans le stockage local du navigateur sur cet appareil.
- La clé Gemini est enregistrée dans le stockage local pour éviter de la recopier à chaque ouverture. Elle n'est jamais commitée dans GitHub.
- **Important :** une clé utilisée directement dans une application web peut être lue par le navigateur et par toute personne ayant accès à l'appareil ou au profil du navigateur. Pour une application publique, il faut un serveur intermédiaire sécurisé ; ce dépôt GitHub Pages n'en fournit pas.
- Les messages, les images envoyées pour analyse et les données de conversation nécessaires à la réponse sont transmis à l'API Google Gemini. Consulte les conditions de Google AI Studio avant d'envoyer des données personnelles.
- L'analyse de liens est heuristique et locale : elle ne vérifie pas la réputation d'un domaine, ne visite pas le site et ne garantit jamais qu'un lien est sûr.
- Les notifications de missions sont déclenchées lorsque la page est active et que l'utilisateur a accordé l'autorisation. Aucune surveillance ou notification en arrière-plan n'est garantie lorsque l'application est fermée.
- N'enregistre jamais de mot de passe, code bancaire, données de santé sensibles ou secrets dans la mémoire JARVIS.
- Tu peux effacer la clé dans Paramètres (⚙), supprimer les souvenirs individuellement ou effacer les données du site. Les tâches peuvent être marquées comme terminées.
- JARVIS ne fonctionne pas en écoute permanente et ne contrôle pas librement iOS. Les actions natives passent par des URL d'application ou des raccourcis iOS créés et autorisés par l'utilisateur.
