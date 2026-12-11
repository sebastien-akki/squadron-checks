## 0.2.2 · 2026-12-11

- Construite avec la bibliothèque d’extensions de Squadron 0.86 : rien ne change à l’usage.

## 0.2.1 · 2026-12-09

- Le panneau et la pastille sur la ligne de l’agent suivent la langue choisie dans les préférences de Squadron, même avant la première ouverture du panneau.
- Nécessite Squadron 0.86.0 ou plus récent.

## 0.2.0 · 2026-12-07

- Le panneau s’ouvre sur le verdict, avec Relancer et Demander à l’agent de corriger, puis deux onglets : Problèmes et Contrôles.
- Une étiquette par contrôle filtre ses problèmes, et une recherche les restreint par fichier ou message. Avec un filtre actif, Demander à l’agent de corriger n’envoie que les problèmes affichés.
- Chaque `fichier:ligne` ouvre le fichier à cette ligne dans l’éditeur de Squadron.
- L’onglet Contrôles montre l’image Docker de chaque contrôle, d’où vient la version de PHP, et active ou coupe les contrôles à la fin de chaque tour.
- Un contrôle qui n’a pas pu tourner s’affiche en rouge avec ce qu’il a dit, et les anciens résultats sont estompés pendant un nouveau contrôle.
- Le panneau et la pastille sur la ligne de l’agent suivent votre langue, l’anglais par défaut ; le message qui demande à l’agent de corriger est toujours en anglais.
- Nécessite Squadron 0.70.0 ou plus récent.

## 0.1.0 · 2026-11-24

- Première version : à la fin de chaque tour d’agent, php -l, PHPStan, PHP-CS-Fixer, lint YAML et Twig, composer validate et ESLint sur les fichiers que l’agent a modifiés, chacun avec la configuration du projet, dans Docker.
- Une pastille verte ou rouge sur la ligne de l’agent, le détail dans le panneau Contrôles, et Demander à l’agent de corriger.
- Les agents peuvent lancer les contrôles eux-mêmes avec `checks_run`.
