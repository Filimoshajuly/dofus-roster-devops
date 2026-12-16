# Projet noté DevOps : Dofus Roster

**Jeudi 9 octobre 2026, 8h00 – 12h00 (4 heures)**, en binôme ou trinôme.

## 1. Le contexte

L'application **Dofus Roster** affiche sur une page web la liste de personnages de Dofus, avec leur classe, leur niveau, leurs succès, leur alignement (Bonta, Brâkmar ou Neutre) et leur popularité.

Elle est composée de 4 services :

| Service | Technologie | Rôle |
|---|---|---|
| `frontend` | Node.js (Express) | Génère la page HTML. Interroge le backend à l'adresse `http://backend`. |
| `backend` | Python (Flask) | Expose `/characters`. Lit les personnages dans Postgres et leur popularité dans Redis. |
| `db` | Postgres | Stocke les personnages. Le script `db/init.sql` crée la table et l'alimente. |
| `redis` | Redis | Stocke la popularité de chaque personnage. |

La popularité est initialisée par un script à exécuter **une fois** : `backend/initialize_popularity.py`.

Le bas de la page indique le nom du conteneur (ou du pod) qui a généré la page et celui qui a servi les données.

**Votre mission** : livrer cette application de bout en bout, comme une équipe DevOps le ferait. Il faut la conteneuriser, la lancer en local, construire et publier ses images automatiquement, la déployer sur Kubernetes, puis **expliquer et prouver** ce que vous avez fait.

## 2. L'IA est autorisée

Vous pouvez utiliser toutes les ressources, IA comprise, sans restriction.

En contrepartie, la note ne récompense pas la quantité de fichiers produits. Elle récompense :

- ce qui **fonctionne réellement** quand l'enseignant clone votre dépôt ;
- ce que vous avez **observé sur votre machine** et ce que vous savez **expliquer** (fichier `DECISIONS.md`).

Une réponse générique, qui pourrait s'appliquer à n'importe quel projet, ne rapporte aucun point. Ce qui compte, ce sont vos observations, vos commandes, vos erreurs et vos choix.

## 3. Ce que vous devez livrer

Dans votre dépôt de rendu, sur la branche `main` :

| Livrable                                                                                                       | Emplacement attendu                                          |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Un Dockerfile par service à construire : `backend`, `frontend`, `db` (l'image `db` embarque `init.sql`)        | `backend/Dockerfile`, `frontend/Dockerfile`, `db/Dockerfile` |
| Un fichier Compose qui lance **toute** l'application avec `docker compose up`, popularité initialisée comprise | `docker-compose.yml`                                         |
| Un workflow GitHub Actions qui construit les 3 images et les pousse sur Docker Hub                             | `.github/workflows/`                                         |
| Les manifestes Kubernetes : Deployment et Service pour chacun des 4 composants                                 | `k8s/`                                                       |
| Le fichier de décisions, complété                                                                              | `DECISIONS.md` (le modèle est fourni)                        |
| Vos captures d'écran                                                                                           | `preuves/`                                                   |

### Exigences communes

1. Sur Kubernetes, le **backend tourne avec 2 réplicas** et l'application est accessible avec `kubectl port-forward`.
2. Aucun identifiant Docker Hub dans le dépôt : utilisez les **secrets GitHub**.
3. Le dépôt doit permettre à l'enseignant de tout relancer en suivant votre `DECISIONS.md` (section « Comment lancer »).

## 4. Bonus (3 points maximum)

Pour aller plus loin, avec l'IA si vous le souhaitez. Les bonus peuvent compenser des points perdus ailleurs, mais **la note reste plafonnée à 20**. Un bonus ne compte **que s'il est expliqué** dans `DECISIONS.md` : ce que vous avez fait, pourquoi, et comment le vérifier.

- Mot de passe Postgres stocké dans un **Secret** Kubernetes
- Initialisation de la popularité par un **Job** Kubernetes
- Backend qui **se reconnecte** à Postgres au lieu de rester en erreur
- Backend servi par un **serveur de production** (et non le serveur de développement Flask en mode debug)
- **Scan de vulnérabilités** des images dans la CI (Trivy)
- **Données persistantes** sur Kubernetes (Postgres et/ou Redis survivent à la suppression de leur pod)

## 5. Barème indicatif (sur 20)

| Partie | Points | Ce qui est vérifié |
|---|---|---|
| Conteneurisation et Compose | 6 | `docker compose up` lance tout et la page s'affiche (3) ; la popularité est initialisée automatiquement (1) ; l'ordre de démarrage est géré (1) ; les données Postgres sont dans un volume (1) |
| CI GitHub Actions | 4 | Workflow exécuté avec succès dans l'onglet Actions (1) ; 3 images construites et publiées sur Docker Hub (2) ; identifiants rangés dans les secrets (1) |
| Kubernetes | 4 | Les 4 composants sont déployés et la page fonctionne via port-forward (3) ; 2 réplicas du backend, preuve à l'appui (1) |
| `DECISIONS.md` et preuves | 6 | Sections 1 à 5 (2) ; crash-tests de la section 6 réellement observés (2,5) ; section 7, l'IA et vous (1,5). Réponses précises, cohérentes avec votre dépôt et appuyées par vos observations. |
| **Bonus** | **+3 max** | Voir section 4. Note plafonnée à 20. |

## 6. Conseils pour s'organiser

- Commencez par les Dockerfiles et Compose, puis le workflow GitHub, puis Kubernetes. Testez à chaque étape.
- **Remplissez `DECISIONS.md` au fil de l'eau**, pas dans les 10 dernières minutes. Faites vos captures d'écran au moment où vous observez quelque chose.
- Faites des **commits réguliers** : l'historique fait partie du rendu.
- Une partie principale qui fonctionne et bien expliquée rapporte plus que les bonus : gardez-les pour la fin.

**Fin de l'épreuve : 12h00.** Seuls les commits poussés sur `main` avant 12h00 sont pris en compte.

## 7. Rendu

Lien d'accès au devoir : **[LIEN CLASSROOM À COMPLÉTER]**
