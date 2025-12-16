# Netflux

Application Angular pour TV LG webOS. Ce projet est une application web construite avec [Angular CLI](https://github.com/angular/angular-cli) version 21.0.0 et packagée pour deployment sur téléviseurs LG webOS.

## Prérequis

- **Node.js 24** (par défaut pour le développement)
- **Node.js 16** (requis uniquement pour l'installation sur TV avec `ares-install`)
- npm

## Serveur de développement

Pour démarrer le serveur de développement local :

```bash
ng serve
```

Une fois le serveur lancé, ouvrez votre navigateur et naviguez vers `http://localhost:4200/`. L'application se rechargera automatiquement lors de chaque modification des fichiers source.

## Build

Pour compiler le projet en version de production :

```bash
ng build
```

Les artefacts compilés seront stockés dans le répertoire `dist/`. Le build de production optimise l'application pour la performance.

## Package

Pour packager l'application pour TV LG webOS :

```bash
npm run package
```

Cela génère le fichier `.ipk` prêt pour le deployment : `fr.nexusolo.app_1.0.0_all.ipk`

## Installation sur TV

Pour installer l'application sur votre TV LG webOS :

1. **Installez les outils webOS avec Node.js 16** :

```bash
# Basculer vers Node 16
volta install node@16

# Installer les outils webOS
npm install -g @webos-tools/cli
```

2. **Installez l'application** :

```bash
ares-install --device TV .\fr.nexusolo.app_1.0.0_all.ipk
```

> **Note** : Assurez-vous d'avoir Node.js 16 actif lors de l'utilisation de `ares-install`. Vous pouvez revenir à Node.js 24 après avec `volta install node@24`.

## Tests

Pour exécuter les tests unitaires :

```bash
npm test
```

## Structure du projet

- `src/` - Code source de l'application
- `public/` - Fichiers publics et ressources
- `dist/` - Build compilé (généré après `ng build`)
- `angular.json` - Configuration Angular
- `tsconfig.json` - Configuration TypeScript
