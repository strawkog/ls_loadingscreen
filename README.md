# Singularity — écran de chargement GMod

Lance `python -m http.server 8080` depuis ce dossier et ouvre `http://localhost:8080/?preview=1` pour afficher l’état de la maquette Figma (barre à 650 pixels sur 1920).

Pour installer l’écran, dépose le dossier sur un hébergement statique HTTP(S) et ajoute cette ligne à `garrysmod/cfg/autoexec.cfg` sur le serveur GMod en remplaçant l’URL.

```cfg
sv_loadingurl "https://ton-domaine.example/loading/index.html"
```

GMod alimente la barre avec `SetFilesTotal` et `SetFilesNeeded`. Elle est indéterminée pendant l’attente des compteurs et mesure ensuite la progression des fichiers. L’état de prévisualisation est uniquement activé par le paramètre `preview`.
