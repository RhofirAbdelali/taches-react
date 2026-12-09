# taches-react

Interface React pour gérer une liste de tâches. Elle utilise l'API REST [api-taches-spring](https://github.com/RhofirAbdelali/api-taches-spring).

## Fonctionnalités

- Afficher la liste des tâches
- Ajouter une tâche
- Cocher une tâche comme terminée
- Supprimer une tâche
- Message d'erreur si l'API est injoignable

## Technologies

- React 18
- Vite
- Vitest et Testing Library

## Lancer le projet

1. Démarrer l'API (`mvn spring-boot:run` dans api-taches-spring, port 8080).
2. Puis :

```bash
npm install
npm run dev
```

L'adresse de l'API se change avec la variable `VITE_API_URL` (par défaut `http://localhost:8080/api/taches`).

## Lancer les tests

```bash
npm test
```

## Construire pour la production

```bash
npm run build
```
