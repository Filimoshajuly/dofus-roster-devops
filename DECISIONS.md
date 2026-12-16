# DECISIONS.md

> Remplacez chaque bloc « _À compléter_ » par votre réponse.
> Pour chaque observation, donnez **la commande lancée** et **ce que vous avez vu** : extrait de terminal copié ici, ou capture rangée dans `preuves/` et référencée par son nom.
> Une réponse générique ne rapporte aucun point. Une réponse courte mais précise et vérifiable vaut mieux qu'une longue réponse vague.

## 0. Équipe

| Nom | Prénom | Compte GitHub |
|---|---|---|
| | | |

## 1. Comment lancer

Les commandes exactes, dans l'ordre, pour lancer l'application :

1. avec Docker Compose ;
2. sur Kubernetes (minikube), port-forward compris.

_À compléter_

## 2. Architecture

Schéma (texte, ASCII ou Mermaid) des 4 services et du script de popularité : qui appelle qui, sur quel port, avec quel nom.

Expliquez **comment le frontend trouve le backend**, dans Compose puis dans Kubernetes.

_À compléter_

## 3. Vos images

| Image | Image de base choisie | Pourquoi ce choix | Taille obtenue (`docker images`) |
|---|---|---|---|
| backend | | | |
| frontend | | | |
| db | | | |

## 4. Ordre de démarrage et popularité

a. **Observation** : que se passe-t-il si le backend démarre avant que Postgres soit prêt ? Collez le message d'erreur que vous avez obtenu.

_À compléter_

b. Comment l'avez-vous réglé dans Compose ?

_À compléter_

c. Comment et à quel moment le script `initialize_popularity.py` est-il exécuté, dans Compose puis dans Kubernetes ?

_À compléter_

## 5. Intégration continue

Quand votre workflow se déclenche-t-il, et pourquoi ce choix ? Quels tags donnez-vous aux images ? Où sont rangés les identifiants Docker Hub ?

Lien vers une exécution réussie dans l'onglet Actions :

_À compléter_

## 6. Crash-tests sur Kubernetes

Pour chaque test, indiquez : la commande lancée, ce qui s'affiche dans le navigateur, votre explication, et ce que vous avez fait pour rétablir le service.

a. **Rafraîchissez la page une dizaine de fois.** Que montre « Données servies par » ? Pourquoi ?

_À compléter_

b. **Supprimez le pod Postgres** (`kubectl delete pod <nom>`), attendez qu'il soit recréé, puis rechargez la page.

_À compléter_

c. **Supprimez le pod Redis**, attendez qu'il soit recréé, puis rechargez la page.

_À compléter_

## 7. L'IA et vous

a. Quel(s) outil(s) d'IA avez-vous utilisé(s), et pour quoi faire ?

_À compléter_

b. Donnez **au moins un exemple** de proposition de l'IA qui était fausse, inadaptée à ce projet ou risquée : l'extrait proposé, le problème, et votre correction.

_À compléter_

c. Quelle est, selon vous, la principale **limite** de votre livrable (ce qui ne serait pas acceptable en production) ?

_À compléter_

## 8. Bonus réalisés

| Bonus | Fichier(s) concerné(s) | Comment le vérifier |
|---|---|---|
| | | |
