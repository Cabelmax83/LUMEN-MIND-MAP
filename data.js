/* ============================================================
   LUMEN — Données de la carte mentale
   ------------------------------------------------------------
   Tout le contenu est ici. Structure d'un nœud :
   {
     id, title, subtitle, icon, accent, tags,
     summary, body (HTML), method { sig, params, returns },
     code [{ title, lang, source }],
     assets [{ src, caption, wide }],
     links [ids], children [...]
   }
   Les icônes disponibles : lantern, compass, folder, code,
   gamepad, image, database, terminal, wrench, rocket, book,
   map, user, camera, layers, box, flame, settings, film,
   scissors, clock, git, play, search, sun, moon, dot...
   Les accents : gold, amber, teal, violet, rose, sky, lime,
   orange, indigo, slate, red, green.
   ============================================================ */

window.LUMEN_MINDMAP = {
  meta: {
    title: 'LUMEN — Carte mentale',
    version: '1.0',
    generated: '2026-12-01',
    source: 'C:/Users/ocabe/Desktop/LUMEN',
    description: 'Carte mentale interactive et détaillée du prototype LUMEN : modules Python/Pygame, méthodes, mécaniques, organisation et assets.',
    stack: ['Python 3.12.7', 'pygame 2.6.1', 'PyTMX 3.32', 'Tiled 1.12.2']
  },

  root: {
    id: 'lumen',
    title: 'LUMEN',
    subtitle: 'Jeu d’aventure 2D top-down en Python / Pygame — exploration, collisions, caméra et lanterne.',
    kicker: 'Carte mentale · Projet Python / Pygame',
    icon: 'lantern',
    accent: 'gold',
    tags: ['Projet', 'Python', 'Pygame'],
    summary: 'LUMEN est un prototype de jeu d’aventure 2D en vue de dessus. Le joueur se déplace en huit directions dans une forêt dessinée sous Tiled, avec une caméra lissée, des collisions AABB, un inventaire superposé et une lanterne en cours d’intégration.',
    body: `<p>Cette carte documente l’intégralité du projet présent dans <code>C:\\Users\\ocabe\\Desktop\\LUMEN</code> : les <strong>9 modules Python</strong> (dont un fichier vide), les <strong>méthodes</strong>, les <strong>mécaniques</strong>, l’<strong>organisation</strong> et les <strong>assets</strong>.</p>
<p>Le projet est volontairement simple : une boucle Pygame de 800 × 600 px, un joueur de 84 × 84 px, une caméra avec zoom 1,4, une carte Tiled et un inventaire en surimpression. Le code est compact — environ 11,8 Ko de Python — mais chaque module remplit une responsabilité claire.</p>
<h4>Par où commencer ?</h4>
<ul>
  <li><strong>Vue d’ensemble</strong> : le concept, la stack, les commandes et l’état actuel.</li>
  <li><strong>Organisation</strong> : l’arborescence, le flux d’exécution et les scripts Git.</li>
  <li><strong>Modules</strong> : chaque fichier, chaque méthode, avec les extraits de code réels.</li>
  <li><strong>Mécaniques</strong> : déplacement, collisions, caméra, rendu, inventaire, lanterne.</li>
  <li><strong>Assets</strong> : animations, cartes Tiled, pack de tiles, licences et pièges de chemins.</li>
</ul>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Version documentée :</strong> le 1<sup>er</sup> décembre 2026. Le fichier <code>modules/map.py</code> a été modifié pendant l’analyse : il dessine désormais les calques d’objets et utilise <code>mapScaling = 3</code>. Cette carte décrit cette version courante, pas seulement le dernier commit Git.</div></div>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div><strong>Astuce :</strong> utilisez la recherche (<kbd>/</kbd>) pour retrouver une méthode ou un asset, et le bouton <strong>Niv. 1 / 2 / 3 / Tout</strong> pour régler la profondeur d’affichage.</div></div>`,
    children: [

      /* ============================================================
         BRANCHE 1 — VUE D'ENSEMBLE
         ============================================================ */
      {
        id: 'overview',
        title: 'Vue d’ensemble',
        subtitle: 'Concept, stack, commandes et état du prototype',
        icon: 'compass',
        accent: 'gold',
        tags: ['Lecture', 'Contexte'],
        summary: 'Les informations essentielles pour comprendre ce qu’est LUMEN, avec quoi il est construit et ce qui fonctionne aujourd’hui.',
        body: `<p>Cette branche donne le contexte avant d’entrer dans le code. Elle répond à quatre questions : <strong>qu’est-ce que LUMEN</strong>, <strong>avec quoi est-il construit</strong>, <strong>comment y jouer</strong> et <strong>dans quel état est le prototype</strong>.</p>`,
        children: [
          {
            id: 'overview-concept',
            title: 'Concept & pitch',
            subtitle: 'Un prototype d’aventure 2D top-down centré sur l’exploration',
            icon: 'sparkles',
            accent: 'gold',
            tags: ['Concept'],
            summary: 'Le joueur incarne un personnage dans une forêt, se déplace librement, ouvre un inventaire et ramasse une lanterne.',
            body: `<p>LUMEN est un <strong>prototype jouable</strong> de jeu d’aventure 2D en vue de dessus (<em>top-down</em>). Le personnage évolue dans une carte de forêt, avec une caméra qui le suit, des collisions avec le décor et un inventaire qui s’ouvre par-dessus la scène.</p>
<p>Le nom « LUMEN » et la lanterne suggèrent une direction artistique autour de la lumière : le personnage porte une lanterne, et l’animation <code>lantern_taking</code> a été ajoutée récemment. Pour l’instant, la lanterne est surtout un <strong>état booléen</strong> et une animation ; il n’y a pas encore de système de lumière dynamique.</p>
<h4>Les trois piliers du prototype</h4>
<ul>
  <li><strong>Explorer</strong> : une carte Tiled composée de couches de sol et d’objets (arbres, buissons, rochers, ombres, décals).</li>
  <li><strong>Se déplacer</strong> : huit directions, vitesse constante, collisions avec le décor et caméra lissée.</li>
  <li><strong>Interagir</strong> : ouvrir l’inventaire (<kbd>E</kbd>) et prendre la lanterne (<kbd>F</kbd>).</li>
</ul>
<p>Le prototype ne contient pas encore de combat, de dialogue, de quête, de sauvegarde ni de son. C’est une base technique et artistique, pas un jeu complet.</p>`,
            links: ['overview-genre', 'mechanics-movement', 'modules-main']
          },
          {
            id: 'overview-genre',
            title: 'Genre & inspirations',
            subtitle: 'Aventure / exploration 2D, pixel art, vue de dessus',
            icon: 'gamepad',
            accent: 'amber',
            tags: ['Genre', 'Direction artistique'],
            summary: 'Un RPG d’exploration à la Zelda / Stardew Valley, avec une identité visuelle forêt et lanterne.',
            body: `<p>Le genre visé est celui des <strong>jeux d’aventure 2D en vue de dessus</strong> : on explore une carte, on interagit avec des objets et on progresse dans un monde dessiné en pixel art. Les références les plus proches sont les RPG 2D à tiles (Zelda, Stardew Valley, RPG Maker) et les prototypes Python/Pygame de type « top-down ».</p>
<h4>Ce que le prototype emprunte déjà</h4>
<ul>
  <li>Une grille de tuiles <strong>32 × 32 px</strong> pour la forêt, avec des pièces d’arbres en objets.</li>
  <li>Un personnage de <strong>84 × 84 px</strong> découpé en feuilles de sprites de 5 colonnes.</li>
  <li>Une caméra avec <strong>zoom 1,4</strong> et un léger lissage, pour un rendu plus « console ».</li>
  <li>Des ombres douces venant du coin supérieur gauche, caractéristiques du pack <em>Forest Ground Lite</em>.</li>
</ul>
<h4>Identité visuelle</h4>
<p>La palette mélange des verts naturels, un chemin ocre, des ombres bleu-gris et une lanterne cyan. Le personnage a des cheveux orange, une tenue bleu nuit et une lanterne qui produit une lueur cyan dans les frames dédiées.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>La direction artistique est déjà lisible : forêt, chemin, lumière. La suite logique serait un système de lumière autour de la lanterne (halo, obscurité, consommation d’huile).</div></div>`,
            links: ['assets-style', 'assets-forest-map']
          },
          {
            id: 'overview-stack',
            title: 'Stack technique',
            subtitle: 'Python 3.12, pygame 2.6, PyTMX 3.32, Tiled 1.12',
            icon: 'settings',
            accent: 'sky',
            tags: ['Stack', 'Dépendances'],
            summary: 'Une stack minimaliste : pygame pour la fenêtre et le rendu, pytmx pour les cartes Tiled, pathlib pour les chemins.',
            body: `<p>Le projet repose sur trois briques principales et quelques modules de la bibliothèque standard.</p>
<div class="table-wrap"><table>
<thead><tr><th>Outil</th><th>Version</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><strong>Python</strong></td><td>3.12.7</td><td>Langage d’exécution.</td></tr>
<tr><td><strong>pygame</strong></td><td>2.6.1 (SDL 2.28.4)</td><td>Fenêtre, événements, surfaces, sprites, caméra, horloge.</td></tr>
<tr><td><strong>PyTMX</strong></td><td>3.32</td><td>Chargement des cartes Tiled (<code>.tmx</code>) et des tilesets (<code>.tsx</code>).</td></tr>
<tr><td><strong>Tiled</strong></td><td>1.12.2</td><td>Éditeur de cartes utilisé pour <code>map.tmx</code> et <code>forest_path_map.tmx</code>.</td></tr>
<tr><td><strong>pathlib</strong></td><td>stdlib</td><td>Construction portable des chemins d’assets.</td></tr>
<tr><td><strong>math</strong></td><td>stdlib</td><td>Normalisation des diagonales (<code>sqrt</code>) et choix de frame (<code>floor</code>).</td></tr>
</tbody></table></div>
<p>Aucun gestionnaire de dépendances n’est versionné : le projet utilise un environnement virtuel local <code>.venv/</code>, ignoré par Git. Il n’y a ni <code>requirements.txt</code>, ni <code>pyproject.toml</code>.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Reproductibilité :</strong> pour installer le projet sur une autre machine, il faut recréer un venv et installer <code>pygame==2.6.1</code> et <code>PyTMX==3.32</code>. Un <code>requirements.txt</code> serait un ajout utile.</div></div>`,
            code: [{
              title: 'Vérifier les versions installées',
              lang: 'bash',
              source: 'python --version\npython -c "import pygame, pytmx; print(pygame.version.ver); print(pytmx.__version__)"'
            }],
            links: ['org-venv', 'org-launch']
          },
          {
            id: 'overview-controls',
            title: 'Commandes',
            subtitle: 'ZQSD pour bouger, E pour l’inventaire, F pour la lanterne',
            icon: 'gamepad',
            accent: 'teal',
            tags: ['Contrôles'],
            summary: 'Le jeu utilise un clavier AZERTY : Z/S pour l’axe vertical, Q/D pour l’axe horizontal, E et F pour les interactions.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Touche</th><th>Action</th><th>Implémentation</th></tr></thead>
<tbody>
<tr><td><kbd>Z</kbd></td><td>Monter</td><td><code>pygame.K_z</code> → <code>dy = -1</code></td></tr>
<tr><td><kbd>S</kbd></td><td>Descendre</td><td><code>pygame.K_s</code> → <code>dy = +1</code></td></tr>
<tr><td><kbd>Q</kbd></td><td>Aller à gauche</td><td><code>pygame.K_q</code> → <code>dx = -1</code></td></tr>
<tr><td><kbd>D</kbd></td><td>Aller à droite</td><td><code>pygame.K_d</code> → <code>dx = +1</code></td></tr>
<tr><td><kbd>E</kbd></td><td>Ouvrir / fermer l’inventaire</td><td>Bascule <code>inventory.isOpenned</code></td></tr>
<tr><td><kbd>F</kbd></td><td>Prendre la lanterne</td><td><code>hero.isHoldingLantern = True</code> (si l’inventaire est fermé)</td></tr>
<tr><td><kbd>✕</kbd></td><td>Fermer la fenêtre</td><td>Événement <code>pygame.QUIT</code></td></tr>
</tbody></table></div>
<p>Les touches Z/Q sont propres à un clavier <strong>AZERTY</strong>. Sur un clavier QWERTY, il faudra appuyer sur les touches physiques Z et Q, ou modifier le code pour utiliser <code>K_w</code> et <code>K_a</code>.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div>Il n’y a pas encore de touche <kbd>Échap</kbd> pour fermer l’inventaire, ni de remappage des touches. <kbd>F</kbd> ne fonctionne que si l’inventaire est fermé.</div></div>`,
            links: ['modules-main', 'mechanics-inventory', 'mechanics-lantern']
          },
          {
            id: 'overview-loop',
            title: 'Boucle de jeu',
            subtitle: '60 FPS, delta time, mise à jour puis rendu',
            icon: 'play',
            accent: 'violet',
            tags: ['Game loop'],
            summary: 'Une boucle classique : événements → mise à jour du joueur → caméra → carte → joueur → inventaire → flip.',
            body: `<p>La boucle de <code>main.py</code> suit un ordre précis. Cet ordre est important : la caméra doit être mise à jour <strong>avant</strong> de dessiner, et le joueur doit être dessiné <strong>après</strong> la carte pour apparaître au-dessus du sol.</p>
<ol>
  <li><code>dt = clock.tick(60) / 1000</code> : limite la boucle à 60 FPS et renvoie le temps écoulé en secondes.</li>
  <li>Consommation des événements : <code>QUIT</code>, <code>KEYDOWN</code> (E, F).</li>
  <li><code>screen.fill((0, 0, 0))</code> : efface la frame précédente.</li>
  <li><code>hero.UpdatePlayer(dt, map.tmxData, map.collisions)</code> : entrées, animation, collisions, position.</li>
  <li><code>camera.UpdateCamera(hero)</code> : recalcule l’offset avec lissage.</li>
  <li><code>map.DrawMap(screen, camera)</code> : blit de la carte pré-rendue et mise à l’échelle.</li>
  <li><code>hero.DrawPlayer(screen, camera)</code> : choix de la frame, application caméra, blit.</li>
  <li><code>inventory.DrawInventory(screen)</code> si ouvert : surimpression fixe.</li>
  <li><code>pygame.display.flip()</code> : affiche la frame.</li>
</ol>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Le <code>dt</code> est utilisé pour la vitesse du joueur et le compteur d’animation. Il n’est pas utilisé par la caméra : son lissage est donc dépendant du framerate.</div></div>`,
            code: [{
              title: 'main.py — la boucle complète (l. 24-66)',
              lang: 'python',
              source: 'gameRunning = True\nwhile gameRunning:\n    dt = clock.tick(60) / 1000\n\n    for event in pygame.event.get():\n        if event.type == pygame.QUIT:\n            gameRunning = False\n        if event.type == pygame.KEYDOWN:\n            if event.key == pygame.K_e:\n                inventory.isOpenned = not inventory.isOpenned\n            if event.key == pygame.K_f and not inventory.isOpenned:\n                hero.isHoldingLantern = True\n\n    screen.fill((0, 0, 0))\n    hero.UpdatePlayer(dt, map.tmxData, map.collisions)\n    camera.UpdateCamera(hero)\n    map.DrawMap(screen, camera)\n    hero.DrawPlayer(screen, camera)\n    if inventory.isOpenned:\n        inventory.DrawInventory(screen)\n    pygame.display.flip()\n\npygame.quit()'
            }],
            links: ['modules-main', 'mechanics-movement', 'mechanics-render-order']
          },
          {
            id: 'overview-state',
            title: 'État actuel du projet',
            subtitle: 'Ce qui marche, ce qui est en cours, ce qui manque',
            icon: 'info',
            accent: 'rose',
            tags: ['État', 'Diagnostic'],
            summary: 'Le socle est fonctionnel : déplacement, collisions, caméra, carte et inventaire. La lanterne, les collisions de la nouvelle carte et l’inventaire interactif restent à finir.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Fonctionnalité</th><th>État</th><th>Détail</th></tr></thead>
<tbody>
<tr><td>Fenêtre 800 × 600</td><td><span class="badge gold">OK</span></td><td><code>pygame.display.set_mode((800, 600))</code></td></tr>
<tr><td>Déplacement 8 directions</td><td><span class="badge gold">OK</span></td><td>ZQSD, normalisation des diagonales, vitesse 350 px/s.</td></tr>
<tr><td>Collisions AABB</td><td><span class="badge gold">OK</span></td><td>Par axe, avec glissement le long des murs.</td></tr>
<tr><td>Caméra lissée + zoom</td><td><span class="badge gold">OK</span></td><td>Suivi avec <code>smoothness = 0.10</code>, zoom 1,4.</td></tr>
<tr><td>Rendu de la carte</td><td><span class="badge gold">OK</span></td><td>Tuiles + objets (arbres, ombres, décals) pré-rendus.</td></tr>
<tr><td>Animations 8 directions</td><td><span class="badge gold">OK</span></td><td><code>idle</code>, <code>run</code>, <code>lantern_taking</code>.</td></tr>
<tr><td>Inventaire</td><td><span class="badge">Partiel</span></td><td>Ouverture/fermeture et image, mais pas de slots ni d’objets.</td></tr>
<tr><td>Lanterne</td><td><span class="badge">Partiel</span></td><td>Booléen + animation, pas de lumière ni de ressource.</td></tr>
<tr><td>Collisions nouvelle carte</td><td><span class="badge">À faire</span></td><td><code>forest_path_map.tmx</code> a un calque <code>collisions</code> vide.</td></tr>
<tr><td>Sauvegarde / audio / quêtes</td><td><span class="badge">Absent</span></td><td>Pas encore implémenté.</td></tr>
</tbody></table></div>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Point bloquant actuel :</strong> la nouvelle carte <code>forest_path_map.tmx</code> n’a aucune collision. Le joueur peut donc traverser les arbres et sortir de la carte. Le code de collision fonctionne, mais la carte n’a pas encore ses rectangles.</div></div>`,
            links: ['overview-limits', 'assets-forest-map', 'roadmap-short']
          },
          {
            id: 'overview-features',
            title: 'Fonctionnalités',
            subtitle: 'La liste complète de ce que le code fait réellement',
            icon: 'check',
            accent: 'green',
            tags: ['Fonctions'],
            summary: 'Un inventaire factuel des fonctionnalités implémentées, classées par domaine.',
            body: `<h4>Affichage</h4>
<ul>
  <li>Fenêtre fixe 800 × 600, fond noir, rendu à 60 FPS.</li>
  <li>Caméra avec zoom 1,4 et suivi lissé du joueur.</li>
  <li>Carte pré-rendue sur une surface, puis mise à l’échelle à l’écran.</li>
  <li>Rendu des tuiles et des objets Tiled (images d’objets).</li>
</ul>
<h4>Joueur</h4>
<ul>
  <li>Déplacement ZQSD en 8 directions, vitesse constante.</li>
  <li>Hitbox de pieds 32 × 18 px, décalée de (26, 56).</li>
  <li>Collisions AABB par axe avec glissement.</li>
  <li>Animation <code>idle</code> / <code>run</code> / <code>lantern_taking</code> selon l’état.</li>
  <li>Changement de direction en fonction du vecteur de déplacement.</li>
</ul>
<h4>Interactions</h4>
<ul>
  <li><kbd>E</kbd> ouvre / ferme l’inventaire.</li>
  <li><kbd>F</kbd> passe <code>isHoldingLantern</code> à <code>True</code> si l’inventaire est fermé.</li>
  <li>L’inventaire est une simple image superposée, sans slots fonctionnels.</li>
</ul>
<h4>Debug</h4>
<ul>
  <li><code>Map.DrawCollisions</code> dessine les rectangles de collision en bleu (appel commenté dans <code>main.py</code>).</li>
  <li>Le rendu headless permet de sauvegarder des captures avec <code>pygame.image.save</code>.</li>
</ul>`,
            links: ['overview-limits', 'quality-debug']
          },
          {
            id: 'overview-limits',
            title: 'Limites en un coup d’œil',
            subtitle: 'Les dix points à connaître avant de modifier le projet',
            icon: 'warning',
            accent: 'red',
            tags: ['Limites', 'Attention'],
            summary: 'Des limites concentrées sur les collisions de la nouvelle carte, le rendu des objets, l’inventaire et la lanterne.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Limite</th><th>Impact</th><th>Piste</th></tr></thead>
<tbody>
<tr><td>1</td><td>Collisions vides sur <code>forest_path_map.tmx</code></td><td>Le joueur traverse les arbres et sort de la carte.</td><td>Ajouter des objets dans le calque <code>collisions</code>.</td></tr>
<tr><td>2</td><td>Pas de tri en profondeur (Y-sorting)</td><td>Le joueur passe toujours devant les arbres, même derrière.</td><td>Trier les objets par <code>rect.bottom</code> et dessiner le joueur dans le flux.</td></tr>
<tr><td>3</td><td><code>frameNumber=8</code> fixe</td><td>La feuille de lanterne a 20 frames : les frames 0-8 montrent le personnage sans lanterne, 9-16 la lanterne, 17-19 sont vides. Seules 0-7 sont chargées : la lanterne n’apparaît jamais.</td><td>Charger 17 frames pour <code>lantern_taking</code> et jouer l’animation en one-shot.</td></tr>
<tr><td>4</td><td>Ordre des directions non trié</td><td>La table <code>directions</code> dépend de l’ordre des dossiers.</td><td>Trier <code>directionFolder.iterdir()</code> ou indexer par nom.</td></tr>
<tr><td>5</td><td>Inventaire non interactif</td><td>Pas de slots, d’objets, de hover ni de drag & drop.</td><td>Utiliser <code>inventorySheet.png</code> et <code>slot_hovered.png</code>.</td></tr>
<tr><td>6</td><td>Lanterne sans système de lumière</td><td>Le booléen ne change que l’animation idle.</td><td>Créer un halo, une obscurité et une ressource d’huile.</td></tr>
<tr><td>7</td><td>Caméra non bornée</td><td>On peut voir le noir autour de la carte.</td><td>Clamper l’offset aux dimensions de la carte.</td></tr>
<tr><td>8</td><td>Lissage caméra dépendant du FPS</td><td>Le comportement change si le framerate baisse.</td><td>Utiliser <code>1 - exp(-k * dt)</code>.</td></tr>
<tr><td>9</td><td>Chemins de tilesets externes</td><td>Les cartes ne se chargent pas sur une autre machine.</td><td>Copier les tilesets dans <code>assets/</code> et utiliser des chemins relatifs.</td></tr>
<tr><td>10</td><td>Pas de <code>requirements.txt</code></td><td>Installation non reproductible.</td><td>Ajouter les versions de pygame et PyTMX.</td></tr>
</tbody></table></div>`,
            links: ['roadmap-short', 'quality-errors', 'assets-paths']
          }
        ]
      },

      /* ============================================================
         BRANCHE 2 — ORGANISATION
         ============================================================ */
      {
        id: 'organisation',
        title: 'Organisation',
        subtitle: 'Arborescence, flux, dépendances et outillage Git',
        icon: 'folder',
        accent: 'sky',
        tags: ['Projet', 'Structure'],
        summary: 'Un projet plat et lisible : un dossier modules, un dossier assets, un environnement virtuel local et deux scripts Git.',
        body: `<p>LUMEN n’utilise ni package Python ni architecture en couches. C’est un projet <strong>plat</strong> : les modules s’importent directement les uns les autres, et les assets sont rangés par type. Cette simplicité est adaptée à un prototype, mais elle a quelques conséquences (imports dépendants du dossier courant, pas de <code>__main__</code>, pas de <code>requirements.txt</code>).</p>`,
        children: [
          {
            id: 'org-tree',
            title: 'Arborescence commentée',
            subtitle: 'Tout le projet, dossier par dossier',
            icon: 'folder',
            accent: 'sky',
            tags: ['Arborescence'],
            summary: 'La racine contient modules/, assets/, .venv/, .git/ et deux scripts .bat. Le dossier mindmap/ contient cette carte.',
            body: `<pre class="tree">LUMEN/
├─ .git/                     historique Git
├─ .venv/                    environnement virtuel Python (ignoré par Git)
├─ assets/
│  ├─ animations/
│  │  ├─ idle/               8 directions × 1 feuille de 10 frames
│  │  ├─ run/                8 directions × 1 feuille de 10 frames
│  │  └─ lantern_taking/     8 directions × 1 feuille de 20 frames
│  ├─ inventory/
│  │  ├─ inventoryExample.png    panneau 4×4 utilisé par le jeu
│  │  ├─ inventorySheet.png      variantes de panneaux (non utilisé)
│  │  └─ slot_hovered.png        slot survolé (non utilisé)
│  └─ maps/
│     ├─ map.tmx              ancienne carte 30×20, tuiles 16 px
│     ├─ map_test.tmx         carte de test 30×20, tuiles 256 px
│     ├─ all-types.tsx/.png   tileset 2048×1536 (48 tuiles)
│     └─ placeholder_test_zone/
│        ├─ forest_path_map.tmx   carte actuelle 24×16, tuiles 32 px
│        ├─ ground_fills/edges    sol et bords
│        ├─ nature/               arbres, buissons, rochers, décals
│        ├─ nature_shadowed/      mêmes pièces avec ombre intégrée
│        ├─ previews/             aperçus de la carte
│        ├─ README.txt            documentation du pack
│        └─ LICENSE.txt           licence du pack
├─ modules/
│  ├─ main.py                point d’entrée et boucle de jeu
│  ├─ settings.py            chemins d’assets + horloge
│  ├─ player.py              contrôleur du joueur
│  ├─ animation.py           chargement des animations
│  ├─ spriteSheetCutter.py   découpage des feuilles de sprites
│  ├─ camera.py              caméra, zoom, transformations
│  ├─ map.py                 chargement et rendu Tiled + collisions
│  ├─ inventory.py           panneau d’inventaire
│  └─ lantern.py             fichier vide (0 octet), placeholder
├─ mindmap/                  cette carte interactive
├─ .gitignore
├─ github_pull.bat           git fetch + pull --rebase
└─ update_github.bat         git add/commit + pull --rebase + push</pre>
<p>Le dossier <code>mindmap/</code> est un ajout de documentation : il ne fait pas partie du jeu et peut être supprimé sans casser l’exécution.</p>`,
            links: ['org-folders', 'assets-tree']
          },
          {
            id: 'org-folders',
            title: 'Rôle des dossiers',
            subtitle: 'Ce qui est du code, des assets, de l’outillage ou de la documentation',
            icon: 'layers',
            accent: 'indigo',
            tags: ['Dossiers'],
            summary: 'modules/ = code exécutable ; assets/ = données graphiques ; .venv/ = dépendances ; mindmap/ = documentation.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Dossier</th><th>Rôle</th><th>Versionné ?</th></tr></thead>
<tbody>
<tr><td><code>modules/</code></td><td>Code Python du jeu : boucle, joueur, caméra, carte, inventaire.</td><td>Oui</td></tr>
<tr><td><code>assets/</code></td><td>Animations, images d’inventaire, cartes Tiled, tilesets, aperçus.</td><td>Oui (sauf ajouts récents)</td></tr>
<tr><td><code>.venv/</code></td><td>Interpréteur et paquets Python locaux (pygame, PyTMX).</td><td>Non (ignoré)</td></tr>
<tr><td><code>.git/</code></td><td>Historique, branches et remote GitHub.</td><td>—</td></tr>
<tr><td><code>mindmap/</code></td><td>Carte mentale HTML autonome, données et aperçus.</td><td>Non suivi pour l’instant</td></tr>
<tr><td><code>__pycache__/</code></td><td>Bytecode Python généré.</td><td>Non (ignoré)</td></tr>
</tbody></table></div>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div>Le dossier <code>assets/maps/placeholder_test_zone/</code> est actuellement <strong>non suivi</strong> par Git (<code>??</code> dans <code>git status</code>). La nouvelle carte et ses tilesets ne sont donc pas encore dans le dépôt distant.</div></div>`,
            links: ['org-status', 'org-git']
          },
          {
            id: 'org-flow',
            title: 'Flux d’exécution',
            subtitle: 'Du lancement de main.py au premier pixel affiché',
            icon: 'play',
            accent: 'teal',
            tags: ['Exécution'],
            summary: 'main.py initialise pygame, la fenêtre, la caméra, le joueur, l’inventaire et la carte, puis entre dans la boucle.',
            body: `<ol>
  <li><strong>Import des modules</strong> : <code>main.py</code> importe <code>Animation</code>, <code>settings</code>, <code>Player</code>, <code>Map</code>, <code>Camera</code>, <code>Inventory</code>.</li>
  <li><strong><code>pygame.init()</code></strong> : initialise les sous-systèmes pygame.</li>
  <li><strong>Fenêtre</strong> : <code>pygame.display.set_mode((800, 600))</code>.</li>
  <li><strong>Caméra</strong> : <code>Camera(800, 600)</code>, zoom 1,4, lissage 0,10.</li>
  <li><strong>Joueur</strong> : <code>Player(84, 84)</code> → construit <code>Animation</code> → charge les 24 feuilles de sprites → découpe 8 frames par direction.</li>
  <li><strong>Inventaire</strong> : <code>Inventory(150, 220, 125.5, 125.5)</code> → charge <code>inventoryExample.png</code>, le met à l’échelle 0,3.</li>
  <li><strong>Carte</strong> : <code>Map(forest_path_map.tmx)</code> → charge pytmx, pré-rend les tuiles et les objets, construit les collisions.</li>
  <li><strong>Boucle</strong> : <code>while gameRunning:</code> → dt, événements, update, draw, flip.</li>
  <li><strong>Sortie</strong> : <code>pygame.quit()</code> quand <code>QUIT</code> est reçu.</li>
</ol>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div>L’ordre d’instanciation est important : <code>pygame.display.set_mode</code> doit précéder <code>Player(84, 84)</code>, car <code>SpriteSheetCutter</code> appelle <code>convert_alpha()</code>, qui nécessite un mode vidéo actif.</div></div>`,
            code: [{
              title: 'main.py — initialisation (l. 8-22)',
              lang: 'python',
              source: 'pygame.init()\n\nscreen = pygame.display.set_mode((800, 600))\n\ncamera = Camera(800, 600)\nhero = Player(84, 84)\ninventory = Inventory(150, 220, 125.5, 125.5)\nmap = Map(maps_folder_placeholder / "forest_path_map.tmx")'
            }],
            links: ['modules-main', 'modules-player', 'modules-map']
          },
          {
            id: 'org-deps',
            title: 'Graphe de dépendances',
            subtitle: 'Qui importe qui, et dans quel sens',
            icon: 'git',
            accent: 'violet',
            tags: ['Dépendances'],
            summary: 'main.py dépend de tout ; player.py dépend de animation.py ; animation.py dépend de spriteSheetCutter.py ; map.py dépend de pytmx.',
            body: `<pre class="tree">main.py
├─ settings.py          (chemins, horloge)
├─ player.py
│  ├─ animation.py
│  │  └─ spriteSheetCutter.py
│  └─ settings.py
├─ camera.py
├─ map.py
│  └─ pytmx
└─ inventory.py
   └─ settings.py

lantern.py              (vide, importé par personne)</pre>
<div class="table-wrap"><table>
<thead><tr><th>Module</th><th>Dépend de</th><th>Est utilisé par</th></tr></thead>
<tbody>
<tr><td><code>settings.py</code></td><td><code>pygame</code>, <code>pathlib</code></td><td><code>main</code>, <code>player</code>, <code>animation</code>, <code>inventory</code></td></tr>
<tr><td><code>spriteSheetCutter.py</code></td><td><code>pygame</code></td><td><code>animation</code></td></tr>
<tr><td><code>animation.py</code></td><td><code>pygame</code>, <code>spriteSheetCutter</code>, <code>pathlib</code></td><td><code>player</code></td></tr>
<tr><td><code>player.py</code></td><td><code>pygame</code>, <code>math</code>, <code>animation</code>, <code>settings</code></td><td><code>main</code></td></tr>
<tr><td><code>camera.py</code></td><td><code>pygame</code></td><td><code>main</code></td></tr>
<tr><td><code>map.py</code></td><td><code>pygame</code>, <code>pytmx</code></td><td><code>main</code></td></tr>
<tr><td><code>inventory.py</code></td><td><code>pygame</code>, <code>settings</code></td><td><code>main</code></td></tr>
</tbody></table></div>
<p>Il n’y a pas de dépendance circulaire. En revanche, plusieurs modules appellent <code>pygame.init()</code> à l’import (player, camera, map, inventory), ce qui est redondant mais inoffensif.</p>`,
            links: ['modules-settings', 'modules-player', 'modules-animation']
          },
          {
            id: 'org-launch',
            title: 'Lancer le jeu',
            subtitle: 'La commande exacte et les pièges de répertoire',
            icon: 'terminal',
            accent: 'green',
            tags: ['Lancement'],
            summary: 'Depuis la racine : .venv\\Scripts\\python.exe modules\\main.py. Les imports plats fonctionnent car Python ajoute modules/ au sys.path.',
            body: `<h4>Windows (PowerShell ou cmd)</h4>
<pre class="tree">cd C:\\Users\\ocabe\\Desktop\\LUMEN
.\\.venv\\Scripts\\python.exe modules\\main.py</pre>
<p>Quand on exécute <code>python modules/main.py</code>, Python ajoute le dossier du script (<code>modules/</code>) à <code>sys.path</code>. Les imports <code>from animation import Animation</code> fonctionnent donc, même si <code>modules</code> n’est pas un package.</p>
<h4>Ce qui ne marche pas</h4>
<pre class="tree"># Depuis la racine, avec le module -m : les imports plats échouent
python -m modules.main
# ModuleNotFoundError: No module named 'animation'</pre>
<h4>Ce qui marche aussi</h4>
<pre class="tree">cd modules
..\\.venv\\Scripts\\python.exe main.py</pre>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour rendre le projet exécutable depuis n’importe où, ajoutez un <code>__init__.py</code> dans <code>modules/</code> et utilisez des imports relatifs (<code>from .animation import Animation</code>) ou un <code>pyproject.toml</code>.</div></div>`,
            code: [{
              title: 'Lancement recommandé',
              lang: 'bash',
              source: 'cd C:\\Users\\ocabe\\Desktop\\LUMEN\n.\\.venv\\Scripts\\python.exe modules\\main.py'
            }],
            links: ['org-venv', 'modules-main']
          },
          {
            id: 'org-venv',
            title: 'Environnement virtuel',
            subtitle: 'Python 3.12.7, pygame 2.6.1, PyTMX 3.32',
            icon: 'box',
            accent: 'teal',
            tags: ['Installation'],
            summary: 'Le .venv local contient Python 3.12.7 et les deux dépendances. Il est ignoré par Git et doit être recréé ailleurs.',
            body: `<p>Le fichier <code>.venv/pyvenv.cfg</code> indique :</p>
<ul>
  <li><code>home = C:\\Users\\ocabe\\AppData\\Local\\Programs\\Python\\Python312</code></li>
  <li><code>version_info = 3.12.7</code></li>
  <li><code>include-system-site-packages = false</code></li>
</ul>
<p>Les paquets installés dans <code>.venv/Lib/site-packages</code> sont <code>pygame 2.6.1</code> et <code>PyTMX 3.32</code>.</p>
<h4>Recréer l’environnement</h4>
<pre class="tree">python -m venv .venv
.\\.venv\\Scripts\\activate
pip install pygame==2.6.1 PyTMX==3.32</pre>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div>Le dossier <code>.venv/</code> est dans <code>.gitignore</code>. Il n’est pas portable tel quel : un environnement virtuel contient des chemins absolus vers l’interpréteur.</div></div>`,
            code: [{
              title: 'requirements.txt suggéré',
              lang: 'text',
              source: 'pygame==2.6.1\nPyTMX==3.32'
            }],
            links: ['overview-stack', 'org-launch']
          },
          {
            id: 'org-git',
            title: 'Git & scripts',
            subtitle: 'Dépôt GitHub, branche main, deux scripts .bat',
            icon: 'git',
            accent: 'orange',
            tags: ['Git', 'Outillage'],
            summary: 'Le dépôt pointe vers github.com/Cabelmax83/LUMEN---WORK. update_github.bat commit et push ; github_pull.bat récupère les changements.',
            body: `<p>Le dépôt distant est <code>https://github.com/Cabelmax83/LUMEN---WORK</code>, branche <code>main</code>. L’historique contient 29 commits, du 7 novembre 2026 au 30 novembre 2026, avec des messages majoritairement automatiques (« Update LUMEN project »).</p>
<h4><code>update_github.bat</code></h4>
<ol>
  <li>Vérifie que <code>.git</code> existe.</li>
  <li><code>git add -A</code> : ajoute toutes les modifications suivies et non suivies (hors <code>.gitignore</code>).</li>
  <li><code>git diff --cached --quiet</code> : si aucun changement, affiche « Aucun changement ».</li>
  <li>Sinon, <code>git commit -m "Update LUMEN project"</code>.</li>
  <li><code>git pull --rebase origin main</code> puis <code>git push origin main</code>.</li>
</ol>
<h4><code>github_pull.bat</code></h4>
<ol>
  <li><code>git fetch origin</code>.</li>
  <li><code>git pull --rebase origin main</code>.</li>
</ol>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div>Les commentaires des scripts contiennent des caractères mal encodés (<code>VǸrifier</code>), signe que les fichiers .bat sont en UTF-8 alors que <code>cmd.exe</code> attend la page de codes Windows. Cela n’empêche pas l’exécution, mais l’affichage est incorrect. Ajoutez <code>chcp 65001 &gt;nul</code> ou enregistrez en ANSI.</div></div>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Attention aux licences :</strong> <code>git add -A</code> ajouterait aussi <code>assets/maps/placeholder_test_zone/</code>, dont la licence interdit la redistribution des fichiers sur un dépôt public. Voir la branche <strong>Assets → Licences</strong>.</div></div>`,
            code: [{
              title: 'update_github.bat — cœur du script',
              lang: 'bat',
              source: 'git add -A\n\ngit diff --cached --quiet\nif not errorlevel 1 (\n    echo Aucun changement a enregistrer.\n) else (\n    git commit -m "Update LUMEN project"\n)\n\ngit pull --rebase origin main\ngit push origin main'
            }],
            links: ['org-status', 'assets-licenses']
          },
          {
            id: 'org-conventions',
            title: 'Conventions & style',
            subtitle: 'Nommage, imports, commentaires et typographie',
            icon: 'book',
            accent: 'slate',
            tags: ['Style'],
            summary: 'Le code mélange camelCase et snake_case, utilise des imports plats et commente en anglais/français. Il reste lisible mais perfectible.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Élément</th><th>Convention observée</th><th>Recommandation</th></tr></thead>
<tbody>
<tr><td>Classes</td><td><code>Player</code>, <code>Camera</code>, <code>Map</code>, <code>Inventory</code></td><td>PascalCase — cohérent.</td></tr>
<tr><td>Méthodes</td><td><code>UpdatePlayer</code>, <code>DrawMap</code>, <code>UpdateCamera</code></td><td>PEP 8 préfère <code>update_player</code>, mais le camelCase est cohérent.</td></tr>
<tr><td>Variables</td><td><code>gameRunning</code>, <code>spriteWidth</code>, <code>isHoldingLantern</code></td><td>camelCase ; mélange avec <code>tmxData</code>, <code>mapScaling</code>.</td></tr>
<tr><td>Imports</td><td><code>import pygame, math</code> sur une ligne</td><td>Un import par ligne est plus lisible.</td></tr>
<tr><td>Commentaires</td><td>Anglais et français mélangés</td><td>Choisir une langue.</td></tr>
<tr><td>Chaînes</td><td>Guillemets doubles et simples</td><td>Uniformiser.</td></tr>
<tr><td>Fin de fichier</td><td><code>settings.py</code> sans newline final</td><td>Ajouter un saut de ligne.</td></tr>
</tbody></table></div>
<h4>Exemples de nommage</h4>
<ul>
  <li><code>self.spriteWidthAdjusted</code> / <code>self.spriteHeightAdjusted</code> : la hitbox, pas la taille du sprite.</li>
  <li><code>self.isOpenned</code> : faute de frappe (devrait être <code>isOpened</code>).</li>
  <li><code>lenght</code> dans <code>player.py</code> : faute de frappe (devrait être <code>length</code>).</li>
  <li><code>currentAnimation = 'IDLE'</code> : majuscules initiales, alors que les clés sont en minuscules.</li>
</ul>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Un passage de <code>ruff</code> ou <code>black</code> uniformiserait le style sans changer le comportement.</div></div>`,
            links: ['modules-player', 'modules-inventory']
          },
          {
            id: 'org-status',
            title: 'État Git & fichiers non suivis',
            subtitle: 'Ce qui est modifié, ce qui est untracked',
            icon: 'info',
            accent: 'rose',
            tags: ['Git', 'État'],
            summary: 'Trois modules modifiés (main, map, settings) et le dossier placeholder_test_zone non suivi. La carte mentale est aussi untracked.',
            body: `<p>Au moment de l’analyse, <code>git status --short</code> renvoie :</p>
<pre class="tree"> M modules/main.py
 M modules/map.py
 M modules/settings.py
?? assets/maps/placeholder_test_zone/
?? mindmap/</pre>
<h4>Détail des modifications</h4>
<ul>
  <li><code>settings.py</code> : ajout de <code>maps_folder_placeholder</code>.</li>
  <li><code>main.py</code> : chargement de <code>forest_path_map.tmx</code> au lieu de <code>map.tmx</code>.</li>
  <li><code>map.py</code> : <code>mapScaling = 3</code>, rendu des calques d’objets, suppression du code commenté de Y-sorting.</li>
</ul>
<p>Le dernier commit (<code>a365033</code>, 30 novembre 2026) a ajouté les animations de lanterne et <code>map.tmx</code>, mais pas la nouvelle carte de forêt.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div>La carte mentale <code>mindmap/</code> est volontairement autonome. Si vous la versionnez, ajoutez-la au dépôt ou déplacez-la hors du projet.</div></div>`,
            links: ['org-git', 'org-folders']
          }
        ]
      },

      /* ============================================================
         BRANCHE 3 — MODULES
         ============================================================ */
      {
        id: 'modules',
        title: 'Modules Python',
        subtitle: 'Les neuf fichiers, leurs méthodes et leur code réel',
        icon: 'code',
        accent: 'teal',
        tags: ['Code', 'Python'],
        summary: 'Neuf fichiers, 354 lignes, treize méthodes ou fonctions : chaque module est détaillé avec sa signature, ses paramètres, son rôle et ses pièges.',
        body: `<p>Cette branche est le cœur de la carte : elle parcourt <strong>chaque fichier Python</strong> du projet, dans l’ordre de dépendance. Pour chaque module, vous trouverez son rôle, ses constantes, ses méthodes, les extraits de code réels et les points d’attention.</p>
<div class="table-wrap"><table>
<thead><tr><th>Module</th><th>Lignes</th><th>Rôle</th><th>État</th></tr></thead>
<tbody>
<tr><td><code>settings.py</code></td><td>10</td><td>Chemins d’assets et horloge globale.</td><td><span class="badge gold">Stable</span></td></tr>
<tr><td><code>main.py</code></td><td>68</td><td>Point d’entrée, fenêtre, événements, boucle.</td><td><span class="badge gold">Fonctionnel</span></td></tr>
<tr><td><code>player.py</code></td><td>98</td><td>Entrées, déplacement, collisions, animation.</td><td><span class="badge gold">Fonctionnel</span></td></tr>
<tr><td><code>animation.py</code></td><td>45</td><td>Scan des dossiers et chargement des frames.</td><td><span class="badge">Fragile</span></td></tr>
<tr><td><code>spriteSheetCutter.py</code></td><td>15</td><td>Découpage des feuilles de sprites.</td><td><span class="badge">Limité</span></td></tr>
<tr><td><code>camera.py</code></td><td>43</td><td>Suivi lissé, zoom et transformations.</td><td><span class="badge gold">Fonctionnel</span></td></tr>
<tr><td><code>map.py</code></td><td>60</td><td>Chargement Tiled, rendu, collisions.</td><td><span class="badge">En évolution</span></td></tr>
<tr><td><code>inventory.py</code></td><td>15</td><td>Panneau d’inventaire superposé.</td><td><span class="badge">Prototype</span></td></tr>
<tr><td><code>lantern.py</code></td><td>0</td><td>Placeholder vide.</td><td><span class="badge">Vide</span></td></tr>
</tbody></table></div>
<p>Le total est de <strong>354 lignes</strong> de Python, dont 68 pour la boucle principale et 98 pour le joueur. Le projet est donc très compact : la complexité vient surtout des conventions de Tiled et des espaces de coordonnées, pas du volume de code.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Méthodes documentées :</strong> <code>Player.__init__</code>, <code>Player.UpdatePlayer</code>, <code>Player.DrawPlayer</code>, <code>Animation.__init__</code>, <code>SpriteSheetCutter</code>, <code>Camera.__init__</code>, <code>Camera.UpdateCamera</code>, <code>Camera.Apply</code>, <code>Map.__init__</code>, <code>Map.DrawMap</code>, <code>Map.DrawCollisions</code>, <code>Inventory.__init__</code>, <code>Inventory.DrawInventory</code>.</div></div>`,
        children: [
          {
            id: 'modules-settings',
            title: 'settings.py',
            subtitle: 'Chemins d’assets et horloge partagée',
            icon: 'settings',
            accent: 'slate',
            tags: ['Module', 'Configuration'],
            summary: 'Dix lignes qui centralisent les dossiers d’assets et l’horloge pygame utilisée par la boucle.',
            body: `<p><code>settings.py</code> n’expose aucune classe ni fonction : seulement <strong>cinq chemins</strong> et une <strong>horloge</strong>. C’est le seul endroit où les dossiers sont définis, ce qui évite de répéter des chemins relatifs dans chaque module.</p>
<p>Le calcul <code>Path(__file__).parent.parent / "assets"</code> rend les chemins indépendants du répertoire courant : <code>__file__</code> pointe vers <code>modules/settings.py</code>, son parent est <code>modules/</code>, son parent parent est la racine du projet, puis <code>/ "assets"</code>.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><code>clock</code> est un objet <strong>mutable partagé</strong> : tous les modules qui l’importent utilisent la même horloge. C’est voulu ici, mais cela rend le module dépendant de pygame et de son initialisation.</div></div>`,
            code: [{
              title: 'settings.py — fichier complet',
              lang: 'python',
              source: 'import pygame\nfrom pathlib import Path\n\nassets_folder = Path(__file__).parent.parent / "assets"\nanimations_folder = assets_folder / "animations"\nmaps_folder = assets_folder / "maps"\ninventory_folder = assets_folder / "inventory"\nmaps_folder_placeholder = assets_folder / "maps" / "placeholder_test_zone"\n\nclock = pygame.time.Clock()'
            }],
            children: [
              {
                id: 'settings-paths',
                title: 'Constantes de chemins',
                subtitle: 'Cinq dossiers, tous dérivés de la racine',
                icon: 'folder',
                accent: 'slate',
                tags: ['Constantes'],
                summary: 'assets_folder, animations_folder, maps_folder, inventory_folder et maps_folder_placeholder.',
                body: `<div class="table-wrap"><table>
<thead><tr><th>Constante</th><th>Valeur</th><th>Utilisée par</th></tr></thead>
<tbody>
<tr><td><code>assets_folder</code></td><td><code>LUMEN/assets</code></td><td>Base des autres chemins.</td></tr>
<tr><td><code>animations_folder</code></td><td><code>assets/animations</code></td><td><code>player.py</code> → <code>Animation</code>.</td></tr>
<tr><td><code>maps_folder</code></td><td><code>assets/maps</code></td><td><code>main.py</code> (importé mais inutilisé).</td></tr>
<tr><td><code>inventory_folder</code></td><td><code>assets/inventory</code></td><td><code>inventory.py</code>.</td></tr>
<tr><td><code>maps_folder_placeholder</code></td><td><code>assets/maps/placeholder_test_zone</code></td><td><code>main.py</code> pour la carte actuelle.</td></tr>
</tbody></table></div>
<p>Le nom <code>placeholder_test_zone</code> indique que ce dossier est une zone de test temporaire. La carte <code>forest_path_map.tmx</code> qu’il contient est pourtant devenue la carte principale du prototype.</p>`,
                code: [{
                  title: 'Utiliser les chemins dans un module',
                  lang: 'python',
                  source: 'from settings import animations_folder\n\nfor dossier in sorted(animations_folder.iterdir()):\n    print(dossier.name)'
                }],
                links: ['assets-paths', 'org-folders']
              },
              {
                id: 'settings-clock',
                title: 'Horloge & delta time',
                subtitle: 'clock.tick(60) limite la boucle et fournit dt',
                icon: 'clock',
                accent: 'sky',
                tags: ['Temps', 'Boucle'],
                summary: 'L’horloge globale est utilisée une seule fois par frame : dt = clock.tick(60) / 1000.',
                body: `<p><code>pygame.time.Clock.tick(60)</code> attend le temps nécessaire pour ne pas dépasser 60 images par seconde, puis renvoie le nombre de millisecondes écoulées depuis l’appel précédent. En divisant par 1000, on obtient un <strong>delta time en secondes</strong>.</p>
<p>Ce <code>dt</code> est utilisé à deux endroits :</p>
<ul>
  <li><code>self.dx * self.speed * dt</code> et <code>self.dy * self.speed * dt</code> pour un déplacement indépendant du framerate.</li>
  <li><code>self.animationCount += 10 * dt</code> pour une animation à 10 images par seconde.</li>
</ul>
<p>La caméra, elle, n’utilise pas <code>dt</code> : son lissage <code>0.10</code> s’applique par frame. Si le jeu tourne à 30 FPS, la caméra sera deux fois plus lente à rattraper sa cible.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour un lissage indépendant du framerate : <code>facteur = 1 - math.exp(-10 * dt)</code>, puis <code>offset += (target - offset) * facteur</code>.</div></div>`,
                code: [{
                  title: 'Boucle avec delta time',
                  lang: 'python',
                  source: 'dt = clock.tick(60) / 1000\n\nhero.UpdatePlayer(dt, map.tmxData, map.collisions)\n\n# dt vaut environ 0.0167 s à 60 FPS.'
                }],
                links: ['mechanics-frame-timing', 'modules-main']
              }
            ]
          },
          {
            id: 'modules-main',
            title: 'main.py',
            subtitle: 'Point d’entrée, événements et boucle de jeu',
            icon: 'play',
            accent: 'gold',
            tags: ['Module', 'Boucle'],
            summary: 'Le script crée la fenêtre, la caméra, le joueur, l’inventaire et la carte, puis boucle à 60 FPS jusqu’à QUIT.',
            body: `<p><code>main.py</code> est le seul fichier exécutable. Il n’a pas de fonction <code>main()</code> ni de garde <code>if __name__ == "__main__"</code> : tout s’exécute à l’import. C’est acceptable pour un prototype, mais cela rend le module difficile à tester ou à réutiliser.</p>
<p>L’initialisation suit un ordre précis : <code>pygame.init()</code> → <code>set_mode</code> → caméra → joueur → inventaire → carte. Le joueur doit être créé après <code>set_mode</code>, car le chargement des sprites appelle <code>convert_alpha()</code>.</p>
<div class="table-wrap"><table>
<thead><tr><th>Étape</th><th>Code</th><th>Effet</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>pygame.init()</code></td><td>Initialise les sous-systèmes pygame.</td></tr>
<tr><td>2</td><td><code>set_mode((800, 600))</code></td><td>Crée la fenêtre et le mode vidéo.</td></tr>
<tr><td>3</td><td><code>Camera(800, 600)</code></td><td>Zoom 1,4, lissage 0,10.</td></tr>
<tr><td>4</td><td><code>Player(84, 84)</code></td><td>Charge 24 feuilles de sprites.</td></tr>
<tr><td>5</td><td><code>Inventory(150, 220, 125.5, 125.5)</code></td><td>Charge et met à l’échelle le panneau.</td></tr>
<tr><td>6</td><td><code>Map(forest_path_map.tmx)</code></td><td>Charge pytmx, pré-rend la carte.</td></tr>
</tbody></table></div>`,
            code: [{
              title: 'main.py — initialisation (l. 1-22)',
              lang: 'python',
              source: 'import pygame\nfrom animation import Animation\nfrom settings import clock, maps_folder, maps_folder_placeholder\nfrom player import Player\nfrom map import Map\nfrom camera import Camera\nfrom inventory import Inventory\npygame.init()\n\nscreen = pygame.display.set_mode((800,600))\n\ncamera = Camera(800, 600)\nhero = Player(84, 84)\ninventory = Inventory(150, 220, 125.5, 125.5)\nmap = Map(maps_folder_placeholder / "forest_path_map.tmx")'
            }],
            children: [
              {
                id: 'main-init',
                title: 'Initialisation & imports',
                subtitle: 'PyGame, fenêtre, objets, ordre de création',
                icon: 'settings',
                accent: 'gold',
                tags: ['Initialisation'],
                summary: 'Les imports sont plats, l’écran est créé avant le joueur et la carte est chargée en dernier.',
                body: `<p>Les imports sont <strong>plats</strong> (<code>from player import Player</code>) et non relatifs. Ils fonctionnent parce que le script est lancé depuis <code>modules/</code> ou que Python ajoute le dossier du script à <code>sys.path</code>.</p>
<p>Deux imports sont inutilisés : <code>Animation</code> et <code>maps_folder</code>. Le premier est importé directement alors que <code>Player</code> s’en charge déjà ; le second est remplacé par <code>maps_folder_placeholder</code>.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div>La fenêtre n’a pas de <strong>titre</strong> ni d’<strong>icône</strong> : <code>pygame.display.set_caption</code> et <code>set_icon</code> ne sont jamais appelés. La barre de titre affiche donc « pygame window ».</div></div>`,
                code: [{
                  title: 'Ordre recommandé',
                  lang: 'python',
                  source: 'pygame.init()\nscreen = pygame.display.set_mode((800, 600))\npygame.display.set_caption("LUMEN")\n\ncamera = Camera(800, 600)\nhero = Player(84, 84)\ninventory = Inventory(150, 220, 125.5, 125.5)\nmap = Map(maps_folder_placeholder / "forest_path_map.tmx")'
                }],
                links: ['org-flow', 'modules-player']
              },
              {
                id: 'main-events',
                title: 'Gestion des événements',
                subtitle: 'QUIT, E pour l’inventaire, F pour la lanterne',
                icon: 'gamepad',
                accent: 'teal',
                tags: ['Événements', 'Entrées'],
                summary: 'La boucle consomme pygame.event.get() et traite trois choses : fermer, basculer l’inventaire, prendre la lanterne.',
                body: `<p>Les événements sont lus une fois par frame avec <code>pygame.event.get()</code>. Le code traite <code>QUIT</code> et les <code>KEYDOWN</code> ; il ignore les <code>KEYUP</code>, la souris, la molette et le focus.</p>
<div class="table-wrap"><table>
<thead><tr><th>Événement</th><th>Condition</th><th>Action</th></tr></thead>
<tbody>
<tr><td><code>QUIT</code></td><td>Fermeture de la fenêtre</td><td><code>gameRunning = False</code></td></tr>
<tr><td><code>K_e</code></td><td>Toujours</td><td>Bascule <code>inventory.isOpenned</code> (ouverture ou fermeture).</td></tr>
<tr><td><code>K_f</code></td><td>Inventaire fermé</td><td><code>hero.isHoldingLantern = True</code>.</td></tr>
</tbody></table></div>
<p>Il n’y a <strong>aucune gestion de <kbd>Échap</kbd></strong> : pour fermer l’inventaire, il faut rappuyer sur <kbd>E</kbd>. Il n’y a pas non plus de pause : le joueur peut continuer à se déplacer pendant que l’inventaire est ouvert, car <code>UpdatePlayer</code> est appelé inconditionnellement.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Incohérence :</strong> <kbd>F</kbd> est bloqué quand l’inventaire est ouvert, mais <kbd>ZQSD</kbd> ne l’est pas. Le joueur peut donc marcher « à l’aveugle » derrière le panneau.</div></div>`,
                code: [{
                  title: 'main.py — événements (l. 29-42)',
                  lang: 'python',
                  source: 'for event in pygame.event.get():\n    if event.type == pygame.QUIT:\n        gameRunning = False\n\n    if event.type == pygame.KEYDOWN:\n        if event.key == pygame.K_e:\n            if not inventory.isOpenned:\n                inventory.isOpenned = True\n            else:\n                inventory.isOpenned = False\n        if event.key == pygame.K_f:\n            if not inventory.isOpenned:\n                hero.isHoldingLantern = True'
                }],
                links: ['mechanics-input', 'mechanics-inventory', 'mechanics-lantern']
              },
              {
                id: 'main-render',
                title: 'Ordre de rendu',
                subtitle: 'Effacer, mettre à jour, dessiner la carte, le joueur, l’inventaire',
                icon: 'layers',
                accent: 'violet',
                tags: ['Rendu'],
                summary: 'L’ordre est : fill, UpdatePlayer, UpdateCamera, DrawMap, DrawPlayer, DrawInventory, flip.',
                body: `<p>L’ordre de rendu détermine ce qui recouvre quoi. La carte est dessinée en premier, puis le joueur par-dessus, puis l’inventaire par-dessus tout. Il n’y a <strong>pas de tri en profondeur</strong> entre le joueur et les objets de la carte : le joueur passe toujours devant les arbres, même lorsqu’il se trouve derrière.</p>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Appel</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>screen.fill((0,0,0))</code></td><td>Efface la frame précédente.</td></tr>
<tr><td>2</td><td><code>hero.UpdatePlayer(...)</code></td><td>Entrées, collisions, animation.</td></tr>
<tr><td>3</td><td><code>camera.UpdateCamera(hero)</code></td><td>Recalcule l’offset lissé.</td></tr>
<tr><td>4</td><td><code>map.DrawMap(screen, camera)</code></td><td>Blit la carte pré-rendue et mise à l’échelle.</td></tr>
<tr><td>5</td><td><code>hero.DrawPlayer(screen, camera)</code></td><td>Blit la frame courante du joueur.</td></tr>
<tr><td>6</td><td><code>inventory.DrawInventory(screen)</code></td><td>Blit le panneau si ouvert.</td></tr>
<tr><td>7</td><td><code>pygame.display.flip()</code></td><td>Affiche la frame.</td></tr>
</tbody></table></div>
<p>La caméra est mise à jour <strong>avant</strong> le rendu : la carte et le joueur utilisent donc le même offset pour la frame courante. Si l’on dessinait la carte avant <code>UpdateCamera</code>, la carte et le joueur seraient décalés d’une frame.</p>`,
                code: [{
                  title: 'main.py — rendu (l. 44-66)',
                  lang: 'python',
                  source: 'screen.fill((0, 0, 0))\n\nhero.UpdatePlayer(dt, map.tmxData, map.collisions)\ncamera.UpdateCamera(hero)\nmap.DrawMap(screen, camera)\n# map.DrawCollisions(screen, camera)\nhero.DrawPlayer(screen, camera)\n\nif inventory.isOpenned == True:\n    inventory.DrawInventory(screen)\n\npygame.display.flip()'
                }],
                links: ['mechanics-render-order', 'mechanics-depth-sorting']
              },
              {
                id: 'main-exit',
                title: 'Sortie & nettoyage',
                subtitle: 'QUIT, pygame.quit(), pas de sauvegarde',
                icon: 'close',
                accent: 'rose',
                tags: ['Sortie'],
                summary: 'La boucle se termine sur QUIT, puis pygame.quit() est appelé. Aucune sauvegarde ni libération explicite.',
                body: `<p>La sortie est minimale : <code>gameRunning = False</code> interrompt la boucle, puis <code>pygame.quit()</code> libère les sous-systèmes. Les surfaces, polices et images sont libérées par le ramasse-miettes à la fin du processus.</p>
<p>Il n’y a <strong>pas de sauvegarde</strong> de la position, de l’inventaire ou de l’état de la lanterne. Fermer le jeu réinitialise tout. Il n’y a pas non plus de gestion des exceptions : une erreur dans la boucle termine le script avec une traceback.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour un prototype, ajouter un <code>try/finally</code> autour de la boucle garantit que <code>pygame.quit()</code> est appelé même en cas d’erreur.</div></div>`,
                code: [{
                  title: 'Sortie robuste',
                  lang: 'python',
                  source: 'gameRunning = True\ntry:\n    while gameRunning:\n        ...\nfinally:\n    pygame.quit()'
                }],
                links: ['quality-errors', 'roadmap-medium']
              }
            ]
          },
          {
            id: 'modules-player',
            title: 'player.py',
            subtitle: 'Le contrôleur du joueur : entrées, collisions, animation',
            icon: 'user',
            accent: 'orange',
            tags: ['Module', 'Joueur'],
            summary: 'La classe Player gère la position, la hitbox, les huit directions, la vitesse, les collisions par axe et la frame à afficher.',
            body: `<p><code>Player</code> est la classe la plus riche du projet. Elle combine quatre responsabilités : <strong>lire les entrées</strong>, <strong>déplacer</strong> le personnage, <strong>résoudre les collisions</strong> et <strong>choisir l’animation</strong>. Dans une architecture plus mûre, ces responsabilités seraient séparées, mais leur regroupement rend le prototype facile à suivre.</p>
<div class="table-wrap"><table>
<thead><tr><th>Attribut</th><th>Valeur initiale</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>x</code>, <code>y</code></td><td>100, 200</td><td>Position du coin supérieur gauche du sprite dans l’espace monde.</td></tr>
<tr><td><code>speed</code></td><td>350</td><td>Vitesse en pixels par seconde.</td></tr>
<tr><td><code>spriteWidth</code>, <code>spriteHeight</code></td><td>84, 84</td><td>Taille d’une frame.</td></tr>
<tr><td><code>spriteWidthAdjusted</code>, <code>spriteHeightAdjusted</code></td><td>32, 18</td><td>Taille de la hitbox des pieds.</td></tr>
<tr><td><code>rect</code></td><td>(126, 256, 32, 18)</td><td>Hitbox monde, décalée de (26, 56).</td></tr>
<tr><td><code>direction</code></td><td>4</td><td>Index de direction (4 = sud).</td></tr>
<tr><td><code>isHoldingLantern</code></td><td><code>False</code></td><td>État de la lanterne.</td></tr>
<tr><td><code>animationCount</code></td><td>0</td><td>Compteur de frame, avance de 10 par seconde.</td></tr>
</tbody></table></div>
<p>La hitbox n’est pas centrée : elle est décalée de <strong>(26, 56)</strong> pour couvrir les pieds, tandis que le sprite de 84 × 84 représente le corps entier. C’est un choix classique pour les jeux top-down : les collisions se font au sol, pas sur la tête.</p>`,
            code: [{
              title: 'player.py — attributs (l. 6-28)',
              lang: 'python',
              source: 'class Player():\n    def __init__(self, spriteWidth, spriteHeight):\n        self.playerAnimations = Animation(animations_folder, spriteWidth, spriteHeight)\n        self.x = 100\n        self.y = 200\n        self.speed = 350\n        self.spriteWidth, self.spriteHeight = spriteWidth, spriteHeight\n        self.spriteWidthAdjusted, self.spriteHeightAdjusted = 32, 18\n        self.rect = pygame.Rect(self.x + 26, self.y + 56, 32, 18)\n        self.currentAnimation = "IDLE"\n        self.animationCount = 0\n        self.direction = 4\n        self.isHoldingLantern = False'
            }],
            children: [
              {
                id: 'player-init',
                title: 'Player.__init__',
                subtitle: 'Charger les animations et poser la hitbox',
                icon: 'wrench',
                accent: 'orange',
                tags: ['Méthode', 'Constructeur'],
                summary: 'Construit Animation, initialise la position, la vitesse, la hitbox, la direction et l’état de lanterne.',
                body: `<p>Le constructeur reçoit la taille d’une frame (84 × 84) et la transmet à <code>Animation</code>. Il initialise ensuite la position, la vitesse et la hitbox. La ligne <code>self.spriteWidth, self.spriteHeight = spriteWidth, spriteHeight</code> est écrite <strong>deux fois</strong> (lignes 15 et 16) : redondance sans effet.</p>
<p><code>self.currentAnimation = 'IDLE'</code> utilise des majuscules, alors que les clés réelles sont <code>idle</code>, <code>run</code> et <code>lantern_taking</code>. Cette valeur initiale n’est jamais utilisée pour indexer <code>animationList</code> : <code>UpdatePlayer</code> la remplace avant le premier dessin. C’est donc inoffensif, mais trompeur.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Direction initiale :</strong> <code>4</code> correspond à <em>sud</em> si les dossiers sont dans l’ordre alphabétique. Le personnage regarde donc vers le bas au lancement.</div></div>`,
                method: {
                  sig: 'Player.__init__(self, spriteWidth, spriteHeight)',
                  params: [
                    ['spriteWidth', 'int', 'Largeur d’une frame en pixels (84 dans main.py).'],
                    ['spriteHeight', 'int', 'Hauteur d’une frame en pixels (84 dans main.py).']
                  ],
                  returns: 'None (constructeur)'
                },
                code: [{
                  title: 'player.py — constructeur (l. 7-28)',
                  lang: 'python',
                  source: 'def __init__(self, spriteWidth, spriteHeight):\n    self.playerAnimations = Animation(animations_folder, spriteWidth, spriteHeight)\n    self.x = 100\n    self.y = 200\n    self.speed = 350\n    self.spriteWidth, self.spriteHeight = spriteWidth, spriteHeight\n    self.spriteWidthAdjusted, self.spriteHeightAdjusted = 32, 18\n    self.rect = pygame.Rect(\n        self.x + 26,\n        self.y + 56,\n        self.spriteWidthAdjusted,\n        self.spriteHeightAdjusted\n    )\n    self.currentAnimation = "IDLE"\n    self.animationCount = 0\n    self.direction = 4\n    self.isHoldingLantern = False'
                }],
                links: ['player-hitbox', 'modules-animation']
              },
              {
                id: 'player-update',
                title: 'Player.UpdatePlayer',
                subtitle: 'Entrées, normalisation, collisions par axe, animation',
                icon: 'refresh',
                accent: 'amber',
                tags: ['Méthode', 'Update'],
                summary: 'Lit ZQSD, choisit la direction, normalise la diagonale, déplace par axe avec collisions, met à jour la hitbox et la frame.',
                body: `<p><code>UpdatePlayer</code> est appelée à chaque frame avec <code>dt</code>, les données TMX et la liste des collisions. Elle suit six étapes :</p>
<ol>
  <li><strong>Calcul des dimensions de la carte</strong> : <code>mapWidth</code> et <code>mapHeight</code> sont calculés… puis jamais utilisés. Ils devaient servir à borner le joueur.</li>
  <li><strong>Lecture des touches</strong> : <code>dy = K_s - K_z</code>, <code>dx = K_d - K_q</code>. Les valeurs sont donc dans <code>{-1, 0, 1}</code>.</li>
  <li><strong>Choix de la direction</strong> : le dictionnaire <code>directions</code> associe chaque couple <code>(dx, dy)</code> à un index de 0 à 7. Le couple <code>(0, 0)</code> n’est pas dans le dictionnaire, mais il n’est jamais indexé grâce au <code>if</code>.</li>
  <li><strong>Normalisation</strong> : en diagonale, <code>dx</code> et <code>dy</code> sont divisés par <code>sqrt(2)</code> pour éviter d’aller 41 % plus vite.</li>
  <li><strong>Collisions</strong> : la position X est testée séparément de la position Y, ce qui permet de glisser le long des murs.</li>
  <li><strong>Animation</strong> : <code>animationCount += 10 * dt</code>, puis sélection de la liste de frames de la direction courante.</li>
</ol>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Pas de clamp aux bords :</strong> <code>mapWidth</code> et <code>mapHeight</code> sont calculés mais jamais comparés à <code>self.x</code> / <code>self.y</code>. Le joueur peut sortir de la carte et marcher dans le vide noir.</div></div>`,
                method: {
                  sig: 'Player.UpdatePlayer(self, dt, tmxData, collisions)',
                  params: [
                    ['dt', 'float', 'Temps écoulé en secondes (clock.tick(60) / 1000).'],
                    ['tmxData', 'pytmx.TiledMap', 'Carte chargée, utilisée pour width, height, tilewidth et tileheight.'],
                    ['collisions', 'list[pygame.Rect]', 'Rectangles de collision en coordonnées monde.']
                  ],
                  returns: 'None — met à jour x, y, rect, direction, currentAnimation, animationCount et sprite.'
                },
                code: [{
                  title: 'player.py — UpdatePlayer (l. 30-92)',
                  lang: 'python',
                  source: 'def UpdatePlayer(self, dt, tmxData, collisions):\n    self.mapTmx = tmxData\n    self.mapWidth = self.mapTmx.width * self.mapTmx.tilewidth\n    self.mapHeight = self.mapTmx.height * self.mapTmx.tileheight\n\n    keyboardKeys = pygame.key.get_pressed()\n    self.dy = keyboardKeys[pygame.K_s] - keyboardKeys[pygame.K_z]\n    self.dx = keyboardKeys[pygame.K_d] - keyboardKeys[pygame.K_q]\n\n    self.directions = {\n        (1, 0): 0, (1, -1): 2, (0, -1): 1, (-1, -1): 3,\n        (-1, 0): 7, (-1, 1): 6, (0, 1): 4, (1, 1): 5\n    }\n\n    if self.dx != 0 or self.dy != 0:\n        self.direction = self.directions[(self.dx, self.dy)]\n        self.currentAnimation = \'run\'\n        lenght = math.sqrt(self.dx**2 + self.dy**2)\n        self.dx /= lenght\n        self.dy /= lenght\n    elif self.isHoldingLantern:\n        self.currentAnimation = \'lantern_taking\'\n    else:\n        self.currentAnimation = \'idle\'\n\n    self.moveX = self.dx * self.speed * dt\n    self.moveY = self.dy * self.speed * dt\n    predictedRect = self.rect.copy()\n    predictedRect.x += round(self.moveX)\n    for rect in collisions:\n        if predictedRect.colliderect(rect):\n            self.moveX = 0\n            break\n\n    predictedRect = self.rect.copy()\n    predictedRect.y += round(self.moveY)\n    for rect in collisions:\n        if predictedRect.colliderect(rect):\n            self.moveY = 0\n            break\n\n    self.x += self.moveX\n    self.y += self.moveY\n    self.rect.x = round(self.x + 26)\n    self.rect.y = round(self.y + 56)\n\n    self.animationCount += 10*dt\n    self.sprite = self.playerAnimations.animationList[self.currentAnimation][\'Animations\'][self.direction][\'AnimationFrames\']\n    if self.animationCount >= len(self.sprite):\n        self.animationCount = 0'
                }],
                links: ['mechanics-movement', 'mechanics-collisions', 'mechanics-animation', 'player-directions']
              },
              {
                id: 'player-draw',
                title: 'Player.DrawPlayer',
                subtitle: 'Choisir la frame, appliquer la caméra, blitter',
                icon: 'image',
                accent: 'rose',
                tags: ['Méthode', 'Rendu'],
                summary: 'Sélectionne la frame avec floor(animationCount), la met à l’échelle via la caméra et la blitte à l’écran.',
                body: `<p><code>DrawPlayer</code> est courte mais fait trois choses : elle choisit la frame avec <code>math.floor(self.animationCount)</code>, demande à la caméra de transformer la position et l’image, puis blitte le résultat.</p>
<p>La caméra <strong>redimensionne l’image à chaque frame</strong> avec <code>pygame.transform.scale</code>. C’est simple, mais coûteux : pour un sprite de 84 × 84 à zoom 1,4, cela crée une nouvelle surface de 117 × 117 à chaque frame, soit 60 surfaces par seconde. Un cache par zoom et par frame serait plus efficace.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Position :</strong> <code>self.x</code> et <code>self.y</code> désignent le coin supérieur gauche du sprite, pas son centre. La caméra utilise ces coordonnées telles quelles.</div></div>`,
                method: {
                  sig: 'Player.DrawPlayer(self, screen, camera)',
                  params: [
                    ['screen', 'pygame.Surface', 'Surface de la fenêtre (800 × 600).'],
                    ['camera', 'Camera', 'Caméra utilisée pour l’offset et le zoom.']
                  ],
                  returns: 'None — blitte l’image du joueur sur screen.'
                },
                code: [{
                  title: 'player.py — DrawPlayer (l. 95-98)',
                  lang: 'python',
                  source: 'def DrawPlayer(self, screen, camera):\n    self.image = self.sprite[math.floor(self.animationCount)]\n    self.image, self.position = camera.Apply((self.x,self.y), self.image)\n    screen.blit(self.image, self.position)'
                }],
                links: ['modules-camera', 'mechanics-performance']
              },
              {
                id: 'player-hitbox',
                title: 'Hitbox & offset',
                subtitle: '32 × 18 px, décalée de (26, 56)',
                icon: 'box',
                accent: 'red',
                tags: ['Hitbox', 'Collisions'],
                summary: 'La hitbox couvre les pieds : 32 px de large, 18 px de haut, à 26 px du bord gauche et 56 px du haut du sprite.',
                body: `<p>Le sprite fait 84 × 84, mais la hitbox ne fait que <strong>32 × 18</strong>. Elle est positionnée à <code>(x + 26, y + 56)</code>. Cela signifie que :</p>
<ul>
  <li>la hitbox est horizontalement centrée : <code>26 + 32 + 26 = 84</code> ;</li>
  <li>elle est verticalement basse : 56 px du haut, 18 px de haut, 10 px du bas ;</li>
  <li>les collisions se font avec les pieds, pas avec la tête ni les épaules.</li>
</ul>
<p>Cette approche est adaptée à une vue top-down : le personnage peut passer derrière un arbre dont le feuillage recouvre sa tête, tant que ses pieds ne touchent pas le tronc.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Avec <code>mapScaling = 3</code>,</strong> la hitbox n’est pas mise à l’échelle. Les rectangles de collision sont multipliés par 3, mais la hitbox reste 32 × 18 : les obstacles paraissent donc trois fois plus larges que les pieds du personnage.</div></div>`,
                code: [{
                  title: 'Hitbox — calcul et mise à jour',
                  lang: 'python',
                  source: 'self.spriteWidthAdjusted, self.spriteHeightAdjusted = 32, 18\n\nself.rect = pygame.Rect(\n    self.x + 26,\n    self.y + 56,\n    self.spriteWidthAdjusted,\n    self.spriteHeightAdjusted\n)\n\n# après le déplacement\nself.rect.x = round(self.x + 26)\nself.rect.y = round(self.y + 56)'
                }],
                links: ['mechanics-collisions', 'mechanics-scaling']
              },
              {
                id: 'player-directions',
                title: 'Table des directions',
                subtitle: 'Huit couples (dx, dy) vers huit index',
                icon: 'compass',
                accent: 'indigo',
                tags: ['Directions', 'Animation'],
                summary: 'Le dictionnaire associe (1,0) à 0 (est), (0,-1) à 1 (nord), etc. L’index doit correspondre à l’ordre des dossiers.',
                body: `<div class="table-wrap"><table>
<thead><tr><th>(dx, dy)</th><th>Index</th><th>Direction</th><th>Dossier attendu</th></tr></thead>
<tbody>
<tr><td>(1, 0)</td><td>0</td><td>Est</td><td><code>east</code></td></tr>
<tr><td>(0, -1)</td><td>1</td><td>Nord</td><td><code>north</code></td></tr>
<tr><td>(1, -1)</td><td>2</td><td>Nord-est</td><td><code>north_east</code></td></tr>
<tr><td>(-1, -1)</td><td>3</td><td>Nord-ouest</td><td><code>north_west</code></td></tr>
<tr><td>(0, 1)</td><td>4</td><td>Sud</td><td><code>south</code></td></tr>
<tr><td>(1, 1)</td><td>5</td><td>Sud-est</td><td><code>south_east</code></td></tr>
<tr><td>(-1, 1)</td><td>6</td><td>Sud-ouest</td><td><code>south_west</code></td></tr>
<tr><td>(-1, 0)</td><td>7</td><td>Ouest</td><td><code>west</code></td></tr>
</tbody></table></div>
<p>L’index est utilisé directement dans <code>animationList[...]['Animations'][direction]</code>. Si l’ordre des dossiers change, les animations ne correspondent plus aux déplacements : le personnage peut regarder à gauche en marchant à droite.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Fragilité :</strong> <code>animation.py</code> scanne les directions avec <code>iterdir()</code>, sans tri. Sur NTFS, l’ordre alphabétique correspond par chance à la table ; sur un autre système de fichiers, ce n’est pas garanti. Il faut trier ou indexer par nom.</div></div>`,
                code: [{
                  title: 'Correspondance robuste par nom',
                  lang: 'python',
                  source: 'DIRECTION_NAMES = [\n    "east", "north", "north_east", "north_west",\n    "south", "south_east", "south_west", "west"\n]\n\n# Dans Animation.__init__\nfor directionName in DIRECTION_NAMES:\n    directionFolder = animationFolder / directionName\n    ...'
                }],
                links: ['mechanics-animation', 'animation-limits']
              }
            ]
          },
          {
            id: 'modules-animation',
            title: 'animation.py',
            subtitle: 'Scanner les dossiers et construire animationList',
            icon: 'film',
            accent: 'violet',
            tags: ['Module', 'Animation'],
            summary: 'Animation parcourt assets/animations, découpe chaque feuille en 8 frames et construit un dictionnaire par animation et par direction.',
            body: `<p><code>Animation</code> transforme une arborescence de dossiers en une structure Python exploitable par le joueur. La convention est : <code>assets/animations/&lt;animation&gt;/&lt;direction&gt;/*.png</code>. Chaque PNG est découpé par <code>SpriteSheetCutter</code> avec <code>frameNumber=8</code>.</p>
<p>Le résultat est <code>self.animationList</code>, un dictionnaire à trois niveaux :</p>
<pre class="tree">animationList
└─ "idle"
   ├─ Name: "idle"
   └─ Animations: [
        { Name: "east",  AnimationFrames: [Surface, ...] },
        { Name: "north", AnimationFrames: [Surface, ...] },
        ...
      ]</pre>
<p>Le joueur accède aux frames par <strong>index de liste</strong> pour la direction, et par <strong>clé</strong> pour l’animation. Cette asymétrie est la principale fragilité du module.</p>`,
            code: [{
              title: 'animation.py — fichier complet',
              lang: 'python',
              source: 'import pygame\nfrom spriteSheetCutter import SpriteSheetCutter\nfrom pathlib import Path\n\n\nclass Animation:\n    def __init__(self, folderPath, spriteWidth, spriteHeight):\n        self.animationList = {}\n\n        for animationFolder in sorted(folderPath.iterdir()):\n\n            if not animationFolder.is_dir():\n                continue\n\n            currentAnimation = {\n                "Name": animationFolder.name,\n                "Animations": []\n            }\n\n            for directionFolder in animationFolder.iterdir():\n\n                if not directionFolder.is_dir():\n                    continue\n\n                currentDirectionAnimation = {\n                    "Name": directionFolder.name,\n                    "AnimationFrames": []\n                }\n\n                for spriteSheet in directionFolder.glob("*.png"):\n\n                    frames = SpriteSheetCutter(\n                        spriteSheet,\n                        spriteWidth,\n                        spriteHeight,\n                        frameNumber=8\n                    )\n\n                    currentDirectionAnimation["AnimationFrames"].extend(frames)\n\n                currentAnimation["Animations"].append(\n                    currentDirectionAnimation\n                )\n\n            self.animationList[animationFolder.name] = currentAnimation'
            }],
            children: [
              {
                id: 'animation-init',
                title: 'Animation.__init__',
                subtitle: 'Parcourir, découper, étendre, indexer',
                icon: 'folder',
                accent: 'violet',
                tags: ['Méthode', 'Constructeur'],
                summary: 'Scanne les dossiers d’animations triés, puis les directions, puis les PNG, et assemble animationList.',
                body: `<p>Le constructeur reçoit <code>folderPath</code> (un <code>Path</code>), <code>spriteWidth</code> et <code>spriteHeight</code>. Il parcourt les sous-dossiers avec <code>sorted(folderPath.iterdir())</code> : les <strong>animations</strong> sont donc triées alphabétiquement (<code>idle</code>, <code>lantern_taking</code>, <code>run</code>).</p>
<p>En revanche, les <strong>directions</strong> sont parcourues avec <code>animationFolder.iterdir()</code>, sans <code>sorted</code>. Sur NTFS, l’ordre retourné est généralement alphabétique, ce qui donne <code>east</code>, <code>north</code>, <code>north_east</code>, <code>north_west</code>, <code>south</code>, <code>south_east</code>, <code>south_west</code>, <code>west</code> — exactement l’ordre attendu par la table du joueur. Mais rien dans le code ne le garantit.</p>
<p>Pour chaque PNG, <code>SpriteSheetCutter</code> renvoie une liste de surfaces, et <code>extend</code> ajoute ces frames à la direction courante. Si un dossier contient plusieurs PNG, leurs frames sont donc concaténées dans l’ordre de <code>glob</code>, qui n’est pas trié.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour rendre l’ordre déterministe : <code>sorted(animationFolder.iterdir())</code> et <code>sorted(directionFolder.glob("*.png"))</code>.</div></div>`,
                method: {
                  sig: 'Animation.__init__(self, folderPath, spriteWidth, spriteHeight)',
                  params: [
                    ['folderPath', 'pathlib.Path', 'Dossier racine des animations (assets/animations).'],
                    ['spriteWidth', 'int', 'Largeur d’une frame (84).'],
                    ['spriteHeight', 'int', 'Hauteur d’une frame (84).']
                  ],
                  returns: 'None — construit self.animationList.'
                },
                code: [{
                  title: 'Ordre déterministe',
                  lang: 'python',
                  source: 'for animationFolder in sorted(folderPath.iterdir()):\n    ...\n    for directionFolder in sorted(animationFolder.iterdir()):\n        ...\n        for spriteSheet in sorted(directionFolder.glob("*.png")):\n            ...'
                }],
                links: ['animation-structure', 'animation-limits']
              },
              {
                id: 'animation-structure',
                title: 'Structure animationList',
                subtitle: 'Un dictionnaire, deux listes, trois niveaux',
                icon: 'database',
                accent: 'indigo',
                tags: ['Structure', 'Données'],
                summary: 'animationList[animation]["Animations"][direction]["AnimationFrames"] est la liste des surfaces à jouer.',
                body: `<div class="table-wrap"><table>
<thead><tr><th>Niveau</th><th>Type</th><th>Clé / index</th><th>Exemple</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>dict</code></td><td>Nom de l’animation</td><td><code>animationList["run"]</code></td></tr>
<tr><td>2</td><td><code>dict</code></td><td><code>"Name"</code>, <code>"Animations"</code></td><td><code>animationList["run"]["Animations"]</code></td></tr>
<tr><td>3</td><td><code>list</code></td><td>Index de direction (0-7)</td><td><code>["Animations"][2]</code></td></tr>
<tr><td>4</td><td><code>dict</code></td><td><code>"Name"</code>, <code>"AnimationFrames"</code></td><td><code>["Animations"][2]["AnimationFrames"]</code></td></tr>
<tr><td>5</td><td><code>list[Surface]</code></td><td>Index de frame</td><td><code>[math.floor(animationCount)]</code></td></tr>
</tbody></table></div>
<p>Cette structure est lisible mais verbeuse. Un simple dictionnaire <code>animationList["run"]["north_east"]</code> serait plus direct et éviterait la dépendance à l’ordre des dossiers.</p>`,
                code: [{
                  title: 'Accéder à une frame',
                  lang: 'python',
                  source: 'frames = hero.playerAnimations.animationList["run"]["Animations"][5]["AnimationFrames"]\nframe = frames[math.floor(hero.animationCount)]\n\n# Version plus simple souhaitable :\n# frames = hero.playerAnimations.animationList["run"]["south_east"]'
                }],
                links: ['player-directions', 'animation-limits']
              },
              {
                id: 'animation-limits',
                title: 'Limites du chargeur',
                subtitle: '8 frames fixes, ordre non trié, lanterne incomplète',
                icon: 'warning',
                accent: 'red',
                tags: ['Limites', 'Bugs'],
                summary: 'Le chargeur tronque à 8 frames, ne trie pas les directions et charge huit fois la même image de lanterne.',
                body: `<div class="table-wrap"><table>
<thead><tr><th>Limite</th><th>Cause</th><th>Conséquence</th></tr></thead>
<tbody>
<tr><td>8 frames maximum</td><td><code>frameNumber=8</code> codé en dur</td><td>Idle/run : 8 frames utiles sur 10 (les 2 dernières sont vides). Lanterne : 8 frames sur 20, donc aucune frame avec lanterne.</td></tr>
<tr><td>Ordre des directions</td><td><code>iterdir()</code> non trié</td><td>L’index de direction peut ne pas correspondre au dossier.</td></tr>
<tr><td>Ordre des PNG</td><td><code>glob("*.png")</code> non trié</td><td>Les frames de plusieurs fichiers peuvent être mélangées.</td></tr>
<tr><td>Lanterne identique</td><td>Les 8 dossiers contiennent <code>north.png</code></td><td>Toutes les directions jouent l’animation orientée nord.</td></tr>
<tr><td>Pas de validation</td><td>Aucun contrôle de taille</td><td>Une feuille mal dimensionnée provoque une erreur de subsurface.</td></tr>
</tbody></table></div>
<p>La troncature à 8 est particulièrement visible sur <code>lantern_taking</code> : la feuille fait 420 × 336, soit 5 colonnes × 4 lignes = 20 frames. L’analyse image par image montre que :</p>
<ul>
  <li><strong>frames 00-08</strong> : personnage sans lanterne, mouvement d’approche ;</li>
  <li><strong>frame 09</strong> : la lanterne apparaît, encore petite ;</li>
  <li><strong>frames 10-16</strong> : lanterne tenue, avec un halo cyan ;</li>
  <li><strong>frames 17-19</strong> : vides (padding).</li>
</ul>
<p>Avec <code>frameNumber=8</code>, seules les frames 00-07 sont chargées : <strong>la lanterne n’apparaît jamais</strong>. Il faut charger au moins 17 frames, et idéalement jouer les frames 0-16 en one-shot avant de revenir à un idle avec lanterne.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Preuve visuelle :</strong> la planche <code>previews/lantern_frames.png</code> montre les 20 frames numérotées. On y voit la lanterne à partir de la frame 09 et les frames vides 17-19.</div></div>`,
                code: [{
                  title: 'Déduire le nombre de frames',
                  lang: 'python',
                  source: 'columns = sheet_width // sprite_width\nrows = sheet_height // sprite_height\ntotal = columns * rows\n\nframes = SpriteSheetCutter(spriteSheet, spriteWidth, spriteHeight, frameNumber=total)'
                }],
                links: ['assets-lantern', 'mechanics-animation', 'quality-bugs']
              }
            ]
          },
          {
            id: 'modules-spritesheet',
            title: 'spriteSheetCutter.py',
            subtitle: 'Découper une feuille en surfaces, ligne par ligne',
            icon: 'scissors',
            accent: 'lime',
            tags: ['Module', 'Sprites'],
            summary: 'Une fonction de 15 lignes qui découpe une image en grille row-major et tronque éventuellement la liste.',
            body: `<p><code>SpriteSheetCutter</code> est une <strong>fonction</strong>, pas une classe, malgré son nom en PascalCase. Elle charge une image, la découpe en cellules de <code>sprite_width × sprite_height</code>, puis renvoie une liste de surfaces.</p>
<p>Le découpage est <strong>row-major</strong> : de gauche à droite, puis de haut en bas. Pour une feuille de 5 colonnes et 2 lignes, l’ordre est : (0,0), (1,0), (2,0), (3,0), (4,0), (0,1), (1,1), (2,1), (3,1), (4,1).</p>`,
            code: [{
              title: 'spriteSheetCutter.py — fichier complet',
              lang: 'python',
              source: 'import pygame\n\ndef SpriteSheetCutter(image_path, sprite_width, sprite_height, frameNumber=None):\n    sprite_sheet = pygame.image.load(image_path).convert_alpha()\n    sheet_width, sheet_height = sprite_sheet.get_size()\n    sprites = [\n                sprite_sheet.subsurface(pygame.Rect(x, y, sprite_width, sprite_height))\n                for y in range(0, sheet_height, sprite_height)\n                for x in range(0, sheet_width, sprite_width)\n              ]\n\n    if not frameNumber == None:\n        sprites = sprites[:frameNumber]\n\n    return sprites'
            }],
            children: [
              {
                id: 'spritesheet-cutter',
                title: 'SpriteSheetCutter()',
                subtitle: 'Signature, paramètres et découpage row-major',
                icon: 'scissors',
                accent: 'lime',
                tags: ['Fonction'],
                summary: 'Charge un PNG, le découpe en grille, tronque à frameNumber et renvoie une liste de surfaces.',
                body: `<p>La fonction utilise une <strong>liste en compréhension</strong> à deux boucles. La boucle externe parcourt les lignes (<code>y</code>), la boucle interne parcourt les colonnes (<code>x</code>). <code>subsurface</code> crée une vue sur la surface parente, sans copier les pixels.</p>
<div class="table-wrap"><table>
<thead><tr><th>Paramètre</th><th>Type</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>image_path</code></td><td><code>str | Path</code></td><td>Chemin du PNG.</td></tr>
<tr><td><code>sprite_width</code></td><td><code>int</code></td><td>Largeur d’une cellule (84).</td></tr>
<tr><td><code>sprite_height</code></td><td><code>int</code></td><td>Hauteur d’une cellule (84).</td></tr>
<tr><td><code>frameNumber</code></td><td><code>int | None</code></td><td>Nombre maximal de frames à conserver.</td></tr>
</tbody></table></div>
<p>Le paramètre <code>frameNumber</code> est optionnel. Si <code>None</code>, toutes les cellules sont renvoyées. La condition <code>if not frameNumber == None</code> est équivalente à <code>if frameNumber is not None</code>, mais moins idiomatique.</p>`,
                method: {
                  sig: 'SpriteSheetCutter(image_path, sprite_width, sprite_height, frameNumber=None)',
                  params: [
                    ['image_path', 'str | Path', 'Chemin de la feuille de sprites.'],
                    ['sprite_width', 'int', 'Largeur d’une frame.'],
                    ['sprite_height', 'int', 'Hauteur d’une frame.'],
                    ['frameNumber', 'int | None', 'Nombre de frames à conserver (None = toutes).']
                  ],
                  returns: 'list[pygame.Surface] — les frames découpées.'
                },
                code: [{
                  title: 'Découper sans troncature',
                  lang: 'python',
                  source: 'frames = SpriteSheetCutter(\n    "assets/animations/idle/east/east.png",\n    84, 84\n)\nprint(len(frames))  # 10\nprint(frames[0].get_size())  # (84, 84)'
                }],
                links: ['spritesheet-geometry', 'spritesheet-limits']
              },
              {
                id: 'spritesheet-geometry',
                title: 'Géométrie des feuilles',
                subtitle: '5 colonnes, 2 ou 4 lignes, 84 px par frame',
                icon: 'layers',
                accent: 'teal',
                tags: ['Dimensions'],
                summary: 'Les feuilles idle/run font 420 × 168 (5 × 2 = 10 frames) ; la feuille lantern fait 420 × 336 (5 × 4 = 20 frames).',
                body: `<div class="table-wrap"><table>
<thead><tr><th>Feuille</th><th>Taille</th><th>Colonnes</th><th>Lignes</th><th>Frames</th><th>Chargées</th></tr></thead>
<tbody>
<tr><td><code>idle/*.png</code></td><td>420 × 168</td><td>5</td><td>2</td><td>10</td><td>8</td></tr>
<tr><td><code>run/*.png</code></td><td>420 × 168</td><td>5</td><td>2</td><td>10</td><td>8</td></tr>
<tr><td><code>lantern_taking/*.png</code></td><td>420 × 336</td><td>5</td><td>4</td><td>20</td><td>8</td></tr>
</tbody></table></div>
<p>Pour <code>idle</code> et <code>run</code>, les frames 8 et 9 sont <strong>vides</strong> : <code>frameNumber=8</code> charge donc exactement les 8 frames utiles. Pour <code>lantern_taking</code>, les frames 0-8 montrent le personnage sans lanterne, 9-16 la lanterne, 17-19 sont vides : charger 8 frames ne montre jamais la lanterne.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Calcul :</strong> <code>420 / 84 = 5</code> colonnes ; <code>168 / 84 = 2</code> lignes ; <code>336 / 84 = 4</code> lignes.</div></div>`,
                code: [{
                  title: 'Vérifier les dimensions',
                  lang: 'python',
                  source: 'from PIL import Image\n\nfor path in [\n    "assets/animations/idle/east/east.png",\n    "assets/animations/run/east/east.png",\n    "assets/animations/lantern_taking/north/north.png",\n]:\n    with Image.open(path) as img:\n        print(path, img.size)'
                }],
                links: ['assets-idle', 'assets-run', 'assets-lantern']
              },
              {
                id: 'spritesheet-limits',
                title: 'Contraintes & pièges',
                subtitle: 'Display, sous-surfaces, dimensions multiples',
                icon: 'warning',
                accent: 'amber',
                tags: ['Limites'],
                summary: 'convert_alpha exige un mode vidéo, subsurface exige des dimensions exactes, et frameNumber tronque sans avertir.',
                body: `<div class="table-wrap"><table>
<thead><tr><th>Piège</th><th>Explication</th><th>Solution</th></tr></thead>
<tbody>
<tr><td><code>convert_alpha()</code> avant <code>set_mode</code></td><td>Erreur <code>No video mode has been set</code>.</td><td>Créer la fenêtre avant de charger les sprites.</td></tr>
<tr><td>Dimensions non multiples</td><td><code>subsurface</code> peut lever <code>ValueError: Rect ... not within surface</code>.</td><td>Vérifier <code>sheet_width % sprite_width == 0</code>.</td></tr>
<tr><td>Troncature silencieuse</td><td><code>sprites[:8]</code> ne prévient pas.</td><td>Calculer le nombre de frames ou journaliser.</td></tr>
<tr><td>Sous-surfaces & mémoire</td><td>Les frames partagent la surface parente.</td><td>Garder la surface parente en vie ou copier avec <code>.copy()</code>.</td></tr>
<tr><td>Feuille vide</td><td>Liste vide, puis <code>animationCount >= 0</code> et index invalide.</td><td>Valider <code>len(frames) &gt; 0</code>.</td></tr>
</tbody></table></div>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour un jeu pixel art, <code>convert_alpha()</code> est utile mais peut adoucir les bords. Utilisez <code>convert_alpha()</code> pour la transparence et <code>pygame.transform.scale</code> (nearest) plutôt que <code>smoothscale</code>.</div></div>`,
                code: [{
                  title: 'Validation des dimensions',
                  lang: 'python',
                  source: 'sheet = pygame.image.load(path).convert_alpha()\nw, h = sheet.get_size()\n\nassert w % sprite_width == 0, "largeur non multiple"\nassert h % sprite_height == 0, "hauteur non multiple"\n\nframes = SpriteSheetCutter(path, sprite_width, sprite_height)'
                }],
                links: ['quality-errors', 'assets-animations']
              }
            ]
          },

          {
            id: 'modules-camera',
            title: 'camera.py',
            subtitle: 'Suivi lissé, zoom 1,4 et transformations monde → écran',
            icon: 'camera',
            accent: 'sky',
            tags: ['Module', 'Caméra'],
            summary: 'La caméra maintient un offset lissé, applique un zoom de 1,4 et transforme positions, rects et images vers l’écran.',
            body: `<p><code>Camera</code> est une classe de transformation. Elle ne dessine rien : elle calcule un <strong>offset</strong> qui représente le coin supérieur gauche de la vue dans l’espace monde, puis <code>Apply</code> convertit une position monde en position écran.</p>
<p>Le zoom vaut <strong>1,4</strong> et le lissage <strong>0,10</strong>. La caméra ne connaît ni la taille de la carte ni ses limites : elle suit le joueur partout, y compris dans le vide.</p>
<div class="table-wrap"><table>
<thead><tr><th>Attribut</th><th>Valeur</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>x</code>, <code>y</code></td><td>0, 0</td><td>Position initiale (non utilisée directement).</td></tr>
<tr><td><code>width</code>, <code>height</code></td><td>800, 600</td><td>Taille de la fenêtre.</td></tr>
<tr><td><code>offset</code></td><td><code>Vector2(0, 0)</code></td><td>Coin monde de la vue, mis à jour par lissage.</td></tr>
<tr><td><code>zoom</code></td><td>1.4</td><td>Facteur d’agrandissement.</td></tr>
<tr><td><code>center</code></td><td><code>Vector2(400, 300)</code></td><td>Calculé mais jamais utilisé.</td></tr>
<tr><td><code>smoothness</code></td><td>0.10</td><td>Fraction du chemin parcourue par frame.</td></tr>
</tbody></table></div>`,
            code: [{
              title: 'camera.py — fichier complet',
              lang: 'python',
              source: 'import pygame\npygame.init()\n\nclass Camera():\n    def __init__(self, width, height):\n        self.x = 0; self.y = 0\n        self.width, self.height = width, height\n        self.offset = pygame.Vector2(self.x, self.y)\n        self.zoom = 1.4\n        self.center = pygame.Vector2(self.width/2, self.height/2)\n        self.smoothness = 0.10\n\n    def UpdateCamera(self, target):\n        self.targetX = target.x - self.width / (2.2*self.zoom)\n        self.targetY = target.y - self.height / (2.2*self.zoom)\n        self.offset.x = self.offset.x + (self.targetX - self.offset.x) * self.smoothness\n        self.offset.y = self.offset.y + (self.targetY - self.offset.y) * self.smoothness\n\n    def Apply(self, position, image=None):\n        if isinstance(position, pygame.Rect):\n            relativePosition = pygame.Vector2(position.topleft) - self.offset\n            screenPosition = relativePosition * self.zoom\n            return pygame.Rect(\n                int(screenPosition.x), int(screenPosition.y),\n                int(position.width * self.zoom), int(position.height * self.zoom)\n            )\n        relativePosition = pygame.Vector2(position) - self.offset\n        screenPosition = relativePosition * self.zoom\n        if image != None:\n            newSize = (int(image.get_width() * self.zoom), int(image.get_height() * self.zoom))\n            image = pygame.transform.scale(image, newSize)\n            return image, screenPosition\n        return screenPosition'
            }],
            children: [
              {
                id: 'camera-init',
                title: 'Camera.__init__',
                subtitle: 'Offset, zoom, centre et lissage',
                icon: 'settings',
                accent: 'sky',
                tags: ['Méthode', 'Constructeur'],
                summary: 'Initialise l’offset à (0,0), le zoom à 1,4, le centre à (400,300) et le lissage à 0,10.',
                body: `<p>Le constructeur ne reçoit que la taille de la fenêtre. Il en déduit le centre, mais cet attribut n’est jamais lu ailleurs. Le zoom et le lissage sont codés en dur : il n’y a pas de paramètre pour les ajuster.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Effet du zoom :</strong> à 1,4, le sprite de 84 px occupe 117,6 px à l’écran. Côté carte, <code>mapScaling = 3</code> s’ajoute au zoom : une tile de 32 px occupe 32 × 1,4 × 3 = 134,4 px, et la carte native de 768 × 512 devient 3225 × 2150 px.</div></div>`,
                method: {
                  sig: 'Camera.__init__(self, width, height)',
                  params: [
                    ['width', 'int', 'Largeur de la fenêtre (800).'],
                    ['height', 'int', 'Hauteur de la fenêtre (600).']
                  ],
                  returns: 'None (constructeur)'
                },
                links: ['mechanics-camera', 'camera-limits']
              },
              {
                id: 'camera-update',
                title: 'Camera.UpdateCamera',
                subtitle: 'Cible décalée et interpolation linéaire',
                icon: 'refresh',
                accent: 'teal',
                tags: ['Méthode', 'Update'],
                summary: 'Calcule une cible à partir de la position du joueur, puis rapproche l’offset de 10 % par frame.',
                body: `<p>La cible est calculée avec <code>width / (2.2 * zoom)</code> et <code>height / (2.2 * zoom)</code>, et non <code>width / (2 * zoom)</code>. Le facteur 2,2 place le joueur légèrement à droite et en bas du centre de l’écran :</p>
<ul>
  <li>à 800 px de large et zoom 1,4 : <code>800 / 3,08 = 259,7</code> ; le coin haut-gauche du joueur apparaît à 259,7 px du bord gauche, soit un centre de sprite autour de 318 px au lieu de 400 ;</li>
  <li>à 600 px de haut : <code>600 / 3,08 = 194,8</code> ; le sprite s’étend de 195 à 312 px, soit un centre autour de 253 px au lieu de 300.</li>
</ul>
<p>Le joueur est donc dans le <strong>tiers supérieur gauche</strong> de l’écran. Ce n’est probablement pas un choix esthétique documenté : c’est une conséquence du facteur 2,2 et du fait que <code>target.x</code> est le coin du sprite, pas son centre.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Lissage dépendant du FPS :</strong> <code>offset += (target - offset) * 0.10</code> à chaque frame. À 30 FPS, la caméra se rapproche deux fois moins vite qu’à 60 FPS.</div></div>`,
                method: {
                  sig: 'Camera.UpdateCamera(self, target)',
                  params: [
                    ['target', 'Player', 'Objet possédant au moins <code>x</code> et <code>y</code>.']
                  ],
                  returns: 'None — met à jour offset.x et offset.y.'
                },
                code: [{
                  title: 'Lissage indépendant du framerate',
                  lang: 'python',
                  source: 'import math\n\nfactor = 1 - math.exp(-6 * dt)\nself.offset.x += (self.targetX - self.offset.x) * factor\nself.offset.y += (self.targetY - self.offset.y) * factor'
                }],
                links: ['mechanics-camera', 'camera-limits']
              },
              {
                id: 'camera-apply',
                title: 'Camera.Apply',
                subtitle: 'Trois types de retour selon l’argument',
                icon: 'wrench',
                accent: 'indigo',
                tags: ['Méthode', 'Transformation'],
                summary: 'Apply accepte un Rect, une position ou une position + image, et renvoie un Rect, un Vector2 ou un couple (image, position).',
                body: `<p><code>Apply</code> est une méthode polymorphe : son type de retour dépend des arguments. C’est pratique, mais cela complique la lecture et la vérification de types.</p>
<div class="table-wrap"><table>
<thead><tr><th>Entrée</th><th>Calcul</th><th>Sortie</th></tr></thead>
<tbody>
<tr><td><code>pygame.Rect</code></td><td><code>(topleft - offset) * zoom</code>, taille × zoom</td><td><code>pygame.Rect</code> entier</td></tr>
<tr><td><code>tuple</code> / <code>Vector2</code></td><td><code>(position - offset) * zoom</code></td><td><code>Vector2</code> écran</td></tr>
<tr><td><code>tuple</code> + <code>image</code></td><td>Idem + <code>pygame.transform.scale(image, size × zoom)</code></td><td><code>(Surface, Vector2)</code></td></tr>
</tbody></table></div>
<p>La branche <code>Rect</code> est utilisée par <code>Map.DrawCollisions</code>. La branche image est utilisée par <code>Player.DrawPlayer</code>. La branche position seule est utilisée par <code>Map.DrawMap</code> pour le blit de la carte.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Allocation :</strong> chaque appel crée un <code>Vector2</code>, et chaque appel avec image crée une nouvelle surface. Pour 60 FPS, cela représente beaucoup d’allocations évitables.</div></div>`,
                method: {
                  sig: 'Camera.Apply(self, position, image=None)',
                  params: [
                    ['position', 'Rect | tuple | Vector2', 'Position monde à transformer.'],
                    ['image', 'pygame.Surface | None', 'Image à redimensionner avec le zoom.']
                  ],
                  returns: 'Rect, Vector2, ou (Surface, Vector2) selon les arguments.'
                },
                code: [{
                  title: 'Utilisations concrètes',
                  lang: 'python',
                  source: '# Position seule (carte)\nscreen.blit(self.scaledMap, camera.Apply((0, 0)))\n\n# Image (joueur)\nimage, position = camera.Apply((self.x, self.y), self.image)\nscreen.blit(image, position)\n\n# Rect (debug collisions)\npygame.draw.rect(screen, (0, 0, 255), camera.Apply(rect), 2)'
                }],
                links: ['mechanics-coordinate-spaces', 'camera-limits']
              },
              {
                id: 'camera-limits',
                title: 'Limites de la caméra',
                subtitle: 'Pas de bornes, pas de dt, centre inutilisé',
                icon: 'warning',
                accent: 'red',
                tags: ['Limites'],
                summary: 'La caméra peut sortir de la carte, son lissage dépend du framerate et son attribut center n’est jamais utilisé.',
                body: `<div class="table-wrap"><table>
<thead><tr><th>Limite</th><th>Conséquence</th><th>Correctif</th></tr></thead>
<tbody>
<tr><td>Pas de clamp</td><td>On voit le noir autour de la carte aux bords.</td><td>Borner l’offset entre 0 et <code>mapWidth - screenWidth/zoom</code>.</td></tr>
<tr><td>Lissage par frame</td><td>Comportement différent à 30 / 60 / 144 FPS.</td><td>Utiliser <code>1 - exp(-k * dt)</code>.</td></tr>
<tr><td>Facteur 2,2</td><td>Le joueur n’est pas centré.</td><td>Utiliser <code>2</code> et corriger l’offset du sprite (centre - moitié de sprite).</td></tr>
<tr><td><code>center</code> inutilisé</td><td>Code mort.</td><td>Supprimer ou utiliser pour le calcul de cible.</td></tr>
<tr><td>Pas de secousse</td><td>Pas d’effet d’impact.</td><td>Ajouter un offset temporaire.</td></tr>
</tbody></table></div>
<p>Pour clamper correctement, il faut connaître la taille de la carte en unités caméra. Avec <code>mapScaling = 3</code>, la carte fait <code>768 * 3 = 2304</code> px de large dans l’espace des collisions, mais le joueur se déplace dans un espace non scalé. Il faut d’abord unifier les espaces de coordonnées.</p>`,
                code: [{
                  title: 'Clamp théorique',
                  lang: 'python',
                  source: 'viewW = self.width / self.zoom\nviewH = self.height / self.zoom\nmaxX = max(0, mapWidth - viewW)\nmaxY = max(0, mapHeight - viewH)\n\noffset.x = min(max(offset.x, 0), maxX)\noffset.y = min(max(offset.y, 0), maxY)'
                }],
                links: ['mechanics-coordinate-spaces', 'mechanics-camera']
              }
            ]
          },
          {
            id: 'modules-map',
            title: 'map.py',
            subtitle: 'Chargement Tiled, pré-rendu, objets et collisions',
            icon: 'map',
            accent: 'green',
            tags: ['Module', 'Carte'],
            summary: 'Map charge un TMX avec pytmx, compose une surface native, dessine les tuiles et les objets, puis extrait les collisions.',
            body: `<p><code>Map</code> est le module le plus dépendant de Tiled. Il charge le TMX, compose une surface de la taille native de la carte, parcourt les calques visibles et blitte les tuiles et les images d’objets. Il construit ensuite la liste des collisions à partir du calque nommé <code>collisions</code>.</p>
<div class="table-wrap"><table>
<thead><tr><th>Attribut</th><th>Valeur</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>tmxData</code></td><td><code>TiledMap</code></td><td>Données pytmx (calques, tilesets, dimensions).</td></tr>
<tr><td><code>mapSurface</code></td><td>768 × 512</td><td>Surface native composée une fois.</td></tr>
<tr><td><code>scaledMap</code></td><td>Surface</td><td>Version mise à l’échelle pour le zoom courant.</td></tr>
<tr><td><code>lastZoom</code></td><td>1.0</td><td>Dernier zoom utilisé pour le cache.</td></tr>
<tr><td><code>mapScaling</code></td><td>3</td><td>Facteur d’agrandissement de la carte et des collisions.</td></tr>
<tr><td><code>collisions</code></td><td><code>list[Rect]</code></td><td>Rectangles extraits du calque <code>collisions</code>.</td></tr>
</tbody></table></div>
<p>La carte actuelle <code>forest_path_map.tmx</code> fait <strong>24 × 16 tiles de 32 px</strong>, soit 768 × 512 px natifs. Elle contient 82 décals, 46 ombres, 46 objets de nature et un calque <code>collisions</code>… vide.</p>`,
            code: [{
              title: 'map.py — fichier complet',
              lang: 'python',
              source: 'import pygame, pytmx\npygame.init()\n\nclass Map:\n    def __init__(self, tmxMapPath):\n        self.tmxData = pytmx.load_pygame(tmxMapPath)\n        self.mapSurface = pygame.Surface((\n            self.tmxData.width * self.tmxData.tilewidth,\n            self.tmxData.height * self.tmxData.tileheight\n        ), pygame.SRCALPHA)\n        self.scaledMap = self.mapSurface\n        self.lastZoom = 1.0\n        self.mapScaling = 3\n        for layer in self.tmxData.visible_layers:\n            if isinstance(layer, pytmx.TiledTileLayer):\n                for x, y, gid in layer:\n                    tile = self.tmxData.get_tile_image_by_gid(gid)\n                    if tile:\n                        self.mapSurface.blit(tile, (x * self.tmxData.tilewidth, y *self.tmxData.tileheight))\n            elif isinstance(layer, pytmx.TiledObjectGroup):\n                for obj in layer:\n                    if obj.image:\n                        image = obj.image\n                        x = round(obj.x - image.get_width() / 2)\n                        y = round(obj.y - image.get_height())\n                        self.mapSurface.blit(image, (x, y))\n\n        self.collisions = []\n        collisionLayer = self.tmxData.get_layer_by_name(\'collisions\')\n        for obj in collisionLayer:\n            rect = pygame.Rect(obj.x*self.mapScaling, obj.y*self.mapScaling, obj.width*self.mapScaling, obj.height*self.mapScaling)\n            self.collisions.append(rect)\n\n    def DrawMap(self, screen, camera):\n        if camera.zoom != self.lastZoom:\n            newSize = (\n                int(self.mapSurface.get_width() * camera.zoom)*self.mapScaling,\n                int(self.mapSurface.get_height() * camera.zoom)*self.mapScaling\n            )\n            self.scaledMap = pygame.transform.scale(self.mapSurface, newSize)\n            self.lastZoom = camera.zoom\n        screen.blit(self.scaledMap, camera.Apply((0, 0)))\n\n    def DrawCollisions(self, screen, camera):\n        for i in self.collisions:\n            for rect in self.collisions:\n                pygame.draw.rect(screen, (0,0,255), camera.Apply(rect), 2)'
            }],
            children: [
              {
                id: 'map-init',
                title: 'Map.__init__',
                subtitle: 'Charger le TMX et composer la surface native',
                icon: 'database',
                accent: 'green',
                tags: ['Méthode', 'Constructeur'],
                summary: 'Charge pytmx, crée mapSurface, parcourt les calques visibles, blitte tuiles et objets, puis extrait les collisions.',
                body: `<p>Le constructeur fait quatre choses :</p>
<ol>
  <li><strong>Charger</strong> le TMX avec <code>pytmx.load_pygame</code>.</li>
  <li><strong>Créer</strong> une surface RGBA de la taille native de la carte.</li>
  <li><strong>Composer</strong> les calques visibles : tuiles pour <code>TiledTileLayer</code>, images pour <code>TiledObjectGroup</code>.</li>
  <li><strong>Extraire</strong> les collisions du calque nommé <code>collisions</code>.</li>
</ol>
<p>Les calques sont parcourus dans l’ordre de <code>visible_layers</code>, qui suit l’ordre du TMX. Cela permet aux ombres de passer au-dessus des décals et aux arbres de passer au-dessus des ombres, sans tri supplémentaire.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Nom de calque sensible à la casse :</strong> <code>get_layer_by_name('collisions')</code> échoue avec <code>ValueError: Layer "collisions" not found</code> si le calque s’appelle <code>Collisions</code>, comme dans <code>map_test.tmx</code>.</div></div>`,
                method: {
                  sig: 'Map.__init__(self, tmxMapPath)',
                  params: [
                    ['tmxMapPath', 'str | Path', 'Chemin du fichier TMX.']
                  ],
                  returns: 'None (constructeur) — construit tmxData, mapSurface, scaledMap et collisions.'
                },
                code: [{
                  title: 'Charger la carte actuelle',
                  lang: 'python',
                  source: 'from settings import maps_folder_placeholder\nfrom map import Map\n\nforest = Map(maps_folder_placeholder / "forest_path_map.tmx")\nprint(forest.tmxData.width, forest.tmxData.height)\nprint(len(forest.collisions))'
                }],
                links: ['map-tiles', 'map-objects', 'map-collisions']
              },
              {
                id: 'map-tiles',
                title: 'Rendu des tuiles',
                subtitle: 'Parcourir les calques et blitter chaque GID',
                icon: 'layers',
                accent: 'lime',
                tags: ['Tuiles', 'Rendu'],
                summary: 'Pour chaque TiledTileLayer, le code parcourt (x, y, gid), récupère l’image et la blitte à sa position native.',
                body: `<p>La boucle <code>for x, y, gid in layer</code> est fournie par pytmx : elle itère sur toutes les cellules non vides du calque. <code>get_tile_image_by_gid(gid)</code> renvoie la surface de la tuile, ou <code>None</code> pour une cellule vide.</p>
<p>La position est calculée en <strong>coordonnées natives</strong> : <code>x * tilewidth</code>, <code>y * tileheight</code>. Aucun zoom ni <code>mapScaling</code> n’intervient ici : la surface est composée à l’échelle 1, puis agrandie au rendu.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Ordre :</strong> les tuiles sont blittées sans transparence forcée ; les calques supérieurs écrasent les inférieurs. C’est le comportement attendu pour du sol, mais pas pour des objets qui devraient se chevaucher selon leur position Y.</div></div>`,
                code: [{
                  title: 'Composition d’un calque de tuiles',
                  lang: 'python',
                  source: 'for layer in self.tmxData.visible_layers:\n    if isinstance(layer, pytmx.TiledTileLayer):\n        for x, y, gid in layer:\n            tile = self.tmxData.get_tile_image_by_gid(gid)\n            if tile:\n                self.mapSurface.blit(\n                    tile,\n                    (x * self.tmxData.tilewidth, y * self.tmxData.tileheight)\n                )'
                }],
                links: ['assets-forest-map', 'mechanics-map-rendering']
              },
              {
                id: 'map-objects',
                title: 'Rendu des objets',
                subtitle: 'Images d’objets alignées en bas au centre',
                icon: 'image',
                accent: 'amber',
                tags: ['Objets', 'Tiled'],
                summary: 'Pour chaque TiledObjectGroup, si obj.image existe, l’image est placée à (obj.x - largeur/2, obj.y - hauteur).',
                body: `<p>Les objets Tiled de type « tile object » portent une image et un rectangle. Le code les aligne en <strong>bas-centre</strong> :</p>
<pre class="tree">x = obj.x - image.width / 2\ny = obj.y - image.height</pre>
<p>Cela suppose que <code>obj.x</code> et <code>obj.y</code> représentent le <strong>point d’ancrage au sol</strong> de l’objet, et non le coin supérieur gauche de son rectangle. C’est cohérent avec la façon dont les objets ont été placés dans Tiled : l’ancre est au pied de l’arbre, et l’image monte au-dessus.</p>
<p>Les objets sans image (rectangles de collision, zones) sont ignorés à cette étape. Le calque <code>collisions</code> est traité séparément plus bas.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Pas de Y-sorting :</strong> tous les objets d’un calque sont blittés dans l’ordre du TMX. Un arbre situé derrière le joueur peut donc être dessiné avant lui, et un arbre devant lui aussi. Le joueur est toujours dessiné après la carte.</div></div>`,
                code: [{
                  title: 'Alignement bas-centre',
                  lang: 'python',
                  source: 'elif isinstance(layer, pytmx.TiledObjectGroup):\n    for obj in layer:\n        if obj.image:\n            image = obj.image\n            x = round(obj.x - image.get_width() / 2)\n            y = round(obj.y - image.get_height())\n            self.mapSurface.blit(image, (x, y))'
                }],
                links: ['mechanics-depth-sorting', 'assets-forest-map']
              },
              {
                id: 'map-collisions',
                title: 'Extraction des collisions',
                subtitle: 'Calque « collisions », rectangles × mapScaling',
                icon: 'box',
                accent: 'red',
                tags: ['Collisions'],
                summary: 'Chaque objet du calque collisions devient un Rect multiplié par mapScaling = 3.',
                body: `<p>Les collisions sont lues dans le calque nommé exactement <code>collisions</code>. Chaque objet produit un <code>pygame.Rect</code> :</p>
<pre class="tree">Rect(obj.x * 3, obj.y * 3, obj.width * 3, obj.height * 3)</pre>
<p>La multiplication par <code>mapScaling</code> aligne les rectangles sur la carte agrandie 3×. Mais le joueur, sa hitbox et sa vitesse ne sont pas multipliés par 3. Les <strong>positions</strong> restent alignées à l’écran, mais les <strong>tailles</strong> ne le sont pas : un tronc de 32 px devient une collision de 96 px, alors que la hitbox du joueur reste 32 px.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>La carte actuelle n’a aucune collision :</strong> le calque <code>collisions</code> de <code>forest_path_map.tmx</code> contient 0 objet. Le joueur traverse donc les arbres et sort de la carte. Le code fonctionne, mais les données manquent.</div></div>`,
                code: [{
                  title: 'Extraction actuelle',
                  lang: 'python',
                  source: 'self.collisions = []\ncollisionLayer = self.tmxData.get_layer_by_name(\'collisions\')\n\nfor obj in collisionLayer:\n    rect = pygame.Rect(\n        obj.x * self.mapScaling,\n        obj.y * self.mapScaling,\n        obj.width * self.mapScaling,\n        obj.height * self.mapScaling\n    )\n    self.collisions.append(rect)'
                }],
                links: ['mechanics-collisions', 'mechanics-scaling', 'quality-bugs']
              },
              {
                id: 'map-draw',
                title: 'Map.DrawMap',
                subtitle: 'Mise à l’échelle conditionnelle et blit caméra',
                icon: 'image',
                accent: 'sky',
                tags: ['Méthode', 'Rendu'],
                summary: 'Si le zoom a changé, la carte est redimensionnée à zoom × mapScaling, puis blittée à camera.Apply((0,0)).',
                body: `<p><code>DrawMap</code> met en cache une version agrandie de la carte. La condition <code>camera.zoom != self.lastZoom</code> évite de recalculer la surface à chaque frame ; elle ne recalcule que lorsque le zoom change.</p>
<p>La taille cible est :</p>
<pre class="tree">largeur = int(mapSurface.width * zoom) * mapScaling
hauteur = int(mapSurface.height * zoom) * mapScaling</pre>
<p>Pour la carte actuelle : <code>768 × 1,4 × 3 = 3225,6</code>, tronqué à <code>3225</code> ; <code>512 × 1,4 × 3 = 2150,4</code>, tronqué à <code>2150</code>. La carte agrandie fait donc environ 3225 × 2150 px, soit quatre fois l’écran en largeur.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Cas particulier :</strong> si le zoom initial valait exactement 1.0, <code>scaledMap</code> resterait la surface native, sans le facteur 3, car la condition ne serait pas déclenchée. Avec le zoom par défaut 1.4, ce cas ne se produit pas.</div></div>`,
                method: {
                  sig: 'Map.DrawMap(self, screen, camera)',
                  params: [
                    ['screen', 'pygame.Surface', 'Surface de la fenêtre.'],
                    ['camera', 'Camera', 'Fournit le zoom et l’offset.']
                  ],
                  returns: 'None — blitte scaledMap.'
                },
                code: [{
                  title: 'Mise à l’échelle et blit',
                  lang: 'python',
                  source: 'if camera.zoom != self.lastZoom:\n    newSize = (\n        int(self.mapSurface.get_width() * camera.zoom) * self.mapScaling,\n        int(self.mapSurface.get_height() * camera.zoom) * self.mapScaling\n    )\n    self.scaledMap = pygame.transform.scale(self.mapSurface, newSize)\n    self.lastZoom = camera.zoom\n\nscreen.blit(self.scaledMap, camera.Apply((0, 0)))'
                }],
                links: ['mechanics-map-rendering', 'mechanics-scaling', 'mechanics-performance']
              },
              {
                id: 'map-debug',
                title: 'Map.DrawCollisions',
                subtitle: 'Dessiner les rectangles de collision en bleu',
                icon: 'terminal',
                accent: 'red',
                tags: ['Méthode', 'Debug'],
                summary: 'Dessine chaque collision via camera.Apply, mais avec une double boucle qui répète le dessin N fois.',
                body: `<p><code>DrawCollisions</code> est un outil de debug, appelé en commentaire dans <code>main.py</code>. Il dessine les rectangles en bleu avec une épaisseur de 2 px.</p>
<p>La double boucle est un bug :</p>
<pre class="tree">for i in self.collisions:\n    for rect in self.collisions:\n        pygame.draw.rect(...)</pre>
<p>Pour N collisions, chaque rectangle est dessiné N fois, soit N² appels. Avec 26 collisions, cela fait 676 dessins au lieu de 26. Le rendu est identique, mais le coût est inutile.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour activer le debug, décommentez <code>map.DrawCollisions(screen, camera)</code> dans <code>main.py</code>, juste après <code>map.DrawMap</code>. Pensez à corriger la double boucle avant.</div></div>`,
                method: {
                  sig: 'Map.DrawCollisions(self, screen, camera)',
                  params: [
                    ['screen', 'pygame.Surface', 'Surface de la fenêtre.'],
                    ['camera', 'Camera', 'Transforme les rects monde en rects écran.']
                  ],
                  returns: 'None — dessine les contours bleus.'
                },
                code: [{
                  title: 'Version corrigée',
                  lang: 'python',
                  source: 'def DrawCollisions(self, screen, camera):\n    for rect in self.collisions:\n        pygame.draw.rect(\n            screen,\n            (0, 0, 255),\n            camera.Apply(rect),\n            2\n        )'
                }],
                links: ['quality-debug', 'quality-performance']
              }
            ]
          },
          {
            id: 'modules-inventory',
            title: 'inventory.py',
            subtitle: 'Un panneau superposé, sans slots fonctionnels',
            icon: 'box',
            accent: 'rose',
            tags: ['Module', 'Inventaire'],
            summary: 'Inventory charge inventoryExample.png, le réduit à 30 % et le blitte à position fixe quand isOpenned est vrai.',
            body: `<p><code>Inventory</code> est volontairement minimal : un panneau, une position, une échelle, un booléen. Il n’y a <strong>ni slots, ni objets, ni interactions</strong>. Les paramètres <code>slotWidth</code> et <code>slotHeight</code> sont stockés mais jamais utilisés.</p>
<div class="table-wrap"><table>
<thead><tr><th>Attribut</th><th>Valeur</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>x</code>, <code>y</code></td><td>150, 220</td><td>Position écran du panneau.</td></tr>
<tr><td><code>slotWidth</code>, <code>slotHeight</code></td><td>125.5, 125.5</td><td>Prévus pour une grille de slots, inutilisés.</td></tr>
<tr><td><code>image</code></td><td>497 × 502</td><td>Panneau original.</td></tr>
<tr><td><code>imageScaled</code></td><td>149 × 151</td><td>Panneau réduit à 30 %.</td></tr>
<tr><td><code>isOpenned</code></td><td><code>False</code></td><td>Visibilité (faute de frappe).</td></tr>
</tbody></table></div>
<p>Le panneau est dessiné en <strong>coordonnées écran</strong>, pas en coordonnées monde : il ne bouge pas avec la caméra. C’est le comportement attendu pour une interface.</p>`,
            code: [{
              title: 'inventory.py — fichier complet',
              lang: 'python',
              source: 'import pygame\nfrom settings import inventory_folder\npygame.init()\n\nclass Inventory():\n    def __init__(self, x, y, slotWidth, slotHeight):\n        self.x, self.y = x,y\n        self.slotWidth, self.slotHeight = slotWidth, slotHeight\n        self.image = pygame.image.load(inventory_folder / \'inventoryExample.png\')\n        self.width, self.height = self.image.get_width(), self.image.get_height()\n        self.imageScaled = pygame.transform.scale(self.image, (self.width*0.3, self.height*0.3))\n        self.isOpenned = False\n\n    def DrawInventory(self, screen):\n        screen.blit(self.imageScaled, (self.x, self.y))'
            }],
            children: [
              {
                id: 'inventory-init',
                title: 'Inventory.__init__',
                subtitle: 'Charger, mesurer, réduire à 30 %',
                icon: 'settings',
                accent: 'rose',
                tags: ['Méthode', 'Constructeur'],
                summary: 'Charge inventoryExample.png (497 × 502), stocke les dimensions et crée une version réduite à 149 × 151.',
                body: `<p>Le constructeur charge l’image avec <code>pygame.image.load</code>. Contrairement aux sprites, il n’appelle pas <code>convert_alpha()</code> : le blit reste correct si l’image a un canal alpha, mais la conversion serait plus rapide.</p>
<p>La réduction utilise <code>pygame.transform.scale</code> avec un facteur 0,3. Les dimensions sont tronquées par <code>pygame.transform.scale</code> : 497 × 0,3 = 149,1 et 502 × 0,3 = 150,6, soit 149 × 151.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Position :</strong> le panneau est centré horizontalement à 150 px du bord gauche (800 / 2 - 149 / 2 ≈ 325, pas 150). Il apparaît donc à gauche du centre, et non au centre.</div></div>`,
                method: {
                  sig: 'Inventory.__init__(self, x, y, slotWidth, slotHeight)',
                  params: [
                    ['x', 'int', 'Position horizontale du panneau (150).'],
                    ['y', 'int', 'Position verticale du panneau (220).'],
                    ['slotWidth', 'float', 'Largeur d’un slot (inutilisée).'],
                    ['slotHeight', 'float', 'Hauteur d’un slot (inutilisée).']
                  ],
                  returns: 'None (constructeur)'
                },
                code: [{
                  title: 'Chargement et mise à l’échelle',
                  lang: 'python',
                  source: 'self.image = pygame.image.load(inventory_folder / \'inventoryExample.png\')\nself.width, self.height = self.image.get_width(), self.image.get_height()\nself.imageScaled = pygame.transform.scale(\n    self.image,\n    (self.width * 0.3, self.height * 0.3)\n)\nself.isOpenned = False'
                }],
                links: ['assets-inventory', 'inventory-limits']
              },
              {
                id: 'inventory-draw',
                title: 'Inventory.DrawInventory',
                subtitle: 'Un seul blit, en coordonnées écran',
                icon: 'image',
                accent: 'violet',
                tags: ['Méthode', 'Rendu'],
                summary: 'Blitte imageScaled à (x, y) sur la surface de la fenêtre.',
                body: `<p><code>DrawInventory</code> ne fait qu’un <code>screen.blit(self.imageScaled, (self.x, self.y))</code>. Elle est appelée après le joueur, donc le panneau recouvre la scène.</p>
<p>Comme elle ne reçoit pas la caméra, elle ne peut pas être déplacée par le monde : c’est une interface fixe. Pour une interface qui suit la caméra ou qui s’adapte à la résolution, il faudrait passer la caméra ou la taille de l’écran.</p>`,
                method: {
                  sig: 'Inventory.DrawInventory(self, screen)',
                  params: [
                    ['screen', 'pygame.Surface', 'Surface de la fenêtre.']
                  ],
                  returns: 'None — blitte le panneau.'
                },
                code: [{
                  title: 'Appel conditionnel',
                  lang: 'python',
                  source: 'if inventory.isOpenned == True:\n    inventory.DrawInventory(screen)'
                }],
                links: ['mechanics-inventory', 'inventory-limits']
              },
              {
                id: 'inventory-limits',
                title: 'Limites de l’inventaire',
                subtitle: 'Pas de slots, pas d’objets, pas de pause',
                icon: 'warning',
                accent: 'amber',
                tags: ['Limites', 'Roadmap'],
                summary: 'Le panneau est une image : aucun slot, aucun objet, aucun survol, aucun drag & drop, et le joueur continue de bouger.',
                body: `<div class="table-wrap"><table>
<thead><tr><th>Fonction</th><th>État</th><th>Pourquoi</th></tr></thead>
<tbody>
<tr><td>Ouverture / fermeture</td><td><span class="badge gold">OK</span></td><td><kbd>E</kbd> bascule <code>isOpenned</code>.</td></tr>
<tr><td>Panneau visuel</td><td><span class="badge gold">OK</span></td><td><code>inventoryExample.png</code> réduit à 30 %.</td></tr>
<tr><td>Slots</td><td><span class="badge">Absent</span></td><td><code>slotWidth</code> / <code>slotHeight</code> stockés mais jamais utilisés.</td></tr>
<tr><td>Objets</td><td><span class="badge">Absent</span></td><td>Aucune structure de données.</td></tr>
<tr><td>Survol</td><td><span class="badge">Absent</span></td><td><code>slot_hovered.png</code> n’est pas chargé.</td></tr>
<tr><td>Drag & drop</td><td><span class="badge">Absent</span></td><td>Aucun événement souris.</td></tr>
<tr><td>Pause du jeu</td><td><span class="badge">Absent</span></td><td><code>UpdatePlayer</code> continue.</td></tr>
</tbody></table></div>
<p>La feuille <code>inventorySheet.png</code> (551 × 215) et <code>slot_hovered.png</code> (507 × 492) sont présentes dans les assets mais ne sont pas utilisées. Elles suggèrent une évolution vers une grille de slots avec état de survol.</p>`,
                code: [{
                  title: 'Structure de slots suggérée',
                  lang: 'python',
                  source: 'self.slots = [\n    {"rect": pygame.Rect(...), "item": None, "hovered": False}\n    for row in range(4)\n    for col in range(4)\n]\n\n# Survol dans DrawInventory\nmouse = pygame.mouse.get_pos()\nfor slot in self.slots:\n    slot["hovered"] = slot["rect"].collidepoint(mouse)'
                }],
                links: ['assets-inventory', 'roadmap-inventory', 'mechanics-inventory']
              }
            ]
          },
          {
            id: 'modules-lantern',
            title: 'lantern.py',
            subtitle: 'Un fichier vide, un booléen et une animation',
            icon: 'flame',
            accent: 'gold',
            tags: ['Module', 'Lanterne'],
            summary: 'lantern.py est vide (0 octet). La lanterne existe seulement via isHoldingLantern et l’animation lantern_taking.',
            body: `<p><code>lantern.py</code> fait <strong>0 octet</strong>. Il n’est importé par aucun module. La lanterne est donc une fonctionnalité « en germe » : un booléen dans <code>Player</code>, une touche <kbd>F</kbd> et un dossier d’animations.</p>
<div class="table-wrap"><table>
<thead><tr><th>Élément</th><th>Emplacement</th><th>Effet</th></tr></thead>
<tbody>
<tr><td><code>isHoldingLantern</code></td><td><code>player.py</code></td><td>Passe à <code>True</code> avec <kbd>F</kbd>.</td></tr>
<tr><td><code>lantern_taking</code></td><td><code>assets/animations/</code></td><td>Animation chargée comme les autres.</td></tr>
<tr><td>Condition d’animation</td><td><code>UpdatePlayer</code></td><td>Si immobile et lanterne tenue → <code>lantern_taking</code>.</td></tr>
<tr><td>Lumière</td><td>—</td><td>Aucune.</td></tr>
<tr><td>Consommation / huile</td><td>—</td><td>Aucune.</td></tr>
<tr><td>Désactivation</td><td>—</td><td><kbd>F</kbd> ne fait que passer à <code>True</code>.</td></tr>
</tbody></table></div>
<p>L’animation <code>lantern_taking</code> est jouée en boucle tant que le joueur est immobile et tient la lanterne. Ce n’est pas une animation « one-shot » de ramassage : elle tourne en permanence.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div><strong>Prochaine étape logique :</strong> créer une classe <code>Lantern</code> avec un état (éteinte / allumée), une réserve d’huile, un halo et une animation one-shot à la prise.</div></div>`,
            code: [{
              title: 'État actuel de la lanterne',
              lang: 'python',
              source: '# main.py\nif event.key == pygame.K_f:\n    if not inventory.isOpenned:\n        hero.isHoldingLantern = True\n\n# player.py\nelif self.isHoldingLantern:\n    self.currentAnimation = \'lantern_taking\'\nelse:\n    self.currentAnimation = \'idle\''
            }],
            children: [
              {
                id: 'lantern-current',
                title: 'Ce qui existe réellement',
                subtitle: 'Booléen, touche F, animation tronquée',
                icon: 'info',
                accent: 'gold',
                tags: ['État'],
                summary: 'La lanterne est un état booléen qui influence l’animation idle, mais ne produit aucune lumière.',
                body: `<p>Le comportement actuel est simple :</p>
<ol>
  <li>Le joueur appuie sur <kbd>F</kbd> si l’inventaire est fermé.</li>
  <li><code>hero.isHoldingLantern</code> passe à <code>True</code> et ne revient jamais à <code>False</code>.</li>
  <li>Quand le joueur s’arrête, <code>UpdatePlayer</code> choisit <code>lantern_taking</code> au lieu de <code>idle</code>.</li>
  <li>L’animation est tronquée à 8 frames (0-7), qui montrent le personnage <em>sans</em> lanterne ; les frames 9-16 avec lanterne ne sont jamais chargées. Toutes les directions utilisent l’image <code>north.png</code>.</li>
</ol>
<p>Il n’y a <strong>aucun effet de lumière</strong> : pas de halo, pas d’obscurité, pas de rayon, pas de modification de la palette. Le nom « LUMEN » et la lanterne sont donc pour l’instant narratifs.</p>`,
                code: [{
                  title: 'Séquence complète',
                  lang: 'python',
                  source: '# 1. Événement\nif event.key == pygame.K_f and not inventory.isOpenned:\n    hero.isHoldingLantern = True\n\n# 2. Animation\nif self.dx != 0 or self.dy != 0:\n    self.currentAnimation = \'run\'\nelif self.isHoldingLantern:\n    self.currentAnimation = \'lantern_taking\'\nelse:\n    self.currentAnimation = \'idle\''
                }],
                links: ['mechanics-lantern', 'assets-lantern', 'animation-limits']
              },
              {
                id: 'lantern-design',
                title: 'Design d’une vraie lanterne',
                subtitle: 'État, lumière, huile, animation one-shot',
                icon: 'sparkles',
                accent: 'amber',
                tags: ['Design', 'Roadmap'],
                summary: 'Une lanterne complète aurait un état allumée/éteinte, une réserve d’huile, un halo et une animation de prise unique.',
                body: `<p>Pour transformer le placeholder en mécanique, il faut séparer quatre concepts :</p>
<div class="table-wrap"><table>
<thead><tr><th>Concept</th><th>Donnée</th><th>Effet</th></tr></thead>
<tbody>
<tr><td>Possession</td><td><code>hasLantern</code></td><td>Le joueur a ramassé l’objet.</td></tr>
<tr><td>Allumage</td><td><code>isLit</code></td><td>La lumière est active.</td></tr>
<tr><td>Réserve</td><td><code>oil</code> (0-100)</td><td>Consommation par seconde, recharge possible.</td></tr>
<tr><td>Animation</td><td><code>lantern_taking</code></td><td>One-shot à la prise, puis idle avec lanterne.</td></tr>
</tbody></table></div>
<p>Le halo peut être une surface radiale en <code>BLEND_RGBA_MULT</code> ou <code>BLEND_RGBA_ADD</code>, centrée sur le joueur, avec un rayon qui varie légèrement (bruit ou sinus). Pour l’obscurité, on peut dessiner un rectangle noir semi-transparent avec un trou circulaire, ou utiliser une surface de lumière multipliée.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Ordre de rendu :</strong> carte → objets → joueur → couche d’obscurité → halo → interface. Le halo doit être dessiné après l’obscurité pour éclairer, mais avant l’inventaire pour ne pas l’assombrir.</div></div>`,
                code: [{
                  title: 'Halo simple avec pygame',
                  lang: 'python',
                  source: 'def draw_light(screen, center, radius):\n    light = pygame.Surface((radius * 2, radius * 2), pygame.SRCALPHA)\n    for r in range(radius, 0, -4):\n        alpha = int(120 * (1 - r / radius))\n        pygame.draw.circle(light, (255, 220, 140, alpha), (radius, radius), r)\n    screen.blit(light, (center[0] - radius, center[1] - radius), special_flags=pygame.BLEND_RGBA_ADD)'
                }],
                links: ['mechanics-lantern', 'roadmap-lantern', 'mechanics-render-order']
              }
            ]
          }
        ]
      },

      /* ============================================================
         BRANCHE 4 — MÉCANIQUES
         ============================================================ */
      {
        id: 'mechanics',
        title: 'Mécaniques',
        subtitle: 'Comment le jeu fonctionne, frame par frame',
        icon: 'gamepad',
        accent: 'violet',
        tags: ['Gameplay', 'Systèmes'],
        summary: 'Les systèmes transversaux : boucle, entrées, déplacement, collisions, animation, caméra, espaces de coordonnées, rendu et performance.',
        body: `<p>Les modules décrivent <em>où</em> le code se trouve ; cette branche décrit <em>comment</em> il fonctionne. Chaque fiche isole une mécanique et explique son fonctionnement réel, ses dépendances et ses limites.</p>
<div class="table-wrap"><table>
<thead><tr><th>Mécanique</th><th>Modules concernés</th><th>État</th></tr></thead>
<tbody>
<tr><td>Boucle de jeu</td><td><code>main.py</code>, <code>settings.py</code></td><td><span class="badge gold">Fonctionnelle</span></td></tr>
<tr><td>Entrées clavier</td><td><code>main.py</code>, <code>player.py</code></td><td><span class="badge gold">Fonctionnelle</span></td></tr>
<tr><td>Déplacement</td><td><code>player.py</code></td><td><span class="badge gold">Fonctionnel</span></td></tr>
<tr><td>Collisions</td><td><code>player.py</code>, <code>map.py</code></td><td><span class="badge">Données manquantes</span></td></tr>
<tr><td>Animation</td><td><code>animation.py</code>, <code>player.py</code></td><td><span class="badge">Tronquée</span></td></tr>
<tr><td>Caméra</td><td><code>camera.py</code></td><td><span class="badge gold">Fonctionnelle</span></td></tr>
<tr><td>Rendu</td><td><code>map.py</code>, <code>player.py</code></td><td><span class="badge">Sans tri</span></td></tr>
<tr><td>Inventaire</td><td><code>inventory.py</code></td><td><span class="badge">Prototype</span></td></tr>
<tr><td>Lanterne</td><td><code>player.py</code>, <code>lantern.py</code></td><td><span class="badge">Ébauche</span></td></tr>
</tbody></table></div>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Fil rouge :</strong> la plupart des limites viennent de trois choix — le chargement de 8 frames fixes, l’absence de tri en profondeur et l’introduction de <code>mapScaling = 3</code> sans mise à l’échelle du joueur.</div></div>`,
        children: [
          {
            id: 'mechanics-game-loop',
            title: 'Boucle de jeu',
            subtitle: 'Initialiser une fois, boucler à 60 FPS, quitter',
            icon: 'play',
            accent: 'gold',
            tags: ['Boucle', 'Cycle de vie'],
            summary: 'La boucle suit le cycle événements → update → rendu → flip, avec un delta time plafonné à 60 FPS.',
            body: `<p>La boucle est un <code>while gameRunning</code> sans gestion de scène. Toutes les entités sont créées avant la boucle et persistent jusqu’à la sortie. Il n’y a ni pause, ni redémarrage, ni changement de niveau.</p>
<div class="table-wrap"><table>
<thead><tr><th>Phase</th><th>Code</th><th>Fréquence</th></tr></thead>
<tbody>
<tr><td>Cadence</td><td><code>clock.tick(60) / 1000</code></td><td>1 fois par frame</td></tr>
<tr><td>Événements</td><td><code>pygame.event.get()</code></td><td>1 fois par frame</td></tr>
<tr><td>Update</td><td><code>hero.UpdatePlayer(dt, ...)</code></td><td>1 fois par frame</td></tr>
<tr><td>Caméra</td><td><code>camera.UpdateCamera(hero)</code></td><td>1 fois par frame</td></tr>
<tr><td>Rendu</td><td><code>map.DrawMap</code>, <code>hero.DrawPlayer</code></td><td>1 fois par frame</td></tr>
<tr><td>Présentation</td><td><code>pygame.display.flip()</code></td><td>1 fois par frame</td></tr>
</tbody></table></div>
<p>Le <code>dt</code> est plafonné indirectement par <code>tick(60)</code> : si une frame prend plus de 16,7 ms, <code>tick</code> ne compense pas au-delà de 60 FPS, mais <code>dt</code> peut augmenter. Un pic de lag produit donc un grand <code>dt</code>, un déplacement plus grand et un risque de traverser une collision (tunneling).</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Pas de clamp de dt :</strong> <code>dt = min(clock.tick(60) / 1000, 0.05)</code> éviterait les téléportations après une pause ou un freeze.</div></div>`,
            code: [{
              title: 'Squelette de la boucle',
              lang: 'python',
              source: 'gameRunning = True\nwhile gameRunning:\n    dt = clock.tick(60) / 1000\n\n    for event in pygame.event.get():\n        if event.type == pygame.QUIT:\n            gameRunning = False\n\n    screen.fill((0, 0, 0))\n    hero.UpdatePlayer(dt, map.tmxData, map.collisions)\n    camera.UpdateCamera(hero)\n    map.DrawMap(screen, camera)\n    hero.DrawPlayer(screen, camera)\n    pygame.display.flip()\n\npygame.quit()'
            }],
            links: ['overview-loop', 'modules-main', 'mechanics-frame-timing']
          },
          {
            id: 'mechanics-input',
            title: 'Entrées clavier',
            subtitle: 'Polling ZQSD, événements E/F',
            icon: 'gamepad',
            accent: 'teal',
            tags: ['Entrées'],
            summary: 'Le déplacement utilise pygame.key.get_pressed() en polling ; les interactions utilisent des événements KEYDOWN.',
            body: `<p>Le projet mélange deux approches complémentaires :</p>
<ul>
  <li><strong>Polling</strong> pour le déplacement : <code>pygame.key.get_pressed()</code> renvoie l’état continu des touches. C’est adapté au mouvement.</li>
  <li><strong>Événements</strong> pour les interactions : <code>KEYDOWN</code> ne se déclenche qu’au moment de l’appui. C’est adapté aux bascules.</li>
</ul>
<div class="table-wrap"><table>
<thead><tr><th>Touche</th><th>Méthode</th><th>Effet</th><th>Répétition</th></tr></thead>
<tbody>
<tr><td><kbd>Z</kbd> / <kbd>S</kbd></td><td>Polling</td><td>dy = -1 / +1</td><td>Continue tant que pressée.</td></tr>
<tr><td><kbd>Q</kbd> / <kbd>D</kbd></td><td>Polling</td><td>dx = -1 / +1</td><td>Continue tant que pressée.</td></tr>
<tr><td><kbd>E</kbd></td><td>KEYDOWN</td><td>Bascule l’inventaire</td><td>Une fois par appui.</td></tr>
<tr><td><kbd>F</kbd></td><td>KEYDOWN</td><td>Prend la lanterne</td><td>Une fois par appui.</td></tr>
</tbody></table></div>
<p>Il n’y a <strong>aucun remappage</strong> : les touches sont codées en dur. Sur un clavier QWERTY, les touches physiques Z et Q ne correspondent pas aux lettres affichées ; il faut appuyer sur W et A, ou modifier le code.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Focus :</strong> si la fenêtre perd le focus pendant qu’une touche est enfoncée, <code>get_pressed()</code> peut renvoyer un état incohérent. Ce cas n’est pas géré.</div></div>`,
            code: [{
              title: 'Les deux approches côte à côte',
              lang: 'python',
              source: '# Polling (chaque frame)\nkeyboardKeys = pygame.key.get_pressed()\nself.dy = keyboardKeys[pygame.K_s] - keyboardKeys[pygame.K_z]\nself.dx = keyboardKeys[pygame.K_d] - keyboardKeys[pygame.K_q]\n\n# Événements (une fois par appui)\nfor event in pygame.event.get():\n    if event.type == pygame.KEYDOWN:\n        if event.key == pygame.K_e:\n            inventory.isOpenned = not inventory.isOpenned'
            }],
            links: ['overview-controls', 'main-events', 'mechanics-movement']
          },
          {
            id: 'mechanics-movement',
            title: 'Déplacement',
            subtitle: '350 px/s, huit directions, diagonales normalisées',
            icon: 'compass',
            accent: 'amber',
            tags: ['Mouvement'],
            summary: 'Le vecteur (dx, dy) est normalisé puis multiplié par 350 et par dt. La direction choisit l’animation.',
            body: `<p>Le déplacement est volontairement simple : pas d’accélération, pas d’inertie, pas de friction. La vitesse est constante à <strong>350 px/s</strong> et le vecteur est normalisé en diagonale.</p>
<div class="table-wrap"><table>
<thead><tr><th>Situation</th><th>dx, dy</th><th>Vitesse réelle</th></tr></thead>
<tbody>
<tr><td>Horizontale</td><td>±1, 0</td><td>350 px/s</td></tr>
<tr><td>Verticale</td><td>0, ±1</td><td>350 px/s</td></tr>
<tr><td>Diagonale</td><td>±0,707, ±0,707</td><td>350 px/s (et non 495)</td></tr>
<tr><td>Immobile</td><td>0, 0</td><td>0</td></tr>
</tbody></table></div>
<p>La position <code>self.x</code>, <code>self.y</code> est le coin supérieur gauche du sprite. Le déplacement est appliqué après les collisions, puis la hitbox est recalée avec <code>round(self.x + 26)</code> et <code>round(self.y + 56)</code>.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Pas de limites de carte :</strong> <code>mapWidth</code> et <code>mapHeight</code> sont calculés mais jamais utilisés. Le joueur peut sortir de la carte et continuer à marcher dans le noir.</div></div>`,
            code: [{
              title: 'Calcul du mouvement',
              lang: 'python',
              source: 'if self.dx != 0 or self.dy != 0:\n    self.direction = self.directions[(self.dx, self.dy)]\n    self.currentAnimation = \'run\'\n    lenght = math.sqrt(self.dx**2 + self.dy**2)\n    self.dx /= lenght\n    self.dy /= lenght\n\nself.moveX = self.dx * self.speed * dt\nself.moveY = self.dy * self.speed * dt\nself.x += self.moveX\nself.y += self.moveY'
            }],
            links: ['player-update', 'mechanics-collisions', 'mechanics-scaling']
          },
          {
            id: 'mechanics-collisions',
            title: 'Collisions AABB',
            subtitle: 'Prédiction par axe et glissement le long des murs',
            icon: 'box',
            accent: 'red',
            tags: ['Collisions'],
            summary: 'Le joueur teste X puis Y séparément : si le déplacement entre en collision, il est annulé sur cet axe, ce qui permet de glisser.',
            body: `<p>Les collisions sont des <strong>AABB</strong> (<em>axis-aligned bounding boxes</em>) : des rectangles alignés sur les axes. Le principe est de tester le déplacement futur, axe par axe.</p>
<ol>
  <li>Copier la hitbox actuelle dans <code>predictedRect</code>.</li>
  <li>Ajouter le déplacement X arrondi.</li>
  <li>Si le rect prédit touche une collision, annuler <code>moveX</code>.</li>
  <li>Répéter pour Y.</li>
  <li>Appliquer les déplacements restants à <code>x</code> et <code>y</code>.</li>
</ol>
<p>Cette séparation produit le <strong>glissement</strong> : face à un mur vertical, X est bloqué mais Y continue, donc le personnage glisse le long du mur. C’est le comportement attendu dans un jeu top-down.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Pas de résolution de pénétration :</strong> si le joueur est déjà à l’intérieur d’un rectangle (téléportation, changement de carte), le test annule le mouvement mais ne le repousse pas. Il peut rester coincé.</div></div>`,
            code: [{
              title: 'Collision par axe',
              lang: 'python',
              source: 'predictedRect = self.rect.copy()\npredictedRect.x += round(self.moveX)\nfor rect in collisions:\n    if predictedRect.colliderect(rect):\n        self.moveX = 0\n        break\n\npredictedRect = self.rect.copy()\npredictedRect.y += round(self.moveY)\nfor rect in collisions:\n    if predictedRect.colliderect(rect):\n        self.moveY = 0\n        break\n\nself.x += self.moveX\nself.y += self.moveY'
            }],
            links: ['map-collisions', 'player-hitbox', 'mechanics-scaling', 'quality-bugs']
          },
          {
            id: 'mechanics-animation',
            title: 'Animation',
            subtitle: 'Trois états, huit directions, 10 images par seconde',
            icon: 'film',
            accent: 'violet',
            tags: ['Animation'],
            summary: 'L’état est choisi par priorité : run si déplacement, lantern_taking si immobile avec lanterne, sinon idle.',
            body: `<p>L’animation est une petite machine à états sans transition explicite. À chaque frame, <code>UpdatePlayer</code> réévalue l’état :</p>
<pre class="tree">si déplacement       → "run"
sinon si lanterne    → "lantern_taking"
sinon                → "idle"</pre>
<p>La direction est choisie en même temps que le déplacement, puis conservée quand le joueur s’arrête. Le compteur <code>animationCount</code> avance de <strong>10 par seconde</strong> et sert d’index de frame via <code>math.floor</code>.</p>
<div class="table-wrap"><table>
<thead><tr><th>État</th><th>Condition</th><th>Frames chargées</th><th>Boucle</th></tr></thead>
<tbody>
<tr><td><code>idle</code></td><td>Immobile, sans lanterne</td><td>8</td><td>Oui</td></tr>
<tr><td><code>run</code></td><td>Déplacement</td><td>8</td><td>Oui</td></tr>
<tr><td><code>lantern_taking</code></td><td>Immobile, lanterne tenue</td><td>8</td><td>Oui</td></tr>
</tbody></table></div>
<p>Il n’y a pas d’animation « one-shot » : <code>lantern_taking</code> boucle tant que le joueur reste immobile. Il n’y a pas non plus de transition entre idle et run, ni de vitesse d’animation dépendant de la vitesse de déplacement.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour une animation one-shot, stocker un booléen <code>isTakingLantern</code>, jouer les frames une fois, puis passer à un idle « avec lanterne ».</div></div>`,
            code: [{
              title: 'Sélection de l’état et de la frame',
              lang: 'python',
              source: 'if self.dx != 0 or self.dy != 0:\n    self.currentAnimation = \'run\'\nelif self.isHoldingLantern:\n    self.currentAnimation = \'lantern_taking\'\nelse:\n    self.currentAnimation = \'idle\'\n\nself.animationCount += 10 * dt\nself.sprite = self.playerAnimations.animationList[self.currentAnimation][\'Animations\'][self.direction][\'AnimationFrames\']\nif self.animationCount >= len(self.sprite):\n    self.animationCount = 0'
            }],
            links: ['animation-limits', 'player-directions', 'assets-animations']
          },
          {
            id: 'mechanics-camera',
            title: 'Caméra',
            subtitle: 'Offset lissé, zoom 1,4, cible décalée',
            icon: 'camera',
            accent: 'sky',
            tags: ['Caméra'],
            summary: 'La caméra suit le joueur avec un lerp de 10 % par frame et un zoom de 1,4 ; elle n’est pas bornée à la carte.',
            body: `<p>La caméra fonctionne en deux temps : <code>UpdateCamera</code> calcule l’offset cible et s’en rapproche, puis <code>Apply</code> transforme les positions monde en positions écran.</p>
<div class="table-wrap"><table>
<thead><tr><th>Paramètre</th><th>Valeur</th><th>Effet</th></tr></thead>
<tbody>
<tr><td><code>zoom</code></td><td>1,4</td><td>Agrandit la scène de 40 %.</td></tr>
<tr><td><code>smoothness</code></td><td>0,10</td><td>Rattrape 10 % de l’écart par frame.</td></tr>
<tr><td>Facteur de cible</td><td>2,2</td><td>Décale le joueur vers le haut-gauche.</td></tr>
<tr><td>Bornes</td><td>Aucune</td><td>Le noir apparaît aux bords de la carte.</td></tr>
<tr><td><code>dt</code></td><td>Non utilisé</td><td>Comportement dépendant du framerate.</td></tr>
</tbody></table></div>
<p>Le lissage exponentiel implicite est <code>offset += (target - offset) * 0.10</code>. Après N frames, l’écart restant est <code>0.9^N</code> : environ 35 % après 10 frames, 12 % après 20 frames, 1 % après 44 frames.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Le joueur n’est pas centré :</strong> avec le facteur 2,2 et un sprite de 84 px, son centre apparaît autour de 318 px au lieu de 400 px horizontalement. Pour centrer, il faut viser <code>target.x + spriteWidth/2 - width/(2*zoom)</code>.</div></div>`,
            code: [{
              title: 'Cible correctement centrée',
              lang: 'python',
              source: 'targetX = target.x + target.spriteWidth / 2 - self.width / (2 * self.zoom)\ntargetY = target.y + target.spriteHeight / 2 - self.height / (2 * self.zoom)\n\nself.offset.x += (targetX - self.offset.x) * 0.10\nself.offset.y += (targetY - self.offset.y) * 0.10'
            }],
            links: ['camera-update', 'camera-limits', 'mechanics-coordinate-spaces']
          },
          {
            id: 'mechanics-render-order',
            title: 'Ordre de rendu',
            subtitle: 'Carte, joueur, inventaire — sans tri en profondeur',
            icon: 'layers',
            accent: 'indigo',
            tags: ['Rendu'],
            summary: 'La carte est pré-rendue, le joueur est dessiné par-dessus, l’inventaire par-dessus tout. Les arbres ne peuvent pas passer devant le joueur.',
            body: `<p>L’ordre est fixe et global :</p>
<ol>
  <li><strong>Fond noir</strong> : <code>screen.fill((0,0,0))</code>.</li>
  <li><strong>Carte complète</strong> : tuiles, décals, ombres, nature — tout est déjà composé dans <code>mapSurface</code>.</li>
  <li><strong>Joueur</strong> : une seule frame, toujours au-dessus de la carte.</li>
  <li><strong>Inventaire</strong> : panneau fixe, toujours au-dessus du joueur.</li>
</ol>
<p>Ce choix est simple et rapide, mais il empêche de passer <em>derrière</em> un arbre. Dans un jeu top-down, on trie généralement les objets et le joueur par leur position Y (le bas du sprite), puis on les dessine dans cet ordre.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Conséquence visuelle :</strong> le personnage marche « sur » les arbres. Pour un prototype, c’est acceptable ; pour une forêt crédible, c’est le premier défaut que l’on remarque.</div></div>`,
            code: [{
              title: 'Principe du Y-sorting',
              lang: 'python',
              source: 'drawables = []\nfor obj in nature_objects:\n    drawables.append((obj.y, obj.image, obj.x, obj.y))\ndrawables.append((hero.rect.bottom, hero.image, hero.x, hero.y))\n\ndrawables.sort(key=lambda item: item[0])\nfor _, image, x, y in drawables:\n    screen.blit(image, camera.Apply((x, y)))'
            }],
            links: ['mechanics-depth-sorting', 'main-render', 'map-objects']
          },
          {
            id: 'mechanics-coordinate-spaces',
            title: 'Espaces de coordonnées',
            subtitle: 'Monde, carte native, carte ×3, écran',
            icon: 'compass',
            accent: 'sky',
            tags: ['Coordonnées', 'Maths'],
            summary: 'Le joueur, la carte native, la carte ×3 et l’écran n’utilisent pas le même espace : c’est la source de plusieurs bugs.',
            body: `<p>C’est le point le plus important pour comprendre les collisions et le rendu. Le projet manipule <strong>quatre espaces</strong> :</p>
<div class="table-wrap"><table>
<thead><tr><th>Espace</th><th>Unité</th><th>Exemple</th><th>Utilisé par</th></tr></thead>
<tbody>
<tr><td>Joueur</td><td>px non scalés</td><td><code>x = 100</code>, hitbox 32 × 18</td><td><code>Player</code></td></tr>
<tr><td>Carte native</td><td>px Tiled</td><td>768 × 512, tile 32</td><td><code>mapSurface</code></td></tr>
<tr><td>Carte ×3</td><td>px × <code>mapScaling</code></td><td>2304 × 1536</td><td>collisions, <code>scaledMap</code></td></tr>
<tr><td>Écran</td><td>px × zoom</td><td>800 × 600</td><td><code>Camera.Apply</code></td></tr>
</tbody></table></div>
<p>La conversion écran est : <code>screen = (world - offset) * zoom</code>. Pour la carte, le « monde » est déjà multiplié par 3 : <code>screen = (mapNative * 3 - offset) * zoom</code>. Pour le joueur : <code>screen = (player - offset) * zoom</code>.</p>
<p>Pour qu’un joueur à <code>x = 300</code> soit visuellement sur une tile native à <code>x = 100</code>, il faut <code>300 = 100 * 3</code>. C’est cohérent. Mais la hitbox du joueur reste 32 px, alors que la collision d’un tronc natif de 32 px devient 96 px.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Règle d’or :</strong> un facteur d’échelle doit s’appliquer à <em>toutes</em> les grandeurs du même espace — positions, tailles, vitesses, offsets. Ici, <code>mapScaling</code> s’applique à la carte et aux collisions, mais pas au joueur.</div></div>`,
            code: [{
              title: 'Les formules',
              lang: 'python',
              source: '# Écran\nsx = (wx - camera.offset.x) * camera.zoom\nsy = (wy - camera.offset.y) * camera.zoom\n\n# Carte : wx est déjà mapNative * mapScaling\nmap_screen_x = (map_native_x * mapScaling - camera.offset.x) * camera.zoom\n\n# Joueur\nplayer_screen_x = (player_x - camera.offset.x) * camera.zoom'
            }],
            links: ['mechanics-scaling', 'camera-apply', 'map-draw']
          },
          {
            id: 'mechanics-scaling',
            title: 'Le facteur mapScaling = 3',
            subtitle: 'Une carte agrandie, un joueur qui ne l’est pas',
            icon: 'expand',
            accent: 'orange',
            tags: ['Échelle', 'Bug'],
            summary: 'mapScaling agrandit la carte et les collisions ×3, mais ni le joueur, ni sa hitbox, ni sa vitesse. Les collisions sont trop larges.',
            body: `<p><code>mapScaling = 3</code> a été ajouté pour agrandir la carte de forêt, dont les tiles font 32 px. Sans ce facteur, une tile ferait 32 px à l’écran (44,8 avec le zoom), soit trois fois plus petite que le sprite de 84 px. Avec le facteur 3, une tile fait 96 px natifs (134 px à l’écran), ce qui est visuellement cohérent avec un personnage de 84 px.</p>
<p>Mais le facteur n’est appliqué qu’à deux endroits :</p>
<ul>
  <li><code>Map.DrawMap</code> : taille de la carte ×3.</li>
  <li><code>Map.__init__</code> : collisions ×3.</li>
</ul>
<p>Il n’est pas appliqué à <code>Player.x</code>, <code>Player.y</code>, <code>speed</code>, <code>spriteWidth</code> ou la hitbox. Résultat : les positions restent alignées, mais les <strong>tailles de collision</strong> sont trois fois trop grandes par rapport aux pieds du personnage.</p>
<div class="table-wrap"><table>
<thead><tr><th>Grandeur</th><th>×3 ?</th><th>Conséquence</th></tr></thead>
<tbody>
<tr><td>Position carte</td><td>Oui</td><td>La carte est 3× plus grande.</td></tr>
<tr><td>Taille de tuile</td><td>Oui</td><td>32 → 96 px natifs.</td></tr>
<tr><td>Collisions</td><td>Oui</td><td>32 → 96 px de large.</td></tr>
<tr><td>Position joueur</td><td>Non</td><td>Les positions restent alignées par coïncidence mathématique.</td></tr>
<tr><td>Vitesse joueur</td><td>Non</td><td>Le joueur paraît 3× plus lent par rapport à la carte.</td></tr>
<tr><td>Hitbox</td><td>Non</td><td>Les obstacles sont 3× plus larges que les pieds.</td></tr>
</tbody></table></div>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div><strong>Deux corrections possibles :</strong> (1) supprimer <code>mapScaling</code> et laisser la caméra gérer l’échelle ; (2) appliquer le facteur à toutes les grandeurs du joueur (position, vitesse, hitbox, offset). La première est plus simple et plus saine.</div></div>`,
            code: [{
              title: 'Option 1 — supprimer mapScaling',
              lang: 'python',
              source: '# map.py\nself.mapScaling = 1\n\n# DrawMap\nnewSize = (\n    int(self.mapSurface.get_width() * camera.zoom),\n    int(self.mapSurface.get_height() * camera.zoom)\n)\n\n# collisions\nrect = pygame.Rect(obj.x, obj.y, obj.width, obj.height)'
            }],
            links: ['mechanics-coordinate-spaces', 'map-collisions', 'player-hitbox', 'quality-bugs']
          },
          {
            id: 'mechanics-map-rendering',
            title: 'Rendu de la carte',
            subtitle: 'Pré-rendu, cache de zoom, blit unique',
            icon: 'map',
            accent: 'green',
            tags: ['Rendu', 'Performance'],
            summary: 'La carte est composée une fois dans mapSurface, puis agrandie seulement quand le zoom change et blittée en un appel.',
            body: `<p>Le rendu de la carte est optimisé pour un prototype :</p>
<ol>
  <li><strong>Composition unique</strong> : toutes les tuiles et tous les objets sont blittés dans <code>mapSurface</code> au chargement.</li>
  <li><strong>Cache de zoom</strong> : <code>scaledMap</code> n’est recalculé que si <code>camera.zoom</code> change.</li>
  <li><strong>Blit unique</strong> : une seule surface est envoyée à l’écran par frame.</li>
</ol>
<p>C’est beaucoup plus rapide que de parcourir les calques à chaque frame. Le coût est mémoire : <code>mapSurface</code> fait 768 × 512 × 4 ≈ 1,5 Mo, et <code>scaledMap</code> à zoom 1,4 × 3 fait 3225 × 2150 × 4 ≈ 27,7 Mo. Une seule carte reste acceptable ; plusieurs cartes en cache pourraient poser problème.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Pixel art :</strong> <code>pygame.transform.scale</code> utilise un redimensionnement nearest-neighbor, ce qui préserve les pixels nets. <code>smoothscale</code> donnerait un flou, rarement souhaité pour du pixel art.</div></div>`,
            code: [{
              title: 'Coût mémoire approximatif',
              lang: 'python',
              source: 'map_w, map_h = 768, 512\nzoom = 1.4\nscale = 3\n\nnative = map_w * map_h * 4\nscaled = int(map_w * zoom) * scale * int(map_h * zoom) * scale * 4\n\nprint(native / 1_000_000)   # ~1.57 Mo\nprint(scaled / 1_000_000)   # ~27.7 Mo'
            }],
            links: ['map-draw', 'mechanics-performance', 'mechanics-scaling']
          },
          {
            id: 'mechanics-depth-sorting',
            title: 'Tri en profondeur',
            subtitle: 'Ce qui manque pour passer derrière les arbres',
            icon: 'layers',
            accent: 'indigo',
            tags: ['Y-sorting', 'Rendu'],
            summary: 'Le joueur est toujours dessiné après la carte. Un vrai tri par bas de sprite permettrait de passer derrière les objets.',
            body: `<p>Dans un jeu top-down, la profondeur est simulée par l’ordre de dessin : un objet dont le bas est plus haut à l’écran doit être dessiné avant un objet dont le bas est plus bas. C’est le <strong>Y-sorting</strong>.</p>
<p>Le projet ne peut pas le faire directement, car les objets sont déjà fusionnés dans <code>mapSurface</code>. Pour implémenter le tri, il faut :</p>
<ol>
  <li>Ne pas blitter les objets de nature dans la surface de base.</li>
  <li>Conserver une liste d’objets avec leur image, leur position et leur <code>bottom</code>.</li>
  <li>Chaque frame, construire une liste <code>[objets..., joueur]</code>, la trier par <code>bottom</code>, puis dessiner.</li>
</ol>
<p>Les ombres et les décals peuvent rester dans la carte, car ils sont toujours au sol. Seuls les objets verticaux (arbres, buissons, rochers) doivent être triés.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Attention aux coordonnées :</strong> le <code>bottom</code> doit être dans le même espace que le joueur. Avec <code>mapScaling = 3</code>, il faut multiplier le bas des objets par 3, ou comparer des valeurs natives.</div></div>`,
            code: [{
              title: 'Tri par bas de sprite',
              lang: 'python',
              source: 'drawables = []\n\nfor obj in nature_objects:\n    drawables.append({\n        "bottom": obj.y,\n        "image": obj.image,\n        "x": obj.x - obj.image.get_width() / 2,\n        "y": obj.y - obj.image.get_height()\n    })\n\ndrawables.append({\n    "bottom": hero.y + hero.spriteHeight,\n    "image": hero.image,\n    "x": hero.x,\n    "y": hero.y\n})\n\ndrawables.sort(key=lambda d: d["bottom"])\nfor d in drawables:\n    screen.blit(d["image"], camera.Apply((d["x"], d["y"])))'
            }],
            links: ['mechanics-render-order', 'map-objects', 'roadmap-map']
          },
          {
            id: 'mechanics-inventory',
            title: 'Inventaire',
            subtitle: 'Un overlay, un booléen, aucune interaction',
            icon: 'box',
            accent: 'rose',
            tags: ['Interface'],
            summary: 'L’inventaire est une image fixe dessinée après le joueur quand isOpenned est vrai. Le jeu continue en arrière-plan.',
            body: `<p>L’inventaire est une interface <strong>non modale</strong> : le panneau s’affiche, mais la boucle continue et le joueur peut se déplacer. La seule restriction est que <kbd>F</kbd> est ignoré quand l’inventaire est ouvert.</p>
<div class="table-wrap"><table>
<thead><tr><th>Aspect</th><th>Implémentation</th></tr></thead>
<tbody>
<tr><td>Ouverture</td><td><kbd>E</kbd> → <code>isOpenned = not isOpenned</code></td></tr>
<tr><td>Rendu</td><td><code>screen.blit(imageScaled, (150, 220))</code></td></tr>
<tr><td>Position</td><td>Fixe, en coordonnées écran.</td></tr>
<tr><td>Pause</td><td>Aucune.</td></tr>
<tr><td>Slots</td><td>Aucun.</td></tr>
<tr><td>Fermeture</td><td><kbd>E</kbd> uniquement.</td></tr>
</tbody></table></div>
<p>Pour un inventaire complet, il faudrait : une grille de slots, une structure d’objets, un état de survol, la gestion de la souris, et idéalement une pause ou un ralentissement du jeu.</p>`,
            code: [{
              title: 'Bascule actuelle',
              lang: 'python',
              source: 'if event.key == pygame.K_e:\n    inventory.isOpenned = not inventory.isOpenned\n\n# Rendu\nif inventory.isOpenned:\n    inventory.DrawInventory(screen)'
            }],
            links: ['modules-inventory', 'inventory-limits', 'roadmap-inventory']
          },
          {
            id: 'mechanics-lantern',
            title: 'Lanterne',
            subtitle: 'Un booléen, une animation, pas de lumière',
            icon: 'flame',
            accent: 'gold',
            tags: ['Lanterne'],
            summary: 'La lanterne est un état booléen qui change l’animation idle. Aucun halo, aucune obscurité, aucune ressource.',
            body: `<p>La mécanique de lanterne est embryonnaire :</p>
<ul>
  <li><kbd>F</kbd> passe <code>isHoldingLantern</code> à <code>True</code> si l’inventaire est fermé.</li>
  <li>Quand le joueur est immobile, l’animation devient <code>lantern_taking</code>.</li>
  <li>Quand il se déplace, l’animation redevient <code>run</code>.</li>
  <li>Aucune lumière n’est dessinée.</li>
</ul>
<p>Il n’y a pas de distinction entre « ramasser la lanterne » et « tenir la lanterne ». L’animation de prise boucle à l’infini, ce qui donne l’impression que le personnage manipule la lanterne en permanence.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Un état complet serait : <code>hasLantern</code>, <code>isLit</code>, <code>oil</code>, <code>isTaking</code>. La touche <kbd>F</kbd> allumerait / éteindrait, et la prise jouerait l’animation une seule fois.</div></div>`,
            code: [{
              title: 'État minimal proposé',
              lang: 'python',
              source: 'class Lantern:\n    def __init__(self):\n        self.hasLantern = False\n        self.isLit = False\n        self.oil = 100.0\n        self.isTaking = False\n\n    def toggle(self):\n        if self.hasLantern:\n            self.isLit = not self.isLit'
            }],
            links: ['modules-lantern', 'lantern-current', 'roadmap-lantern']
          },
          {
            id: 'mechanics-frame-timing',
            title: 'Temps & framerate',
            subtitle: 'dt, 60 FPS, animation à 10 FPS, caméra par frame',
            icon: 'clock',
            accent: 'teal',
            tags: ['Temps'],
            summary: 'Le jeu vise 60 FPS. Le déplacement et l’animation utilisent dt, mais la caméra non : son comportement dépend du framerate.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Système</th><th>Dépend de dt ?</th><th>Fréquence</th></tr></thead>
<tbody>
<tr><td>Boucle</td><td><code>tick(60)</code></td><td>60 FPS max</td></tr>
<tr><td>Déplacement</td><td>Oui</td><td>350 px/s</td></tr>
<tr><td>Animation</td><td>Oui</td><td>10 frames/s</td></tr>
<tr><td>Caméra</td><td>Non</td><td>10 % par frame</td></tr>
<tr><td>Collisions</td><td>Indirectement</td><td>Par frame</td></tr>
</tbody></table></div>
<p>À 60 FPS, <code>dt ≈ 0,0167</code>. Le déplacement par frame est d’environ <code>350 × 0,0167 = 5,8 px</code>. L’animation avance de <code>10 × 0,0167 = 0,167</code> frame par frame, soit une nouvelle frame toutes les 6 frames d’affichage.</p>
<p>Si le jeu tourne à 30 FPS, le déplacement par frame double (11,7 px) mais la vitesse reste correcte ; l’animation reste à 10 FPS ; la caméra se rapproche deux fois moins vite par seconde.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Risque de tunneling :</strong> avec un <code>dt</code> élevé (freeze, débogage), le déplacement par frame peut dépasser l’épaisseur d’un mur et le joueur le traverse. Un clamp de <code>dt</code> et des collisions en continu corrigeraient cela.</div></div>`,
            code: [{
              title: 'Clamp de dt',
              lang: 'python',
              source: 'dt = min(clock.tick(60) / 1000, 0.05)\n\n# 0.05 s = 20 FPS minimum simulé.\n# Au-delà, le jeu ralentit plutôt que de téléporter.'
            }],
            links: ['settings-clock', 'mechanics-game-loop', 'quality-performance']
          },
          {
            id: 'mechanics-performance',
            title: 'Performance',
            subtitle: 'Ce qui coûte cher et ce qui peut attendre',
            icon: 'rocket',
            accent: 'lime',
            tags: ['Performance'],
            summary: 'Le pré-rendu de la carte est efficace ; le redimensionnement du joueur à chaque frame et la double boucle de debug sont les principaux coûts évitables.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Opération</th><th>Coût</th><th>Fréquence</th><th>Optimisation</th></tr></thead>
<tbody>
<tr><td>Composition de la carte</td><td>Élevé</td><td>Une fois</td><td>Déjà pré-rendue.</td></tr>
<tr><td>Redimensionnement de la carte</td><td>Très élevé</td><td>Au changement de zoom</td><td>Cache déjà en place.</td></tr>
<tr><td>Redimensionnement du joueur</td><td>Moyen</td><td>60 fois/s</td><td>Cache par frame et par zoom.</td></tr>
<tr><td>Collisions</td><td>Faible</td><td>60 fois/s</td><td><code>collidelist</code> ou grille spatiale.</td></tr>
<tr><td><code>DrawCollisions</code></td><td>N²</td><td>Debug</td><td>Supprimer la double boucle.</td></tr>
<tr><td>Création de <code>Vector2</code></td><td>Faible</td><td>Plusieurs fois/frame</td><td>Réutiliser des vecteurs.</td></tr>
</tbody></table></div>
<p>Pour un prototype à 800 × 600, le coût reste largement acceptable. Les optimisations deviennent importantes si la carte grandit, si le nombre d’objets augmente ou si le jeu tourne sur une machine modeste.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Mesurez avant d’optimiser : <code>pygame.time.get_ticks()</code> autour des sections, ou le profileur <code>cProfile</code>. Le goulot est souvent le redimensionnement, pas les collisions.</div></div>`,
            code: [{
              title: 'Cache de frames redimensionnées',
              lang: 'python',
              source: 'self.scaledFrames = {}\n\ndef get_scaled(self, frame_index, zoom):\n    key = (frame_index, round(zoom, 2))\n    if key not in self.scaledFrames:\n        frame = self.sprite[frame_index]\n        size = (int(frame.get_width() * zoom), int(frame.get_height() * zoom))\n        self.scaledFrames[key] = pygame.transform.scale(frame, size)\n    return self.scaledFrames[key]'
            }],
            links: ['mechanics-map-rendering', 'map-debug', 'quality-performance']
          }
        ]
      },

      /* ============================================================
         BRANCHE 5 — ASSETS
         ============================================================ */
      {
        id: 'assets',
        title: 'Assets',
        subtitle: 'Sprites, cartes Tiled, tilesets, aperçus et licences',
        icon: 'image',
        accent: 'amber',
        tags: ['Graphismes', 'Ressources'],
        summary: 'Tous les fichiers graphiques : 24 feuilles de sprites, 3 cartes Tiled, 4 tilesets, 3 images d’inventaire et une série d’aperçus.',
        body: `<p>Les assets sont organisés par type : <code>animations/</code>, <code>inventory/</code> et <code>maps/</code>. Le projet ne contient ni audio, ni police, ni shader. Toute la direction artistique repose sur du pixel art 2D.</p>
<div class="table-wrap"><table>
<thead><tr><th>Famille</th><th>Fichiers</th><th>Poids approximatif</th><th>Utilisation</th></tr></thead>
<tbody>
<tr><td>Animations</td><td>24 PNG</td><td>~130 Ko</td><td>Joueur : idle, run, lantern_taking.</td></tr>
<tr><td>Inventaire</td><td>3 PNG</td><td>~170 Ko</td><td>Un seul est utilisé.</td></tr>
<tr><td>Cartes Tiled</td><td>3 TMX</td><td>~33 Ko</td><td>Une seule est chargée.</td></tr>
<tr><td>Tilesets</td><td>4 TSX + 4 PNG</td><td>~3,4 Mo</td><td>Forêt actuelle + ancienne carte.</td></tr>
<tr><td>Aperçus</td><td>12 PNG</td><td>~750 Ko</td><td>Documentation et cartes mentales.</td></tr>
</tbody></table></div>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Licences :</strong> les deux packs graphiques ont des licences restrictives. Le pack forestier interdit la redistribution des fichiers et l’entraînement d’IA ; le pack Harvest est non commercial. Lisez la fiche <strong>Licences</strong> avant de publier le dépôt.</div></div>`,
        children: [
          {
            id: 'assets-tree',
            title: 'Arborescence des assets',
            subtitle: 'Tout le dossier assets/, fichier par fichier',
            icon: 'folder',
            accent: 'amber',
            tags: ['Arborescence'],
            summary: 'Animations par direction, images d’inventaire, trois cartes, quatre tilesets et un dossier de zone de test.',
            body: `<pre class="tree">assets/
├─ animations/
│  ├─ idle/
│  │  ├─ east/east.png                 420 × 168
│  │  ├─ north/north.png               420 × 168
│  │  ├─ north_east/north_east.png     420 × 168
│  │  ├─ north_west/north_west.png     420 × 168
│  │  ├─ south/south.png               420 × 168
│  │  ├─ south_east/south_east.png     420 × 168
│  │  ├─ south_west/south_west.png     420 × 168
│  │  └─ west/west.png                 420 × 168
│  ├─ run/                             mêmes 8 directions, 420 × 168
│  └─ lantern_taking/                  8 directions, 420 × 336
│     └─ chaque dossier contient north.png (13 978 octets)
├─ inventory/
│  ├─ inventoryExample.png             497 × 502, utilisé
│  ├─ inventorySheet.png               551 × 215, non utilisé
│  └─ slot_hovered.png                 507 × 492, non utilisé
└─ maps/
   ├─ map.tmx                          30 × 20, tuiles 16 px
   ├─ map_test.tmx                     30 × 20, tuiles 256 px
   ├─ all-types.tsx / .png             48 tuiles de 256 px
   └─ placeholder_test_zone/
      ├─ forest_path_map.tmx           24 × 16, tuiles 32 px
      ├─ ground_fills.tsx / .png       4 tuiles de 32 px
      ├─ ground_edges.tsx / .png       24 tuiles de 32 px
      ├─ nature.tsx                    12 objets
      ├─ nature_shadowed.tsx           8 objets avec ombre
      ├─ nature/                       8 PNG
      ├─ nature_shadowed/              8 PNG
      ├─ previews/                     2 aperçus de la carte
      ├─ README.txt
      └─ LICENSE.txt</pre>
<p>Les noms de dossiers de direction sont <strong>identiques</strong> dans les trois animations. C’est cette convention qui permet à <code>Animation</code> de construire la structure sans configuration.</p>`,
            links: ['assets-animations', 'assets-maps', 'org-tree']
          },
          {
            id: 'assets-animations',
            title: 'Animations du joueur',
            subtitle: '3 animations × 8 directions = 24 feuilles',
            icon: 'film',
            accent: 'violet',
            tags: ['Animations'],
            summary: 'Chaque animation possède huit dossiers de direction, chacun avec une feuille de sprites de 5 colonnes.',
            body: `<p>Le joueur dispose de trois animations :</p>
<div class="table-wrap"><table>
<thead><tr><th>Animation</th><th>Feuille</th><th>Frames</th><th>Chargées</th><th>Utilisée quand</th></tr></thead>
<tbody>
<tr><td><code>idle</code></td><td>420 × 168</td><td>10 (2 vides)</td><td>8</td><td>Immobile, sans lanterne.</td></tr>
<tr><td><code>run</code></td><td>420 × 168</td><td>10 (2 vides)</td><td>8</td><td>Déplacement.</td></tr>
<tr><td><code>lantern_taking</code></td><td>420 × 336</td><td>20 (3 vides)</td><td>8</td><td>Immobile, lanterne tenue.</td></tr>
</tbody></table></div>
<p>Les huit directions sont : <code>east</code>, <code>north</code>, <code>north_east</code>, <code>north_west</code>, <code>south</code>, <code>south_east</code>, <code>south_west</code>, <code>west</code>. La table du joueur leur associe les index 0 à 7 dans cet ordre alphabétique.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Poids :</strong> les feuilles idle/run pèsent entre 4 et 6,5 Ko ; la feuille de lanterne pèse 13,9 Ko. Les 24 fichiers totalisent environ 130 Ko, ce qui est très léger.</div></div>`,
            assets: [
              { src: 'previews/player_idle_east.png', caption: 'idle — direction est, frame 0.' },
              { src: 'previews/player_run_east.png', caption: 'run — direction est, frame 0.' },
              { src: 'previews/player_lantern_south.png', caption: 'lantern_taking — rendu avec lanterne (frame 12).' }
            ],
            links: ['assets-idle', 'assets-run', 'assets-lantern', 'player-directions']
          },
          {
            id: 'assets-idle',
            title: 'Animation idle',
            subtitle: '8 frames utiles, 2 frames vides, 10 FPS',
            icon: 'user',
            accent: 'teal',
            tags: ['Idle'],
            summary: 'Les huit feuilles idle font 420 × 168. Les frames 0-7 sont utiles, les frames 8-9 sont vides.',
            body: `<p>L’animation idle est une respiration légère. Les huit directions sont fournies, ce qui permet au personnage de rester orienté après un déplacement. La planche de contact ci-dessous montre les 10 cellules : les deux dernières sont transparentes.</p>
<div class="table-wrap"><table>
<thead><tr><th>Cellule</th><th>Contenu</th><th>Chargée</th></tr></thead>
<tbody>
<tr><td>0-7</td><td>Respiration, léger balancement</td><td>Oui</td></tr>
<tr><td>8-9</td><td>Vides</td><td>Non (tronquées)</td></tr>
</tbody></table></div>
<p>À 10 FPS, une boucle de 8 frames dure <strong>0,8 seconde</strong>. C’est un rythme lent, adapté à une respiration.</p>`,
            assets: [
              { src: 'previews/idle_frames.png', caption: 'Les 10 cellules de idle/east — les frames 08 et 09 sont vides.', wide: true },
              { src: 'previews/player_idle_east.png', caption: 'Frame 0 rendue à l’échelle du jeu.' }
            ],
            links: ['assets-animations', 'mechanics-animation']
          },
          {
            id: 'assets-run',
            title: 'Animation run',
            subtitle: '8 frames utiles, cycle de course, 10 FPS',
            icon: 'play',
            accent: 'orange',
            tags: ['Run'],
            summary: 'Les huit feuilles run font 420 × 168. Les frames 0-7 forment le cycle de course, les frames 8-9 sont vides.',
            body: `<p>Le cycle de course alterne les appuis et les phases aériennes. Comme pour idle, les deux dernières cellules sont vides et <code>frameNumber=8</code> charge exactement les frames utiles.</p>
<p>La vitesse d’animation est fixe (10 FPS), indépendante de la vitesse de déplacement. Un personnage qui marche et un personnage qui court à 350 px/s utilisent le même rythme.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour synchroniser l’animation et le mouvement : <code>animationCount += speed / 35 * dt</code>, ou choisir une animation « walk » distincte.</div></div>`,
            assets: [
              { src: 'previews/run_frames.png', caption: 'Les 10 cellules de run/east — cycle de course, frames 08-09 vides.', wide: true },
              { src: 'previews/player_run_east.png', caption: 'Frame 0 rendue à l’échelle du jeu.' }
            ],
            links: ['assets-animations', 'mechanics-animation']
          },
          {
            id: 'assets-lantern',
            title: 'Animation lantern_taking',
            subtitle: '20 frames, lanterne aux frames 9-16, 8 directions identiques',
            icon: 'flame',
            accent: 'gold',
            tags: ['Lanterne', 'Bug'],
            summary: 'La feuille fait 420 × 336. Les frames 0-8 sont sans lanterne, 9-16 avec lanterne, 17-19 vides. Les 8 dossiers contiennent la même image north.png.',
            body: `<p>C’est l’asset le plus problématique du projet. La planche de contact montre clairement quatre phases :</p>
<div class="table-wrap"><table>
<thead><tr><th>Frames</th><th>Contenu</th><th>Chargées par frameNumber=8</th></tr></thead>
<tbody>
<tr><td>00-08</td><td>Personnage sans lanterne, mouvement d’approche</td><td>00-07 seulement</td></tr>
<tr><td>09</td><td>Petite lanterne qui apparaît</td><td>Non</td></tr>
<tr><td>10-16</td><td>Lanterne tenue, halo cyan</td><td>Non</td></tr>
<tr><td>17-19</td><td>Vides</td><td>Non</td></tr>
</tbody></table></div>
<p>Deux problèmes se cumulent :</p>
<ol>
  <li><strong>Troncature :</strong> <code>frameNumber=8</code> ne charge que les frames 00-07, donc <em>aucune</em> frame avec lanterne.</li>
  <li><strong>Directions identiques :</strong> les huit dossiers contiennent le même fichier <code>north.png</code> (13 978 octets). Le personnage regarde donc toujours vers le nord pendant l’animation, quelle que soit sa direction.</li>
</ol>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Conséquence en jeu :</strong> appuyer sur <kbd>F</kbd> ne change visuellement presque rien. L’animation joue les frames 00-07, qui montrent le personnage sans lanterne. La lanterne n’est visible que dans les aperçus générés hors jeu.</div></div>
<p>Pour corriger : charger 17 frames, jouer l’animation en one-shot, puis passer à un idle « lanterne allumée ». Il faudra aussi produire les sept autres directions ou accepter une orientation fixe.</p>`,
            assets: [
              { src: 'previews/lantern_frames.png', caption: 'Les 20 cellules de lantern_taking/north — lanterne visible de 09 à 16.', wide: true },
              { src: 'previews/player_lantern_south.png', caption: 'Frame 12 avec lanterne et halo cyan.' }
            ],
            links: ['animation-limits', 'lantern-current', 'roadmap-lantern']
          },
          {
            id: 'assets-spritesheet-anatomy',
            title: 'Anatomie d’une feuille',
            subtitle: '5 colonnes, 84 px, lecture row-major',
            icon: 'scissors',
            accent: 'lime',
            tags: ['Sprites', 'Grille'],
            summary: 'Chaque feuille est une grille de 5 colonnes de 84 px. L’index de frame se lit de gauche à droite puis de haut en bas.',
            body: `<p>Les feuilles suivent toutes le même format : <strong>5 colonnes</strong> de 84 px. La hauteur varie : 2 lignes pour idle/run (10 cellules), 4 lignes pour lantern_taking (20 cellules).</p>
<pre class="tree">index = ligne * 5 + colonne

+-----+-----+-----+-----+-----+
|  0  |  1  |  2  |  3  |  4  |
+-----+-----+-----+-----+-----+
|  5  |  6  |  7  |  8  |  9  |
+-----+-----+-----+-----+-----+
| 10  | 11  | 12  | 13  | 14  |   (lantern seulement)
+-----+-----+-----+-----+-----+
| 15  | 16  | 17  | 18  | 19  |
+-----+-----+-----+-----+-----+</pre>
<p><code>SpriteSheetCutter</code> parcourt <code>y</code> puis <code>x</code>, ce qui produit exactement cet ordre. La découpe ne tient compte ni des marges, ni du padding, ni d’un nombre de colonnes variable.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Pourquoi 5 colonnes ?</strong> 420 / 84 = 5. La largeur de la feuille impose le nombre de colonnes ; le code ne le lit pas explicitement.</div></div>`,
            assets: [
              { src: 'previews/idle_frames.png', caption: 'Grille 5 × 2 de idle/east.', wide: true },
              { src: 'previews/lantern_frames.png', caption: 'Grille 5 × 4 de lantern_taking/north.', wide: true }
            ],
            links: ['spritesheet-geometry', 'spritesheet-limits']
          },
          {
            id: 'assets-inventory',
            title: 'Images d’inventaire',
            subtitle: 'Un panneau utilisé, deux variantes inutilisées',
            icon: 'box',
            accent: 'rose',
            tags: ['Inventaire', 'UI'],
            summary: 'inventoryExample.png (497 × 502) est le panneau du jeu ; inventorySheet.png et slot_hovered.png ne sont pas chargés.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Fichier</th><th>Taille</th><th>Utilisation</th><th>Rôle probable</th></tr></thead>
<tbody>
<tr><td><code>inventoryExample.png</code></td><td>497 × 502</td><td>Chargé, réduit à 30 %</td><td>Panneau complet 4 × 4.</td></tr>
<tr><td><code>inventorySheet.png</code></td><td>551 × 215</td><td>Non chargé</td><td>Variantes de panneaux / états.</td></tr>
<tr><td><code>slot_hovered.png</code></td><td>507 × 492</td><td>Non chargé</td><td>Slot survolé, pour une future grille interactive.</td></tr>
</tbody></table></div>
<p>Le panneau du jeu est dessiné à <strong>149 × 151 px</strong> à partir de 497 × 502. Les paramètres <code>slotWidth</code> et <code>slotHeight</code> valent 125,5 dans <code>main.py</code>, mais ne sont jamais utilisés : ils devaient servir à calculer la grille de slots.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour une grille 4 × 4 dans un panneau de 149 px, chaque slot ferait environ 37 px, et non 125,5. Les valeurs de <code>main.py</code> correspondent probablement à l’image non réduite.</div></div>`,
            assets: [
              { src: 'previews/inventory_example.png', caption: 'inventoryExample.png — panneau utilisé par le jeu.' },
              { src: 'previews/inventory_sheet.png', caption: 'inventorySheet.png — variantes non utilisées.' },
              { src: 'previews/slot_hovered.png', caption: 'slot_hovered.png — état de survol non utilisé.', wide: true }
            ],
            links: ['modules-inventory', 'inventory-limits', 'roadmap-inventory']
          },
          {
            id: 'assets-maps',
            title: 'Les trois cartes Tiled',
            subtitle: 'map.tmx, map_test.tmx et forest_path_map.tmx',
            icon: 'map',
            accent: 'green',
            tags: ['Cartes', 'Tiled'],
            summary: 'Trois cartes coexistent : l’ancienne forêt Harvest, une carte de test 256 px et la forêt actuelle 32 px.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Carte</th><th>Grille</th><th>Tuiles</th><th>Calques</th><th>Collisions</th><th>Statut</th></tr></thead>
<tbody>
<tr><td><code>map.tmx</code></td><td>30 × 20</td><td>16 px</td><td>7 tile layers + collisions</td><td>26 objets</td><td>Ancienne carte.</td></tr>
<tr><td><code>map_test.tmx</code></td><td>30 × 20</td><td>256 px</td><td>1 tile layer + Collisions</td><td>4 objets</td><td>Test, ne charge pas (casse).</td></tr>
<tr><td><code>forest_path_map.tmx</code></td><td>24 × 16</td><td>32 px</td><td>2 tile layers + 4 object groups</td><td>0 objet</td><td>Carte actuelle.</td></tr>
</tbody></table></div>
<p>Les trois cartes utilisent des tilesets différents : Harvest Summer (externe), all-types (local) et Forest Ground Lite (externe via Downloads).</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>map_test.tmx ne peut pas être chargée</strong> par le code actuel : son calque s’appelle <code>Collisions</code> (majuscule) alors que <code>Map</code> cherche <code>collisions</code>. Cela lève <code>ValueError: Layer "collisions" not found</code>.</div></div>`,
            assets: [
              { src: 'previews/forest_preview.png', caption: 'forest_path_map.tmx — aperçu complet de la carte actuelle.', wide: true },
              { src: 'previews/game_render_forest.png', caption: 'Rendu du jeu avec la carte forestière.' },
              { src: 'previews/game_render_old.png', caption: 'Rendu de l’ancienne carte Harvest.' }
            ],
            links: ['assets-forest-map', 'assets-tilesets', 'map-init']
          },
          {
            id: 'assets-forest-map',
            title: 'forest_path_map.tmx',
            subtitle: '24 × 16 tiles de 32 px, 174 objets, 0 collision',
            icon: 'map',
            accent: 'lime',
            tags: ['Forêt', 'Carte actuelle'],
            summary: 'La carte actuelle fait 768 × 512 px natifs, contient 82 décals, 46 ombres, 46 objets de nature et aucun collisionneur.',
            body: `<p>C’est la carte chargée par <code>main.py</code>. Elle est composée de six calques :</p>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Calque</th><th>Type</th><th>Objets</th><th>Contenu</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>Grass (base)</code></td><td>Tuiles</td><td>—</td><td>Sol herbeux, motif 2 × 2 répété.</td></tr>
<tr><td>2</td><td><code>Dirt</code></td><td>Tuiles</td><td>—</td><td>Chemin de terre en diagonale.</td></tr>
<tr><td>3</td><td><code>Decals</code></td><td>Objets</td><td>82</td><td>Fleurs, touffes d’herbe, cailloux.</td></tr>
<tr><td>4</td><td><code>Shadows</code></td><td>Objets</td><td>46</td><td>Ombres d’arbres et de buissons.</td></tr>
<tr><td>5</td><td><code>Nature</code></td><td>Objets</td><td>46</td><td>Pins, chênes, buissons, rochers.</td></tr>
<tr><td>6</td><td><code>collisions</code></td><td>Objets</td><td>0</td><td>Vide.</td></tr>
</tbody></table></div>
<p>La carte native fait <strong>768 × 512 px</strong>. Avec <code>mapScaling = 3</code> et le zoom 1,4, elle est affichée à environ <strong>3225 × 2150 px</strong>, soit quatre fois la largeur de la fenêtre.</p>
<p>Les objets de nature et leurs ombres sont appariés : 46 objets et 46 ombres. Les ombres sont dessinées avant la nature, ce qui les place sous les arbres. Les décals sont dessinés avant les ombres, donc au sol.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Collisions vides :</strong> le calque <code>collisions</code> existe mais ne contient aucun objet. Le joueur peut traverser tous les arbres et sortir de la carte. C’est le point bloquant le plus visible du prototype.</div></div>`,
            assets: [
              { src: 'previews/forest_preview.png', caption: 'Aperçu complet : chemin de terre, pins, chênes, buissons et décals.', wide: true },
              { src: 'previews/nature_sample.png', caption: 'Échantillon des pièces de nature et de leurs ombres.' },
              { src: 'previews/ground_edges.png', caption: 'Bords de terre du tileset ground_edges.' },
              { src: 'previews/ground_fills.png', caption: 'Remplissages de sol du tileset ground_fills.' }
            ],
            links: ['map-objects', 'mechanics-scaling', 'assets-licenses']
          },
          {
            id: 'assets-tilesets',
            title: 'Tilesets',
            subtitle: 'ground_fills, ground_edges, nature, nature_shadowed, all-types',
            icon: 'layers',
            accent: 'teal',
            tags: ['Tilesets', 'Tiled'],
            summary: 'Quatre tilesets pour la forêt actuelle, plus all-types pour l’ancienne carte de test.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Tileset</th><th>Tuiles</th><th>Taille de tuile</th><th>Image</th><th>Usage</th></tr></thead>
<tbody>
<tr><td><code>ground_fills.tsx</code></td><td>4</td><td>32 × 32</td><td>64 × 64</td><td>Remplissage d’herbe.</td></tr>
<tr><td><code>ground_edges.tsx</code></td><td>24</td><td>32 × 32</td><td>256 × 96</td><td>Bords de terre, wangset.</td></tr>
<tr><td><code>nature.tsx</code></td><td>12</td><td>134 × 100</td><td>images séparées</td><td>Arbres, buissons, rochers.</td></tr>
<tr><td><code>nature_shadowed.tsx</code></td><td>8</td><td>136 × 109</td><td>images séparées</td><td>Mêmes pièces avec ombre intégrée.</td></tr>
<tr><td><code>all-types.tsx</code></td><td>48</td><td>256 × 256</td><td>2048 × 1536</td><td>Ancienne carte de test.</td></tr>
</tbody></table></div>
<p><code>nature.tsx</code> et <code>nature_shadowed.tsx</code> utilisent <code>objectalignment="bottom"</code> : l’ancre de l’objet est en bas. C’est ce qui justifie l’alignement bas-centre dans <code>map.py</code>.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Wangset :</strong> <code>ground_edges.tsx</code> définit un wangset « Dirt edge » de 18 tuiles, utilisé par Tiled pour raccorder automatiquement le chemin de terre à l’herbe.</div></div>`,
            assets: [
              { src: 'previews/ground_fills.png', caption: 'ground_fills — 4 variantes de sol.' },
              { src: 'previews/ground_edges.png', caption: 'ground_edges — bords et coins de terre.' },
              { src: 'previews/nature_sample.png', caption: 'nature — arbres, buissons et rochers.', wide: true }
            ],
            links: ['assets-forest-map', 'assets-paths']
          },
          {
            id: 'assets-style',
            title: 'Direction artistique',
            subtitle: 'Pixel art 32 px, forêt tempérée, ombres douces',
            icon: 'sparkles',
            accent: 'green',
            tags: ['Style', 'Palette'],
            summary: 'Une forêt de pixel art avec herbe verte, chemin ocre, ombres bleu-gris et une lanterne cyan.',
            body: `<p>Le style est cohérent : pixel art 32 px, contours nets, palette naturelle et ombres portées douces. Les arbres ont un feuillage en clusters, les buissons sont arrondis, le chemin serpente en diagonale.</p>
<div class="table-wrap"><table>
<thead><tr><th>Élément</th><th>Couleurs dominantes</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td>Herbe</td><td>Verts clairs et moyens</td><td>Sol de base, motif répété.</td></tr>
<tr><td>Terre</td><td>Ocre, brun clair, beige</td><td>Chemin, contraste chaud.</td></tr>
<tr><td>Arbres</td><td>Vert profond, brun</td><td>Masse visuelle, profondeur.</td></tr>
<tr><td>Ombres</td><td>Bleu-gris translucide</td><td>Ancrage au sol.</td></tr>
<tr><td>Lanterne</td><td>Cyan, blanc</td><td>Point focal lumineux.</td></tr>
<tr><td>Personnage</td><td>Orange, bleu nuit, blanc</td><td>Contraste avec la forêt.</td></tr>
</tbody></table></div>
<p>Le personnage a des cheveux orange et une tenue bleu nuit, ce qui le distingue bien du fond vert. La lanterne cyan est le seul élément très saturé, ce qui la rend lisible même en petit.</p>`,
            assets: [
              { src: 'previews/nature_sample.png', caption: 'Palette et silhouettes des éléments de nature.', wide: true },
              { src: 'previews/player_idle_east.png', caption: 'Personnage : cheveux orange, tenue bleu nuit.' }
            ],
            links: ['assets-forest-map', 'overview-genre']
          },
          {
            id: 'assets-previews',
            title: 'Galerie d’aperçus',
            subtitle: 'Les images générées pour cette carte',
            icon: 'eye',
            accent: 'indigo',
            tags: ['Aperçus', 'Documentation'],
            summary: 'Douze aperçus couvrent la carte, le joueur, l’inventaire, les tilesets et les planches de frames.',
            body: `<p>Le dossier <code>mindmap/previews/</code> contient des images dérivées des assets, utilisées pour illustrer cette carte. Elles ne sont pas chargées par le jeu.</p>
<div class="table-wrap"><table>
<thead><tr><th>Fichier</th><th>Contenu</th></tr></thead>
<tbody>
<tr><td><code>forest_preview.png</code></td><td>Carte forestière complète.</td></tr>
<tr><td><code>game_render_forest.png</code></td><td>Rendu du jeu avec la forêt.</td></tr>
<tr><td><code>game_render_old.png</code></td><td>Rendu de l’ancienne carte Harvest.</td></tr>
<tr><td><code>player_idle_east.png</code></td><td>Frame idle est.</td></tr>
<tr><td><code>player_run_east.png</code></td><td>Frame run est.</td></tr>
<tr><td><code>player_lantern_south.png</code></td><td>Frame lantern_taking avec halo.</td></tr>
<tr><td><code>idle_frames.png</code></td><td>Planche des 10 cellules idle.</td></tr>
<tr><td><code>run_frames.png</code></td><td>Planche des 10 cellules run.</td></tr>
<tr><td><code>lantern_frames.png</code></td><td>Planche des 20 cellules lantern.</td></tr>
<tr><td><code>inventory_example.png</code></td><td>Panneau d’inventaire utilisé.</td></tr>
<tr><td><code>inventory_sheet.png</code></td><td>Feuille de variantes.</td></tr>
<tr><td><code>slot_hovered.png</code></td><td>Slot survolé.</td></tr>
</tbody></table></div>`,
            assets: [
              { src: 'previews/forest_preview.png', caption: 'forest_preview.png', wide: true },
              { src: 'previews/game_render_forest.png', caption: 'game_render_forest.png' },
              { src: 'previews/game_render_old.png', caption: 'game_render_old.png' },
              { src: 'previews/nature_sample.png', caption: 'nature_sample.png', wide: true }
            ],
            links: ['assets-maps', 'assets-inventory']
          },
          {
            id: 'assets-paths',
            title: 'Chemins & dépendances externes',
            subtitle: 'Deux cartes dépendent de dossiers hors du projet',
            icon: 'link',
            accent: 'red',
            tags: ['Chemins', 'Portabilité'],
            summary: 'map.tmx dépend du pack Harvest sur le Bureau ; forest_path_map.tmx dépend de Downloads/assets_map_placeholder.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Carte</th><th>Référence</th><th>Dépendance réelle</th></tr></thead>
<tbody>
<tr><td><code>map.tmx</code></td><td><code>../../../Harvest Sumer Free Ver. Pack/*.tsx</code></td><td><code>C:\\Users\\ocabe\\Desktop\\Harvest Sumer Free Ver. Pack</code></td></tr>
<tr><td><code>forest_path_map.tmx</code></td><td><code>../../../../../Downloads/assets_map_placeholder/*.tsx</code></td><td><code>C:\\Users\\ocabe\\Downloads\\assets_map_placeholder</code></td></tr>
<tr><td><code>map_test.tmx</code></td><td><code>all-types.tsx</code></td><td>Local, portable.</td></tr>
</tbody></table></div>
<p>Les chemins relatifs sont résolus par rapport au fichier TMX. Pour <code>forest_path_map.tmx</code>, cinq niveaux remontent de <code>assets/maps/placeholder_test_zone</code> jusqu’à <code>C:\\Users\\ocabe</code>, puis redescendent dans <code>Downloads/assets_map_placeholder</code>.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Portabilité :</strong> sur une autre machine, ou même après avoir déplacé le dossier Downloads, la carte ne se charge plus. Il faut copier les TSX et PNG dans <code>assets/maps/placeholder_test_zone/</code> et remplacer les sources par des chemins locaux.</div></div>`,
            code: [{
              title: 'Références actuelles',
              lang: 'xml',
              source: '<tileset firstgid="1" source="../../../../../Downloads/assets_map_placeholder/ground_fills.tsx"/>\n<tileset firstgid="5" source="../../../../../Downloads/assets_map_placeholder/ground_edges.tsx"/>\n<tileset firstgid="29" source="../../../../../Downloads/assets_map_placeholder/nature.tsx"/>'
            }],
            links: ['org-launch', 'assets-licenses', 'quality-errors']
          },
          {
            id: 'assets-licenses',
            title: 'Licences des packs',
            subtitle: 'Forest Ground Lite et Harvest Summer',
            icon: 'warning',
            accent: 'red',
            tags: ['Licences', 'Légal'],
            summary: 'Le pack forestier autorise les jeux commerciaux mais interdit la redistribution des fichiers et l’entraînement d’IA. Le pack Harvest est non commercial et interdit la redistribution.',
            body: `<h4>Forest Ground Lite — judgemon21</h4>
<p>Copyright © 2026 judgemon21. Utilisation autorisée dans un nombre illimité de jeux et projets, gratuits ou commerciaux. Modification, recoloration, redimensionnement et combinaison autorisés. Partage du jeu fini autorisé, y compris les assets tels qu’ils apparaissent dans les fichiers du jeu.</p>
<p><strong>Interdits :</strong> revendre, partager ou redistribuer les fichiers d’assets eux-mêmes, modifiés ou non, sous forme de pack, tileset, template ou téléchargement gratuit ; les uploader sur une place de marché, un site de partage ou un <strong>dépôt public</strong> où d’autres peuvent les télécharger ; les utiliser pour entraîner ou affiner un modèle d’IA.</p>
<h4>Harvest Summer — SnowHexi</h4>
<p>Version gratuite : utilisation uniquement dans des projets <strong>non commerciaux</strong>. Modification autorisée. Redistribution et revente interdites, même modifiées.</p>
<div class="table-wrap"><table>
<thead><tr><th>Usage</th><th>Forest</th><th>Harvest</th></tr></thead>
<tbody>
<tr><td>Jeu commercial</td><td>Oui</td><td>Non</td></tr>
<tr><td>Jeu gratuit</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Modifier les assets</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Redistribuer les fichiers</td><td>Non</td><td>Non</td></tr>
<tr><td>Dépôt public</td><td>Non</td><td>Non</td></tr>
<tr><td>Entraîner une IA</td><td>Non</td><td>Non précisé</td></tr>
</tbody></table></div>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Attention au script <code>update_github.bat</code> :</strong> <code>git add -A</code> ajouterait <code>assets/maps/placeholder_test_zone/</code> et ses PNG au dépôt. Si le dépôt est public, cela redistribue les fichiers d’assets, ce que la licence interdit. Ajoutez ce dossier à <code>.gitignore</code> ou publiez uniquement le code.</div></div>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Cette carte mentale :</strong> elle contient des aperçus dérivés des assets. Si vous la publiez, vérifiez que ces aperçus ne constituent pas une redistribution interdite. Le plus sûr est de la garder privée ou de remplacer les aperçus par des captures du jeu.</div></div>`,
            links: ['org-git', 'assets-paths', 'org-status']
          }
        ]
      },

      /* ============================================================
         BRANCHE 6 — QUALITÉ & DEBUG
         ============================================================ */
      {
        id: 'quality',
        title: 'Qualité & debug',
        subtitle: 'Erreurs, bugs, performance, tests et revue de code',
        icon: 'wrench',
        accent: 'red',
        tags: ['Qualité', 'Debug'],
        summary: 'Un diagnostic complet du prototype : erreurs reproductibles, bugs logiques, coûts de performance, outils de debug et checklist de tests.',
        body: `<p>Cette branche rassemble ce qu’il faut savoir pour <strong>réparer</strong> et <strong>faire évoluer</strong> le prototype. Elle distingue les erreurs bloquantes (le jeu ne démarre pas), les bugs visibles (le jeu tourne mais se comporte mal) et les dettes techniques (le code fonctionne mais sera difficile à maintenir).</p>
<div class="table-wrap"><table>
<thead><tr><th>Catégorie</th><th>Exemples</th><th>Priorité</th></tr></thead>
<tbody>
<tr><td>Erreurs bloquantes</td><td>Calque <code>collisions</code> absent, tileset introuvable, mode vidéo absent.</td><td><span class="badge" style="color:var(--danger)">Haute</span></td></tr>
<tr><td>Bugs visibles</td><td>Collisions vides, lanterne invisible, caméra non bornée.</td><td><span class="badge gold">Haute</span></td></tr>
<tr><td>Dettes techniques</td><td>Ordre des directions, code mort, double boucle, typographies.</td><td><span class="badge">Moyenne</span></td></tr>
<tr><td>Performance</td><td>Redimensionnement par frame, cache mémoire.</td><td><span class="badge">Basse</span></td></tr>
</tbody></table></div>`,
        children: [
          {
            id: 'quality-errors',
            title: 'Catalogue d’erreurs',
            subtitle: 'Les messages exacts et leur correctif',
            icon: 'warning',
            accent: 'red',
            tags: ['Erreurs', 'Exceptions'],
            summary: 'Les erreurs les plus probables : calque introuvable, mode vidéo absent, tileset externe manquant, dimensions de feuille invalides.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Erreur</th><th>Cause</th><th>Correctif</th></tr></thead>
<tbody>
<tr><td><code>ValueError: Layer "collisions" not found</code></td><td><code>map_test.tmx</code> utilise <code>Collisions</code> avec une majuscule.</td><td>Renommer le calque ou chercher sans tenir compte de la casse.</td></tr>
<tr><td><code>pygame.error: No video mode has been set</code></td><td><code>convert_alpha()</code> appelé avant <code>set_mode</code>.</td><td>Créer la fenêtre avant <code>Player</code>.</td></tr>
<tr><td><code>FileNotFoundError: ... .tsx</code></td><td>Le pack externe a été déplacé ou supprimé.</td><td>Copier les tilesets dans le projet.</td></tr>
<tr><td><code>pygame.error: Couldn't open ... .png</code></td><td>Chemin d’image invalide ou fichier absent.</td><td>Vérifier le chemin et la casse.</td></tr>
<tr><td><code>ValueError: Rect ... not within surface</code></td><td>Feuille dont les dimensions ne sont pas des multiples de 84.</td><td>Valider <code>width % 84 == 0</code> et <code>height % 84 == 0</code>.</td></tr>
<tr><td><code>KeyError: 'lantern_taking'</code></td><td>Nom d’animation absent de <code>animationList</code>.</td><td>Vérifier le dossier et l’orthographe.</td></tr>
<tr><td><code>IndexError: list index out of range</code></td><td>Direction ou frame hors limites.</td><td>Valider les index et <code>len(frames) &gt; 0</code>.</td></tr>
<tr><td><code>ModuleNotFoundError: No module named 'animation'</code></td><td>Lancement avec <code>python -m modules.main</code>.</td><td>Lancer <code>python modules/main.py</code> ou convertir en package.</td></tr>
<tr><td><code>pygame.error: video system not initialized</code></td><td>Utilisation de pygame après <code>pygame.quit()</code>.</td><td>Ne pas réutiliser les objets après la sortie.</td></tr>
</tbody></table></div>
<h4>Reproduire l’erreur de calque</h4>
<p>Pour vérifier le message exact, remplacez temporairement la carte dans <code>main.py</code> :</p>`,
            code: [{
              title: 'Reproduire le ValueError',
              lang: 'python',
              source: 'from map import Map\nfrom settings import maps_folder\n\n# map_test.tmx contient un calque "Collisions" (majuscule)\nmap = Map(maps_folder / "map_test.tmx")\n\n# ValueError: Layer "collisions" not found'
            }, {
              title: 'Recherche insensible à la casse',
              lang: 'python',
              source: 'collisionLayer = None\nfor layer in self.tmxData.objectgroups:\n    if layer.name.lower() == "collisions":\n        collisionLayer = layer\n        break\n\nif collisionLayer is None:\n    self.collisions = []\nelse:\n    for obj in collisionLayer:\n        ...'
            }],
            links: ['map-init', 'spritesheet-limits', 'org-launch']
          },
          {
            id: 'quality-bugs',
            title: 'Bugs logiques',
            subtitle: 'Le jeu tourne, mais le comportement est faux',
            icon: 'info',
            accent: 'amber',
            tags: ['Bugs', 'Logique'],
            summary: 'Onze bugs ou incohérences : collisions vides, lanterne invisible, échelle, caméra, inventaire, ordre des directions.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Bug</th><th>Fichier</th><th>Effet</th><th>Sévérité</th></tr></thead>
<tbody>
<tr><td>1</td><td>Calque <code>collisions</code> vide</td><td><code>forest_path_map.tmx</code></td><td>Traverse les arbres, sort de la carte.</td><td><span class="badge" style="color:var(--danger)">Haute</span></td></tr>
<tr><td>2</td><td><code>frameNumber=8</code> pour la lanterne</td><td><code>animation.py</code></td><td>Aucune frame avec lanterne n’est chargée.</td><td><span class="badge" style="color:var(--danger)">Haute</span></td></tr>
<tr><td>3</td><td>Huit dossiers lanterne identiques</td><td><code>assets/animations</code></td><td>Toutes les directions montrent le nord.</td><td><span class="badge gold">Moyenne</span></td></tr>
<tr><td>4</td><td><code>mapScaling</code> non appliqué au joueur</td><td><code>map.py</code>, <code>player.py</code></td><td>Collisions trois fois trop larges.</td><td><span class="badge gold">Moyenne</span></td></tr>
<tr><td>5</td><td>Pas de tri en profondeur</td><td><code>main.py</code></td><td>Le joueur passe devant les arbres.</td><td><span class="badge gold">Moyenne</span></td></tr>
<tr><td>6</td><td>Caméra non bornée</td><td><code>camera.py</code></td><td>Noir autour de la carte.</td><td><span class="badge">Basse</span></td></tr>
<tr><td>7</td><td>Facteur 2,2</td><td><code>camera.py</code></td><td>Joueur décentré vers le haut-gauche.</td><td><span class="badge">Basse</span></td></tr>
<tr><td>8</td><td>Lissage sans <code>dt</code></td><td><code>camera.py</code></td><td>Comportement dépendant du FPS.</td><td><span class="badge">Basse</span></td></tr>
<tr><td>9</td><td>Inventaire non modal</td><td><code>main.py</code></td><td>Le joueur bouge derrière le panneau.</td><td><span class="badge">Basse</span></td></tr>
<tr><td>10</td><td><code>F</code> ne fait que passer à <code>True</code></td><td><code>main.py</code></td><td>Impossible d’éteindre la lanterne.</td><td><span class="badge">Basse</span></td></tr>
<tr><td>11</td><td>Double boucle de debug</td><td><code>map.py</code></td><td>Chaque collision est dessinée N fois.</td><td><span class="badge">Basse</span></td></tr>
</tbody></table></div>
<h4>Le bug le plus important : la lanterne</h4>
<p>La combinaison <code>frameNumber=8</code> + frames 9-16 + dossiers identiques fait que la lanterne n’est <strong>jamais visible en jeu</strong>. C’est un bug de données et de chargement, pas de rendu.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Ordre de correction conseillé :</strong> 1) collisions de la carte, 2) lanterne (frames + one-shot), 3) tri en profondeur, 4) échelle, 5) caméra, 6) inventaire.</div></div>`,
            links: ['overview-limits', 'animation-limits', 'mechanics-scaling']
          },
          {
            id: 'quality-performance',
            title: 'Performance',
            subtitle: 'Ce qui coûte cher, ce qui est déjà optimisé',
            icon: 'rocket',
            accent: 'lime',
            tags: ['Performance'],
            summary: 'Le pré-rendu de la carte est la bonne décision ; le redimensionnement du joueur et la double boucle de debug sont les coûts évitables.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Opération</th><th>Coût</th><th>Fréquence</th><th>Verdict</th></tr></thead>
<tbody>
<tr><td>Composition de la carte</td><td>Élevé</td><td>Une fois</td><td><span class="badge gold">Optimisé</span></td></tr>
<tr><td>Redimensionnement carte</td><td>Très élevé</td><td>Changement de zoom</td><td><span class="badge gold">Cache</span></td></tr>
<tr><td>Redimensionnement joueur</td><td>Moyen</td><td>60/s</td><td><span class="badge">À cacher</span></td></tr>
<tr><td>Collisions</td><td>Faible</td><td>60/s</td><td><span class="badge">OK</span></td></tr>
<tr><td><code>DrawCollisions</code></td><td>N²</td><td>Debug</td><td><span class="badge" style="color:var(--danger)">Bug</span></td></tr>
<tr><td>Allocations <code>Vector2</code></td><td>Faible</td><td>Plusieurs/s</td><td><span class="badge">Négligeable</span></td></tr>
</tbody></table></div>
<p>À 800 × 600 et 60 FPS, le jeu reste fluide sur une machine moderne. Les coûts deviendraient problématiques avec une carte plus grande, plusieurs entités ou un zoom animé.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Mémoire :</strong> <code>scaledMap</code> à zoom 1,4 et <code>mapScaling=3</code> pèse environ 27,7 Mo. Ce n’est pas un problème pour une carte, mais un cache de plusieurs cartes pourrait dépasser la mémoire vidéo.</div></div>`,
            code: [{
              title: 'Mesurer le temps d’une section',
              lang: 'python',
              source: 'import time\n\nstart = time.perf_counter()\nmap.DrawMap(screen, camera)\npygame.display.flip()\nprint(f"rendu: {(time.perf_counter() - start) * 1000:.2f} ms")'
            }],
            links: ['mechanics-performance', 'map-debug', 'mechanics-map-rendering']
          },
          {
            id: 'quality-debug',
            title: 'Outils de debug',
            subtitle: 'Collisions, FPS, captures headless, profileur',
            icon: 'terminal',
            accent: 'teal',
            tags: ['Debug'],
            summary: 'Dessiner les collisions, afficher le FPS, capturer une frame sans fenêtre et profiler la boucle.',
            body: `<h4>1. Dessiner les collisions</h4>
<p>Décommentez <code>map.DrawCollisions(screen, camera)</code> dans <code>main.py</code>, après <code>map.DrawMap</code>. Corrigez d’abord la double boucle.</p>
<h4>2. Afficher le FPS</h4>
<pre class="tree">fps = clock.get_fps()\npygame.display.set_caption(f"LUMEN — {fps:.0f} FPS")</pre>
<h4>3. Capture headless</h4>
<p>Avec <code>SDL_VIDEODRIVER=dummy</code>, pygame peut rendre sans fenêtre et <code>pygame.image.save</code> écrit un PNG. C’est utile pour vérifier une frame ou générer des aperçus.</p>
<h4>4. Profileur</h4>
<p><code>cProfile</code> identifie les fonctions les plus coûteuses. Pour un prototype, un simple <code>perf_counter</code> autour du rendu suffit souvent.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour debugger une position, affichez <code>hero.rect</code>, <code>hero.x</code>, <code>camera.offset</code> et <code>camera.zoom</code> dans la barre de titre. Un <code>print</code> par frame noie la console.</div></div>`,
            code: [{
              title: 'Capture headless',
              lang: 'python',
              source: 'import os\nos.environ["SDL_VIDEODRIVER"] = "dummy"\n\nimport pygame\npygame.init()\nscreen = pygame.display.set_mode((800, 600))\n\n# ... rendu d’une frame ...\npygame.image.save(screen, "capture.png")\npygame.quit()'
            }, {
              title: 'Profileur',
              lang: 'python',
              source: 'import cProfile, pstats\n\nprofiler = cProfile.Profile()\nprofiler.enable()\n\n# boucle ou fonction à profiler\n\nprofiler.disable()\nstats = pstats.Stats(profiler)\nstats.sort_stats("cumulative").print_stats(20)'
            }],
            links: ['map-debug', 'quality-tests', 'quality-performance']
          },
          {
            id: 'quality-tests',
            title: 'Checklist de tests',
            subtitle: 'Ce qu’il faut vérifier manuellement avant de livrer',
            icon: 'check',
            accent: 'green',
            tags: ['Tests', 'QA'],
            summary: 'Une checklist de 15 points : démarrage, huit directions, diagonales, collisions, caméra, inventaire, lanterne, bords de carte.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Test</th><th>Attendu</th></tr></thead>
<tbody>
<tr><td>1</td><td>Lancer le jeu</td><td>Fenêtre 800 × 600, pas d’exception.</td></tr>
<tr><td>2</td><td>ZQSD</td><td>Déplacement dans les quatre axes.</td></tr>
<tr><td>3</td><td>Diagonales</td><td>Même vitesse apparente qu’en ligne droite.</td></tr>
<tr><td>4</td><td>Relâcher les touches</td><td>Retour à idle, direction conservée.</td></tr>
<tr><td>5</td><td>Collision mur</td><td>Arrêt sur l’axe, glissement sur l’autre.</td></tr>
<tr><td>6</td><td>Collision coin</td><td>Pas de pénétration, pas de blocage définitif.</td></tr>
<tr><td>7</td><td>Bords de carte</td><td>Le joueur ne sort pas (actuellement : il sort).</td></tr>
<tr><td>8</td><td>Caméra</td><td>Suivi lissé, pas de décalage carte/joueur.</td></tr>
<tr><td>9</td><td>Zoom</td><td>La carte et le joueur restent alignés.</td></tr>
<tr><td>10</td><td><kbd>E</kbd></td><td>Inventaire ouvert / fermé.</td></tr>
<tr><td>11</td><td>Inventaire ouvert + ZQSD</td><td>Le joueur ne devrait pas bouger (actuellement : il bouge).</td></tr>
<tr><td>12</td><td><kbd>F</kbd></td><td>Lanterne visible (actuellement : non).</td></tr>
<tr><td>13</td><td><kbd>F</kbd> inventaire ouvert</td><td>Ignoré.</td></tr>
<tr><td>14</td><td>FPS</td><td>Proche de 60, pas de chute brutale.</td></tr>
<tr><td>15</td><td>Fermer la fenêtre</td><td>Sortie propre, pas d’erreur.</td></tr>
</tbody></table></div>
<h4>Tests automatisés possibles</h4>
<p>Avec <code>pytest</code> et un mode vidéo factice, on peut tester les fonctions pures : découpage, direction, collisions, transformation caméra, chargement de carte.</p>`,
            code: [{
              title: 'Test du découpage',
              lang: 'python',
              source: 'import os\nos.environ["SDL_VIDEODRIVER"] = "dummy"\n\nimport pygame\npygame.init()\npygame.display.set_mode((1, 1))\n\nfrom spriteSheetCutter import SpriteSheetCutter\n\ndef test_idle_sheet():\n    frames = SpriteSheetCutter(\n        "assets/animations/idle/east/east.png", 84, 84, frameNumber=8\n    )\n    assert len(frames) == 8\n    assert all(frame.get_size() == (84, 84) for frame in frames)'
            }, {
              title: 'Test de collision par axe',
              lang: 'python',
              source: 'import pygame\n\ndef resolve(rect, move_x, move_y, collisions):\n    predicted = rect.copy()\n    predicted.x += round(move_x)\n    for wall in collisions:\n        if predicted.colliderect(wall):\n            move_x = 0\n            break\n\n    predicted = rect.copy()\n    predicted.y += round(move_y)\n    for wall in collisions:\n        if predicted.colliderect(wall):\n            move_y = 0\n            break\n\n    return move_x, move_y\n\ndef test_wall_blocks_x_only():\n    wall = pygame.Rect(100, 0, 20, 200)\n    mx, my = resolve(pygame.Rect(80, 50, 10, 10), 15, 5, [wall])\n    assert mx == 0\n    assert my == 5'
            }],
            links: ['quality-debug', 'quality-errors']
          },
          {
            id: 'quality-code-review',
            title: 'Revue de code',
            subtitle: 'Forces et faiblesses, module par module',
            icon: 'book',
            accent: 'indigo',
            tags: ['Revue', 'Architecture'],
            summary: 'Un verdict par module : ce qui est bien conçu, ce qui est fragile et quoi corriger en priorité.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Module</th><th>Forces</th><th>Faiblesses</th><th>Priorité</th></tr></thead>
<tbody>
<tr><td><code>settings.py</code></td><td>Chemins centralisés, <code>pathlib</code>.</td><td>Horloge globale, pas de configuration.</td><td><span class="badge">Basse</span></td></tr>
<tr><td><code>main.py</code></td><td>Boucle lisible, ordre correct.</td><td>Imports inutilisés, pas de <code>main()</code>, pas de pause.</td><td><span class="badge gold">Moyenne</span></td></tr>
<tr><td><code>player.py</code></td><td>Mouvement et collisions simples, lisible.</td><td>Responsabilités mélangées, constantes en dur, pas de clamp.</td><td><span class="badge gold">Moyenne</span></td></tr>
<tr><td><code>animation.py</code></td><td>Structure de dossiers élégante.</td><td>Ordre non trié, 8 frames fixes, pas de validation.</td><td><span class="badge" style="color:var(--danger)">Haute</span></td></tr>
<tr><td><code>spriteSheetCutter.py</code></td><td>Court, générique, row-major.</td><td>Pas de validation, troncature silencieuse.</td><td><span class="badge gold">Moyenne</span></td></tr>
<tr><td><code>camera.py</code></td><td>Transformation claire, zoom intégré.</td><td>Pas de bornes, <code>dt</code> absent, 2,2 arbitraire.</td><td><span class="badge gold">Moyenne</span></td></tr>
<tr><td><code>map.py</code></td><td>Pré-rendu efficace, objets alignés.</td><td>Calque sensible à la casse, échelle incohérente, pas de Y-sort.</td><td><span class="badge" style="color:var(--danger)">Haute</span></td></tr>
<tr><td><code>inventory.py</code></td><td>Minimal, facile à étendre.</td><td>Aucun slot, aucun objet, non modal.</td><td><span class="badge">Basse</span></td></tr>
<tr><td><code>lantern.py</code></td><td>—</td><td>Vide.</td><td><span class="badge gold">Moyenne</span></td></tr>
</tbody></table></div>
<h4>Verdict global</h4>
<p>Le code est <strong>lisible et cohérent</strong> pour un prototype : peu de fichiers, peu de dépendances, une boucle claire. Les principales dettes sont l’absence de validation des assets, l’échelle incohérente et le mélange des responsabilités dans <code>Player</code>. Une refactorisation en composants (input, movement, animation, collision) serait la prochaine étape naturelle.</p>`,
            links: ['org-conventions', 'roadmap-architecture']
          },
          {
            id: 'quality-security',
            title: 'Sécurité & robustesse',
            subtitle: 'Le jeu local, la carte HTML et les données importées',
            icon: 'warning',
            accent: 'orange',
            tags: ['Sécurité', 'Robustesse'],
            summary: 'Le jeu n’a aucune surface réseau. La carte mentale, elle, injecte du HTML et importe du JSON : le nettoyage est partiel.',
            body: `<h4>Jeu Pygame</h4>
<p>Aucune connexion réseau, aucun compte, aucune sauvegarde, aucune entrée texte : la surface d’attaque est quasi nulle. Les risques sont limités aux fichiers d’assets (chemins, dimensions) et aux licences.</p>
<h4>Carte mentale HTML</h4>
<div class="table-wrap"><table>
<thead><tr><th>Point</th><th>État</th><th>Risque</th></tr></thead>
<tbody>
<tr><td><code>innerHTML</code> des fiches</td><td>Nettoyé par <code>sanitize()</code></td><td>Scripts, iframes et attributs <code>on*</code> supprimés.</td></tr>
<tr><td>Attributs <code>style</code></td><td>Non filtrés</td><td>Injection CSS possible, pas d’exécution JS.</td></tr>
<tr><td>Import JSON</td><td>Parsé puis rendu</td><td>Un fichier malveillant peut injecter du HTML ; le nettoyage limite l’impact.</td></tr>
<tr><td><code>localStorage</code></td><td>Données locales</td><td>Quota, mode privé, pas de chiffrement.</td></tr>
<tr><td>Liens <code>data-open</code></td><td>IDs internes</td><td>Pas d’URL externe.</td></tr>
<tr><td>Images</td><td>Chemins locaux</td><td>Pas de chargement distant.</td></tr>
</tbody></table></div>
<p>La carte est une application locale : ouvrir <code>index.html</code> depuis le disque fonctionne, mais certains navigateurs restreignent <code>localStorage</code> ou les modules sur <code>file://</code>. Un petit serveur local (<code>python -m http.server</code>) évite ces restrictions.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Import :</strong> ne chargez que des fichiers de confiance. Le JSON peut contenir du HTML ; même nettoyé, il peut altérer la mise en page.</div></div>`,
            code: [{
              title: 'Serveur local pour la carte',
              lang: 'bash',
              source: 'cd C:\\Users\\ocabe\\Desktop\\LUMEN\\mindmap\npython -m http.server 8000\n# puis http://localhost:8000'
            }],
            links: ['guide-start', 'guide-json']
          },
          {
            id: 'quality-accessibility',
            title: 'Accessibilité',
            subtitle: 'Clavier, focus, contraste et mouvement réduit',
            icon: 'eye',
            accent: 'sky',
            tags: ['Accessibilité', 'UI'],
            summary: 'La carte mentale est navigable au clavier et respecte prefers-reduced-motion ; le jeu, lui, n’a pas de remappage ni de mode daltonien.',
            body: `<h4>Carte mentale</h4>
<ul>
  <li>Navigation au clavier : flèches, <kbd>Entrée</kbd>, <kbd>Espace</kbd>, <kbd>Échap</kbd>, <kbd>/</kbd>.</li>
  <li>Focus visible : contour doré sur les cartes, boutons et résultats.</li>
  <li>Contraste : thème sombre et thème clair, textes principaux à fort contraste.</li>
  <li>Mouvement réduit : <code>prefers-reduced-motion</code> désactive les animations.</li>
  <li>Structure ARIA : <code>role="tree"</code>, <code>treeitem</code>, <code>aria-expanded</code>, <code>aria-selected</code>.</li>
</ul>
<h4>Jeu</h4>
<ul>
  <li>Contrôles clavier uniquement, pas de souris : accessible aux personnes qui ne peuvent pas utiliser une souris.</li>
  <li>Pas de remappage : les touches ZQSD sont imposées.</li>
  <li>Pas de mode daltonien, pas de sous-titres, pas de texte narratif.</li>
  <li>La lanterne est le seul signal lumineux ; un mode contrasté serait utile.</li>
</ul>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour le jeu, ajouter un écran de configuration des touches et un mode « touches fléchées » serait un bon début.</div></div>`,
            links: ['guide-shortcuts', 'overview-controls']
          }
        ]
      },

      /* ============================================================
         BRANCHE 7 — FEUILLE DE ROUTE
         ============================================================ */
      {
        id: 'roadmap',
        title: 'Feuille de route',
        subtitle: 'Du prototype au jeu complet, par ordre de priorité',
        icon: 'rocket',
        accent: 'lime',
        tags: ['Plan', 'Évolution'],
        summary: 'Un plan en quatre niveaux : corriger le bloquant, rendre le jeu cohérent, ajouter les systèmes, puis polish et publication.',
        body: `<p>Cette branche propose un ordre de travail réaliste. Elle ne liste pas toutes les idées possibles, mais celles qui débloquent le plus de valeur avec le moins de risque. Chaque étape est indépendante et testable.</p>
<div class="table-wrap"><table>
<thead><tr><th>Niveau</th><th>Objectif</th><th>Durée indicative</th><th>Critère de sortie</th></tr></thead>
<tbody>
<tr><td><span class="badge" style="color:var(--danger)">P0</span></td><td>Le jeu est jouable et cohérent.</td><td>1 à 2 jours</td><td>Collisions, lanterne visible, échelle unifiée.</td></tr>
<tr><td><span class="badge gold">P1</span></td><td>Le monde est crédible.</td><td>3 à 5 jours</td><td>Tri en profondeur, caméra bornée, inventaire modal.</td></tr>
<tr><td><span class="badge">P2</span></td><td>Le jeu a des systèmes.</td><td>1 à 2 semaines</td><td>Inventaire fonctionnel, lumière, interactions.</td></tr>
<tr><td><span class="badge">P3</span></td><td>Le jeu est fini et publiable.</td><td>Variable</td><td>Contenu, sauvegarde, menus, licence, build.</td></tr>
</tbody></table></div>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div><strong>Règle :</strong> ne jamais empiler deux refontes. Corriger l’échelle avant d’ajouter des collisions, sinon chaque nouveau rectangle devra être refait.</div></div>`,
        children: [
          {
            id: 'roadmap-priority',
            title: 'Matrice de priorité',
            subtitle: 'Impact, effort et risque, classés',
            icon: 'check',
            accent: 'gold',
            tags: ['Priorités'],
            summary: 'Les tâches sont classées par impact joueur et coût technique. Les quatre premières sont les seules vraiment urgentes.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Tâche</th><th>Impact</th><th>Effort</th><th>Risque</th><th>Priorité</th></tr></thead>
<tbody>
<tr><td>Ajouter les collisions de la forêt</td><td>Très haut</td><td>Moyen (Tiled)</td><td>Faible</td><td><span class="badge" style="color:var(--danger)">P0</span></td></tr>
<tr><td>Charger 17 frames de lanterne + one-shot</td><td>Très haut</td><td>Faible</td><td>Faible</td><td><span class="badge" style="color:var(--danger)">P0</span></td></tr>
<tr><td>Unifier l’échelle (supprimer <code>mapScaling</code>)</td><td>Haut</td><td>Moyen</td><td>Moyen</td><td><span class="badge" style="color:var(--danger)">P0</span></td></tr>
<tr><td>Borner la caméra</td><td>Moyen</td><td>Faible</td><td>Faible</td><td><span class="badge gold">P1</span></td></tr>
<tr><td>Tri en profondeur</td><td>Haut</td><td>Moyen</td><td>Moyen</td><td><span class="badge gold">P1</span></td></tr>
<tr><td>Inventaire modal + slots</td><td>Moyen</td><td>Élevé</td><td>Moyen</td><td><span class="badge gold">P1</span></td></tr>
<tr><td>Lumière de lanterne</td><td>Haut</td><td>Moyen</td><td>Faible</td><td><span class="badge gold">P1</span></td></tr>
<tr><td>Architecture en composants</td><td>Moyen</td><td>Élevé</td><td>Élevé</td><td><span class="badge">P2</span></td></tr>
<tr><td>Sauvegarde</td><td>Moyen</td><td>Moyen</td><td>Faible</td><td><span class="badge">P2</span></td></tr>
<tr><td>Menus & options</td><td>Moyen</td><td>Moyen</td><td>Faible</td><td><span class="badge">P2</span></td></tr>
<tr><td>Audio</td><td>Moyen</td><td>Moyen</td><td>Faible</td><td><span class="badge">P3</span></td></tr>
<tr><td>Build distribuable</td><td>Haut</td><td>Moyen</td><td>Moyen</td><td><span class="badge">P3</span></td></tr>
</tbody></table></div>
<p>La matrice suppose un objectif « prototype jouable et présentable ». Si l’objectif est une démo technique, le tri en profondeur et l’inventaire peuvent attendre.</p>`,
            links: ['roadmap-quick-wins', 'roadmap-release', 'quality-bugs']
          },
          {
            id: 'roadmap-quick-wins',
            title: 'Gains rapides',
            subtitle: 'Dix corrections de moins d’une heure',
            icon: 'sparkles',
            accent: 'teal',
            tags: ['Quick wins'],
            summary: 'Des corrections locales, sans refonte : titres, imports, clamp de dt, nettoyage, messages d’erreur, cache de frames.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Gain</th><th>Fichier</th><th>Code</th></tr></thead>
<tbody>
<tr><td>1</td><td>Titre de fenêtre</td><td><code>main.py</code></td><td><code>pygame.display.set_caption("LUMEN")</code></td></tr>
<tr><td>2</td><td>Clamp de <code>dt</code></td><td><code>main.py</code></td><td><code>min(clock.tick(60)/1000, 0.05)</code></td></tr>
<tr><td>3</td><td>Supprimer les imports inutilisés</td><td><code>main.py</code></td><td><code>Animation</code>, <code>maps_folder</code></td></tr>
<tr><td>4</td><td>Corriger la double boucle</td><td><code>map.py</code></td><td>Une seule boucle <code>for rect in self.collisions</code></td></tr>
<tr><td>5</td><td>Recherche de calque insensible à la casse</td><td><code>map.py</code></td><td><code>layer.name.lower() == "collisions"</code></td></tr>
<tr><td>6</td><td>Trier les directions</td><td><code>animation.py</code></td><td><code>sorted(animationFolder.iterdir())</code></td></tr>
<tr><td>7</td><td>Trier les PNG</td><td><code>animation.py</code></td><td><code>sorted(dir.glob("*.png"))</code></td></tr>
<tr><td>8</td><td><code>convert_alpha()</code> sur l’inventaire</td><td><code>inventory.py</code></td><td><code>self.image = pygame.image.load(...).convert_alpha()</code></td></tr>
<tr><td>9</td><td>Point-virgule & style</td><td><code>camera.py</code></td><td>Retirer <code>self.x = 0; self.y = 0</code></td></tr>
<tr><td>10</td><td>Boucle <code>main()</code></td><td><code>main.py</code></td><td>Protéger par <code>if __name__ == "__main__"</code></td></tr>
</tbody></table></div>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Pourquoi commencer par là :</strong> ces corrections ne changent pas le gameplay, mais elles rendent le code plus fiable et enlèvent du bruit avant les refontes plus lourdes.</div></div>`,
            code: [{
              title: 'Les trois plus rentables',
              lang: 'python',
              source: 'pygame.display.set_caption("LUMEN — prototype")\n\ndt = min(clock.tick(60) / 1000, 0.05)\n\nif __name__ == "__main__":\n    main()'
            }],
            links: ['roadmap-priority', 'quality-bugs', 'org-conventions']
          },
          {
            id: 'roadmap-scaling',
            title: 'Unifier l’échelle',
            subtitle: 'Supprimer mapScaling et laisser la caméra zoomer',
            icon: 'expand',
            accent: 'orange',
            tags: ['Refonte', 'Échelle'],
            summary: 'La correction la plus structurante : une seule échelle, un seul espace de coordonnées, des collisions alignées sur les pieds.',
            body: `<p>Le problème actuel vient de deux échelles concurrentes : <code>mapScaling = 3</code> et <code>camera.zoom = 1.4</code>. La première agrandit la carte et les collisions ; la seconde agrandit tout à l’écran. Le joueur ne subit que la seconde.</p>
<p>La solution la plus simple est de <strong>supprimer <code>mapScaling</code></strong> et de laisser la caméra gérer l’agrandissement visuel. Les tiles de 32 px paraîtront petites à zoom 1,4, mais il suffit d’augmenter le zoom à 2,5 ou 3 pour retrouver la taille souhaitée — sans toucher aux collisions.</p>
<div class="table-wrap"><table>
<thead><tr><th>Approche</th><th>Avantages</th><th>Inconvénients</th></tr></thead>
<tbody>
<tr><td>Supprimer <code>mapScaling</code></td><td>Un seul espace, collisions exactes, code simple.</td><td>Il faut ajuster le zoom et éventuellement la vitesse.</td></tr>
<tr><td>Appliquer ×3 partout</td><td>Conserve les valeurs actuelles.</td><td>Trois fois plus de code à maintenir, risque d’oubli.</td></tr>
<tr><td>Redimensionner les assets à la source</td><td>Pas de calcul runtime.</td><td>Perte de qualité, duplication des fichiers.</td></tr>
</tbody></table></div>
<p>Avec un zoom de 2,5, une tile de 32 px occupe 80 px à l’écran, et le sprite de 84 px occupe 210 px. C’est proche du rendu actuel (tile 134 px, sprite 118 px), mais le sprite paraît plus grand relativement à la tile. Il faudra peut-être réduire le sprite ou accepter un personnage plus imposant.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Décision à prendre :</strong> soit un personnage petit dans un grand monde (zoom 1,4, tiles 32 px), soit un personnage imposant (zoom 2,5). Le choix est artistique, pas technique.</div></div>`,
            code: [{
              title: 'Version unifiée',
              lang: 'python',
              source: '# map.py — plus de mapScaling\nself.collisions = []\ncollisionLayer = self.tmxData.get_layer_by_name("collisions")\nfor obj in collisionLayer:\n    self.collisions.append(\n        pygame.Rect(obj.x, obj.y, obj.width, obj.height)\n    )\n\n# DrawMap\nnewSize = (\n    int(self.mapSurface.get_width() * camera.zoom),\n    int(self.mapSurface.get_height() * camera.zoom)\n)\n\n# camera.py\nself.zoom = 2.5'
            }, {
              title: 'Variante : tout multiplier par 3',
              lang: 'python',
              source: '# player.py\nself.spriteWidth = 84 * 3\nself.spriteHeight = 84 * 3\nself.speed = 350 * 3\nself.rect = pygame.Rect(0, 0, 32 * 3, 18 * 3)\n\n# et redimensionner les frames au chargement\nframe = pygame.transform.scale(frame, (252, 252))'
            }],
            links: ['mechanics-scaling', 'mechanics-coordinate-spaces', 'roadmap-map']
          },
          {
            id: 'roadmap-map',
            title: 'Carte & collisions',
            subtitle: 'Remplir le calque, tester, déboguer',
            icon: 'map',
            accent: 'green',
            tags: ['Carte', 'Collisions'],
            summary: 'Ajouter les collisionneurs dans Tiled, vérifier le nombre d’objets chargés, puis activer le debug visuel.',
            body: `<p>La carte actuelle n’a aucune collision. Le travail se fait dans <strong>Tiled</strong>, pas dans le code :</p>
<ol>
  <li>Ouvrir <code>forest_path_map.tmx</code>.</li>
  <li>Sélectionner le calque <code>collisions</code>.</li>
  <li>Pour chaque arbre, dessiner un rectangle au pied du tronc (pas la couronne).</li>
  <li>Pour les rochers, un rectangle autour de la base.</li>
  <li>Pour les buissons, un rectangle plus petit, ou aucun si le buisson est traversable.</li>
  <li>Sauvegarder, relancer, activer <code>DrawCollisions</code> pour vérifier.</li>
</ol>
<p>Un tronc de 32 px de large peut recevoir un rectangle de 20 × 12 px, placé au bas de l’image. C’est plus agréable qu’un rectangle couvrant toute la couronne : le joueur peut passer derrière le feuillage.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour gagner du temps, copier un rectangle modèle, puis <kbd>Ctrl</kbd> + <kbd>D</kbd> et le déplacer sur chaque arbre. Tiled permet aussi de sélectionner plusieurs objets et de les aligner.</div></div>
<h4>Vérification automatique</h4>
<p>Un petit script peut compter les objets et signaler les rectangles aberrants (taille nulle, hors carte, superposés).</p>`,
            code: [{
              title: 'Audit des collisions',
              lang: 'python',
              source: 'from map import Map\nfrom settings import maps_folder_placeholder\n\nm = Map(maps_folder_placeholder / "forest_path_map.tmx")\nprint("collisions:", len(m.collisions))\n\nw = m.tmxData.width * m.tmxData.tilewidth\nh = m.tmxData.height * m.tmxData.tileheight\n\nfor rect in m.collisions:\n    if rect.width == 0 or rect.height == 0:\n        print("rect vide:", rect)\n    if rect.right < 0 or rect.bottom < 0 or rect.left > w or rect.top > h:\n        print("hors carte:", rect)'
            }],
            links: ['map-collisions', 'mechanics-collisions', 'quality-debug']
          },
          {
            id: 'roadmap-lantern',
            title: 'Lanterne complète',
            subtitle: 'Frames, one-shot, lumière, état',
            icon: 'flame',
            accent: 'gold',
            tags: ['Lanterne', 'Gameplay'],
            summary: 'Charger 17 frames, jouer la prise une fois, ajouter un halo et un état allumée/éteinte avec réserve d’huile.',
            body: `<p>La lanterne demande trois travaux distincts :</p>
<div class="table-wrap"><table>
<thead><tr><th>Étape</th><th>Détail</th><th>Fichier</th></tr></thead>
<tbody>
<tr><td>Chargement</td><td>Passer <code>frameNumber=17</code> pour <code>lantern_taking</code>.</td><td><code>animation.py</code></td></tr>
<tr><td>Lecture</td><td>Jouer l’animation une seule fois, puis idle.</td><td><code>player.py</code></td></tr>
<tr><td>État</td><td><code>hasLantern</code>, <code>isLit</code>, <code>oil</code>.</td><td><code>lantern.py</code></td></tr>
<tr><td>Lumière</td><td>Halo additif centré sur le joueur.</td><td><code>main.py</code></td></tr>
<tr><td>Entrée</td><td><kbd>F</kbd> ramasse puis allume / éteint.</td><td><code>main.py</code></td></tr>
</tbody></table></div>
<p>Le one-shot se code avec un compteur séparé : quand <code>isTaking</code> est vrai, on avance l’animation sans boucler ; à la fin, on passe à <code>idle_lantern</code> ou on garde l’idle normal avec un halo.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Asset incomplet :</strong> les huit directions de <code>lantern_taking</code> contiennent la même image <code>north.png</code>. Soit vous acceptez une orientation fixe, soit vous produisez les sept autres directions.</div></div>`,
            code: [{
              title: 'One-shot',
              lang: 'python',
              source: 'self.isTaking = True\nself.animationCount = 0\n\n# dans UpdatePlayer\nif self.isTaking:\n    self.currentAnimation = "lantern_taking"\n    self.animationCount += 10 * dt\n    if self.animationCount >= len(self.sprite):\n        self.isTaking = False\n        self.animationCount = 0'
            }, {
              title: 'Halo additif',
              lang: 'python',
              source: 'def draw_lantern_light(screen, position, radius=180):\n    light = pygame.Surface((radius * 2, radius * 2), pygame.SRCALPHA)\n    for r in range(radius, 0, -6):\n        alpha = int(90 * (1 - r / radius))\n        pygame.draw.circle(light, (255, 214, 140, alpha), (radius, radius), r)\n    screen.blit(\n        light,\n        (position[0] - radius, position[1] - radius),\n        special_flags=pygame.BLEND_RGBA_ADD\n    )'
            }],
            links: ['modules-lantern', 'lantern-design', 'assets-lantern', 'roadmap-inventory']
          },
          {
            id: 'roadmap-depth',
            title: 'Tri en profondeur',
            subtitle: 'Séparer les objets du sol et les trier par Y',
            icon: 'layers',
            accent: 'indigo',
            tags: ['Rendu', 'Y-sorting'],
            summary: 'Sortir les objets de nature de la surface de base, conserver leur position, puis trier avec le joueur par bas de sprite.',
            body: `<p>Le tri en profondeur est la modification la plus visible après les collisions. Elle demande de changer la structure de <code>Map</code> :</p>
<ol>
  <li><code>mapSurface</code> ne contient plus que le sol, les décals et les ombres.</li>
  <li>Les objets de nature sont stockés dans une liste <code>self.objects</code> avec <code>image</code>, <code>x</code>, <code>y</code>, <code>bottom</code>.</li>
  <li>Chaque frame, <code>main.py</code> construit la liste objets + joueur, la trie par <code>bottom</code>, puis dessine.</li>
  <li>La caméra transforme chaque position au moment du blit.</li>
</ol>
<p>Avec <code>mapScaling = 3</code>, il faut multiplier les positions des objets par 3 pour rester dans le même espace que le joueur. C’est une raison de plus pour unifier l’échelle d’abord.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Performance :</strong> trier 46 objets + 1 joueur à chaque frame est négligeable. Le vrai coût est de redimensionner chaque image avec le zoom ; il faut mettre les frames redimensionnées en cache.</div></div>`,
            code: [{
              title: 'Structure proposée',
              lang: 'python',
              source: 'class MapObject:\n    def __init__(self, image, x, y):\n        self.image = image\n        self.x = x\n        self.y = y\n        self.bottom = y + image.get_height()\n\n# map.py — pendant le chargement\nself.objects = []\nfor obj in nature_layer:\n    if obj.image:\n        x = obj.x - obj.image.get_width() / 2\n        y = obj.y - obj.image.get_height()\n        self.objects.append(MapObject(obj.image, x, y))\n\n# main.py — rendu\ndrawables = [(o.bottom, o) for o in map.objects]\ndrawables.append((hero.rect.bottom, hero))\ndrawables.sort(key=lambda item: item[0])\nfor _, item in drawables:\n    item.draw(screen, camera)'
            }],
            links: ['mechanics-depth-sorting', 'mechanics-render-order', 'roadmap-scaling']
          },
          {
            id: 'roadmap-camera',
            title: 'Caméra robuste',
            subtitle: 'Bornes, dt, centrage, secousse',
            icon: 'camera',
            accent: 'sky',
            tags: ['Caméra'],
            summary: 'Borner l’offset à la carte, utiliser un lissage indépendant du framerate et centrer le sprite correctement.',
            body: `<p>Une caméra robuste a quatre propriétés :</p>
<div class="table-wrap"><table>
<thead><tr><th>Propriété</th><th>Implémentation</th></tr></thead>
<tbody>
<tr><td>Centrage</td><td><code>target + sprite/2 - view/2</code></td></tr>
<tr><td>Bornes</td><td><code>clamp(offset, 0, mapSize - viewSize)</code></td></tr>
<tr><td>Lissage temporel</td><td><code>1 - exp(-k * dt)</code></td></tr>
<tr><td>Secousse</td><td>Offset temporaire aléatoire, amorti.</td></tr>
</tbody></table></div>
<p>Les bornes nécessitent la taille de la carte dans le même espace que l’offset. Si la carte est pré-rendue à <code>mapSurface.width * mapScaling</code>, il faut utiliser cette taille. Si la vue est plus grande que la carte, le maximum doit être 0 et la carte doit être centrée.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour une secousse, ne modifiez pas <code>offset</code> directement : gardez <code>shakeOffset</code> séparé et ajoutez-le dans <code>Apply</code>. Sinon le lissage annule la secousse.</div></div>`,
            code: [{
              title: 'Caméra bornée et centrée',
              lang: 'python',
              source: 'def UpdateCamera(self, target, dt, mapWidth, mapHeight):\n    tx = target.x + target.spriteWidth / 2 - self.width / (2 * self.zoom)\n    ty = target.y + target.spriteHeight / 2 - self.height / (2 * self.zoom)\n\n    factor = 1 - math.exp(-8 * dt)\n    self.offset.x += (tx - self.offset.x) * factor\n    self.offset.y += (ty - self.offset.y) * factor\n\n    viewW = self.width / self.zoom\n    viewH = self.height / self.zoom\n    maxX = max(0, mapWidth - viewW)\n    maxY = max(0, mapHeight - viewH)\n\n    self.offset.x = min(max(self.offset.x, 0), maxX)\n    self.offset.y = min(max(self.offset.y, 0), maxY)'
            }],
            links: ['camera-limits', 'mechanics-camera', 'roadmap-scaling']
          },
          {
            id: 'roadmap-inventory',
            title: 'Inventaire fonctionnel',
            subtitle: 'Grille, objets, survol, drag & drop, pause',
            icon: 'box',
            accent: 'rose',
            tags: ['Inventaire', 'UI'],
            summary: 'Passer d’un panneau statique à une grille de 16 slots avec objets, survol, sélection et pause du jeu.',
            body: `<p>L’inventaire actuel est une image. Pour le rendre fonctionnel, il faut quatre couches :</p>
<ol>
  <li><strong>Données</strong> : une liste de slots, chaque slot contenant un objet ou <code>None</code>.</li>
  <li><strong>Géométrie</strong> : calculer les rectangles des slots à partir du panneau et de la marge.</li>
  <li><strong>Interaction</strong> : détecter le survol, le clic, le drag & drop.</li>
  <li><strong>Rendu</strong> : dessiner le panneau, les objets, le slot survolé, l’objet tenu.</li>
</ol>
<p>La pause est une décision de design : un inventaire modal arrête <code>UpdatePlayer</code> et la caméra, mais continue à dessiner. C’est le comportement le plus courant.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Dimensions :</strong> le panneau affiché fait 149 × 151 px. Une grille 4 × 4 avec 10 px de marge laisse des slots d’environ 30 × 30 px. Les objets devront être réduits à cette taille.</div></div>`,
            code: [{
              title: 'Grille de slots',
              lang: 'python',
              source: 'COLS, ROWS = 4, 4\nPADDING = 10\n\nself.slots = []\nslot_w = (self.imageScaled.get_width() - PADDING * (COLS + 1)) / COLS\nslot_h = (self.imageScaled.get_height() - PADDING * (ROWS + 1)) / ROWS\n\nfor row in range(ROWS):\n    for col in range(COLS):\n        x = self.x + PADDING + col * (slot_w + PADDING)\n        y = self.y + PADDING + row * (slot_h + PADDING)\n        self.slots.append({\n            "rect": pygame.Rect(x, y, slot_w, slot_h),\n            "item": None,\n            "hovered": False\n        })\n\n# survol\nmouse = pygame.mouse.get_pos()\nfor slot in self.slots:\n    slot["hovered"] = slot["rect"].collidepoint(mouse)'
            }],
            links: ['inventory-limits', 'mechanics-inventory', 'assets-inventory']
          },
          {
            id: 'roadmap-architecture',
            title: 'Architecture en composants',
            subtitle: 'Séparer input, mouvement, animation, rendu',
            icon: 'code',
            accent: 'violet',
            tags: ['Architecture', 'Refonte'],
            summary: 'Découper Player en composants testables : input, movement, collision, animation, render. Une refonte progressive, pas un big bang.',
            body: `<p><code>Player</code> fait aujourd’hui six choses : lire les entrées, calculer le mouvement, résoudre les collisions, choisir l’animation, découper les sprites et se dessiner. C’est pratique pour un prototype, mais difficile à tester et à étendre.</p>
<div class="table-wrap"><table>
<thead><tr><th>Composant</th><th>Responsabilité</th><th>Entrées / sorties</th></tr></thead>
<tbody>
<tr><td><code>InputState</code></td><td>Lire les touches, exposer <code>dx</code>, <code>dy</code>, actions.</td><td>Clavier → vecteur et booléens.</td></tr>
<tr><td><code>Mover</code></td><td>Vitesse, normalisation, <code>dt</code>.</td><td>Vecteur → déplacement.</td></tr>
<tr><td><code>Collider</code></td><td>Résolution par axe, glissement.</td><td>Rect + déplacement + murs → déplacement corrigé.</td></tr>
<tr><td><code>Animator</code></td><td>État, direction, frame, one-shot.</td><td>Mouvement + flags → image.</td></tr>
<tr><td><code>Renderer</code></td><td>Transformation caméra, blit, cache.</td><td>Image + position → écran.</td></tr>
</tbody></table></div>
<p>La migration peut se faire composant par composant, en gardant <code>Player</code> comme façade. On déplace d’abord les collisions, puis l’animation, puis le rendu. À chaque étape, le jeu doit rester jouable.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Ne pas sur-architecturer :</strong> pour un jeu de cette taille, une façade <code>Player</code> avec quelques méthodes privées bien nommées suffit souvent. Les composants deviennent utiles quand plusieurs entités partagent les mêmes systèmes.</div></div>`,
            code: [{
              title: 'Façade progressive',
              lang: 'python',
              source: 'class Player:\n    def __init__(self, ...):\n        self.input = InputState()\n        self.mover = Mover(speed=350)\n        self.collider = Collider()\n        self.animator = Animator(...)\n        self.renderer = SpriteRenderer(...)\n\n    def update(self, dt, collisions):\n        self.input.poll()\n        move = self.mover.compute(self.input.vector, dt)\n        move = self.collider.resolve(self.rect, move, collisions)\n        self.x += move.x\n        self.y += move.y\n        self.animator.update(self.input.vector, dt)\n\n    def draw(self, screen, camera):\n        self.renderer.draw(screen, camera, self.animator.image, (self.x, self.y))'
            }],
            links: ['quality-code-review', 'org-conventions', 'roadmap-tests']
          },
          {
            id: 'roadmap-content',
            title: 'Contenu & gameplay',
            subtitle: 'Objectifs, interactions, carte plus grande',
            icon: 'gamepad',
            accent: 'amber',
            tags: ['Gameplay', 'Contenu'],
            summary: 'Une fois les fondations solides : objectifs, ramassage, dialogues, zones, ennemis éventuels, carte plus grande.',
            body: `<p>Le prototype ne définit pas encore de boucle de jeu. Voici des pistes par ordre de complexité :</p>
<div class="table-wrap"><table>
<thead><tr><th>Idée</th><th>Complexité</th><th>Ce qu’il faut ajouter</th></tr></thead>
<tbody>
<tr><td>Ramasser la lanterne au sol</td><td>Faible</td><td>Un objet interactif, une hitbox, une touche <kbd>F</kbd> contextuelle.</td></tr>
<tr><td>Zones d’ombre à éclairer</td><td>Moyenne</td><td>Un masque d’obscurité, un halo, une condition de visibilité.</td></tr>
<tr><td>PNJ & dialogues</td><td>Moyenne</td><td>Un système de texte, des portraits, une machine à états.</td></tr>
<tr><td>Quêtes simples</td><td>Moyenne</td><td>Un journal, des objectifs, des récompenses.</td></tr>
<tr><td>Carte plus grande</td><td>Moyenne</td><td>Streaming ou chargement par zone, collisions, minimap.</td></tr>
<tr><td>Ennemis</td><td>Élevée</td><td>IA, pathfinding, combat, dégâts, feedback.</td></tr>
<tr><td>Inventaire & crafting</td><td>Élevée</td><td>Objets, recettes, stacks, interface.</td></tr>
</tbody></table></div>
<p>La lanterne est le meilleur fil narratif : elle justifie l’exploration, l’obscurité et la progression. Un jeu court peut tenir sur « trouver la lanterne, traverser la forêt, atteindre un lieu éclairé ».</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Avant d’ajouter du contenu, fixez une <strong>boucle de 30 secondes</strong> : ce que le joueur fait, ce qu’il obtient, ce qui change. Si cette boucle n’est pas amusante, plus de contenu ne la sauvera pas.</div></div>`,
            links: ['overview-genre', 'roadmap-lantern', 'roadmap-release']
          },
          {
            id: 'roadmap-tests',
            title: 'Tests & outillage',
            subtitle: 'pytest, mode headless, lint, formatage',
            icon: 'check',
            accent: 'green',
            tags: ['Tests', 'Outils'],
            summary: 'Mettre en place pytest avec SDL dummy, ruff pour le lint, black pour le formatage et un script de vérification.',
            body: `<p>Le projet n’a aucun test. Les fonctions les plus faciles à tester sont pures ou presque : découpage de feuille, table de directions, résolution de collision, transformation caméra, extraction de collisions.</p>
<div class="table-wrap"><table>
<thead><tr><th>Outil</th><th>Rôle</th><th>Commande</th></tr></thead>
<tbody>
<tr><td><code>pytest</code></td><td>Tests unitaires.</td><td><code>pytest -q</code></td></tr>
<tr><td><code>ruff</code></td><td>Lint et imports.</td><td><code>ruff check .</code></td></tr>
<tr><td><code>black</code></td><td>Formatage.</td><td><code>black modules</code></td></tr>
<tr><td><code>SDL_VIDEODRIVER=dummy</code></td><td>Pygame sans fenêtre.</td><td>Variable d’environnement.</td></tr>
</tbody></table></div>
<p>Un test de non-régression utile : charger chaque TMX du projet et vérifier qu’il produit le nombre attendu de collisions. Cela détecte immédiatement un calque renommé ou un tileset déplacé.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Attention :</strong> <code>pygame.init()</code> et <code>set_mode</code> doivent être appelés avant tout <code>convert_alpha()</code>. En mode dummy, utilisez une surface 1 × 1.</div></div>`,
            code: [{
              title: 'conftest.py',
              lang: 'python',
              source: 'import os\nos.environ["SDL_VIDEODRIVER"] = "dummy"\nos.environ["SDL_AUDIODRIVER"] = "dummy"\n\nimport pygame\nimport pytest\n\n@pytest.fixture(scope="session", autouse=True)\ndef pygame_session():\n    pygame.init()\n    pygame.display.set_mode((1, 1))\n    yield\n    pygame.quit()'
            }, {
              title: 'Test de chargement de carte',
              lang: 'python',
              source: 'from map import Map\nfrom settings import maps_folder_placeholder\n\ndef test_forest_collisions():\n    m = Map(maps_folder_placeholder / "forest_path_map.tmx")\n    assert m.tmxData.width == 24\n    assert m.tmxData.height == 16\n    assert len(m.collisions) == 0  # à mettre à jour après ajout'
            }],
            links: ['quality-tests', 'roadmap-architecture', 'org-launch']
          },
          {
            id: 'roadmap-release',
            title: 'Checklist de publication',
            subtitle: 'Licences, build, README, crédits',
            icon: 'rocket',
            accent: 'red',
            tags: ['Release', 'Légal'],
            summary: 'Avant de publier : vérifier les licences des assets, exclure les packs du dépôt, créer un exécutable, écrire un README et créditer.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Point</th><th>Détail</th></tr></thead>
<tbody>
<tr><td>1</td><td>Licences</td><td>Forest Ground Lite : pas de redistribution des fichiers, pas de dépôt public. Harvest : non commercial.</td></tr>
<tr><td>2</td><td><code>.gitignore</code></td><td>Exclure <code>assets/maps/placeholder_test_zone/</code> si le dépôt est public.</td></tr>
<tr><td>3</td><td>Crédits</td><td>« Tileset by judgemon21 » et SnowHexi pour Harvest.</td></tr>
<tr><td>4</td><td>Build</td><td>PyInstaller ou cx_Freeze, inclure les assets, tester sur une machine vierge.</td></tr>
<tr><td>5</td><td>README</td><td>Installation, contrôles, structure, crédits, licence du code.</td></tr>
<tr><td>6</td><td>Sauvegarde</td><td>Décider si le jeu sauvegarde ; sinon, documenter.</td></tr>
<tr><td>7</td><td>Résolution</td><td>Vérifier 800 × 600 et le plein écran.</td></tr>
<tr><td>8</td><td>Performance</td><td>Tester sur une machine modeste, vérifier les 60 FPS.</td></tr>
<tr><td>9</td><td>Accessibilité</td><td>Remappage des touches, contraste, mouvement réduit.</td></tr>
<tr><td>10</td><td>Version</td><td>Tag Git, journal des modifications.</td></tr>
</tbody></table></div>
<p>Le point le plus souvent oublié est le build : un jeu qui fonctionne dans l’environnement de développement peut échouer ailleurs à cause des chemins relatifs et des tilesets externes. Testez toujours sur une copie propre, sans le dossier Downloads.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Ne publiez pas les assets :</strong> le pack forestier interdit explicitement l’upload sur un dépôt public. Publiez le code et un build qui contient les assets intégrés, ou obtenez une licence adaptée.</div></div>`,
            code: [{
              title: 'Build PyInstaller',
              lang: 'bash',
              source: 'pyinstaller --noconfirm --windowed --name LUMEN ^\n  --add-data "assets;assets" ^\n  modules/main.py\n\n# Le dossier dist/LUMEN contient l\'exécutable et les assets.'
            }],
            links: ['assets-licenses', 'org-git', 'roadmap-tests']
          }
        ]
      },

      /* ============================================================
         BRANCHE 8 — GUIDE D’UTILISATION
         ============================================================ */
      {
        id: 'guide',
        title: 'Guide d’utilisation',
        subtitle: 'Ouvrir, naviguer, modifier, exporter la carte',
        icon: 'book',
        accent: 'sky',
        tags: ['Mode d’emploi', 'Édition'],
        summary: 'Tout ce qu’il faut pour ouvrir la carte, la parcourir au clavier, modifier son contenu et exporter les données.',
        body: `<p>La carte est une application HTML autonome : aucun serveur, aucune dépendance, aucun build. Elle fonctionne en ouvrant <code>index.html</code> dans un navigateur moderne. Ce guide couvre l’ouverture, la navigation, l’édition et l’export.</p>
<div class="table-wrap"><table>
<thead><tr><th>Fichier</th><th>Rôle</th><th>À modifier ?</th></tr></thead>
<tbody>
<tr><td><code>index.html</code></td><td>Structure de l’interface.</td><td>Rarement.</td></tr>
<tr><td><code>styles.css</code></td><td>Thèmes, cartes, panneaux, responsive.</td><td>Pour changer le design.</td></tr>
<tr><td><code>app.js</code></td><td>Moteur : rendu, recherche, édition, export.</td><td>Pour changer le comportement.</td></tr>
<tr><td><code>data.js</code></td><td>Contenu de la carte.</td><td><strong>Oui, c’est ici.</strong></td></tr>
<tr><td><code>previews/</code></td><td>Aperçus d’assets.</td><td>Pour remplacer une image.</td></tr>
</tbody></table></div>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div><strong>Le plus simple :</strong> double-cliquez sur <code>index.html</code>. Si votre navigateur bloque <code>localStorage</code> en <code>file://</code>, lancez un petit serveur local.</div></div>`,
        children: [
          {
            id: 'guide-start',
            title: 'Ouvrir la carte',
            subtitle: 'Double-clic ou serveur local',
            icon: 'play',
            accent: 'green',
            tags: ['Démarrage'],
            summary: 'Ouvrez index.html directement, ou lancez python -m http.server dans le dossier mindmap pour éviter les restrictions file://.',
            body: `<h4>Méthode 1 — double-clic</h4>
<p>Ouvrez <code>C:\\Users\\ocabe\\Desktop\\LUMEN\\mindmap\\index.html</code>. Le navigateur charge <code>styles.css</code>, <code>data.js</code>, <code>app.js</code> et les images de <code>previews/</code>. Tout est local.</p>
<h4>Méthode 2 — serveur local</h4>
<p>Si les images ne s’affichent pas ou si <code>localStorage</code> est bloqué, servez le dossier :</p>
<pre class="tree">cd C:\\Users\\ocabe\\Desktop\\LUMEN\\mindmap
python -m http.server 8000</pre>
<p>Puis ouvrez <code>http://localhost:8000</code>. Cette méthode est aussi plus proche d’un déploiement réel.</p>
<h4>Compatibilité</h4>
<div class="table-wrap"><table>
<thead><tr><th>Navigateur</th><th>Attendu</th></tr></thead>
<tbody>
<tr><td>Chrome / Edge récent</td><td>Complet.</td></tr>
<tr><td>Firefox récent</td><td>Complet.</td></tr>
<tr><td>Safari récent</td><td>Complet, quelques différences de rendu.</td></tr>
<tr><td>Internet Explorer</td><td>Non supporté.</td></tr>
</tbody></table></div>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Ne déplacez pas <code>index.html</code> seul :</strong> il dépend de <code>styles.css</code>, <code>data.js</code>, <code>app.js</code> et <code>previews/</code>. Déplacez le dossier <code>mindmap/</code> entier.</div></div>`,
            code: [{
              title: 'Serveur local',
              lang: 'bash',
              source: 'cd C:\\Users\\ocabe\\Desktop\\LUMEN\\mindmap\npython -m http.server 8000\n\n# http://localhost:8000'
            }],
            links: ['guide-reading', 'guide-troubleshooting', 'org-tree']
          },
          {
            id: 'guide-reading',
            title: 'Lire la carte',
            subtitle: 'Branches, couleurs, badges et progression',
            icon: 'eye',
            accent: 'teal',
            tags: ['Navigation'],
            summary: 'Chaque branche a une couleur, chaque fiche un résumé, des tags, des méthodes, du code et des liens. La progression mesure les fiches ouvertes.',
            body: `<p>La carte se lit de gauche à droite :</p>
<ol>
  <li><strong>Racine</strong> : LUMEN, à gauche.</li>
  <li><strong>Branches</strong> : Vue d’ensemble, Organisation, Modules, Mécaniques, Assets, Qualité, Feuille de route, Guide, Référence.</li>
  <li><strong>Feuilles</strong> : fiches détaillées, méthodes, sous-systèmes.</li>
</ol>
<p>Chaque carte affiche un titre, un sous-titre, une icône colorée et éventuellement un compteur d’enfants. La couleur d’accent indique la famille :</p>
<div class="table-wrap"><table>
<thead><tr><th>Couleur</th><th>Famille</th><th>Exemples</th></tr></thead>
<tbody>
<tr><td><span class="badge gold">Or</span></td><td>Vue d’ensemble, repères</td><td>Racine, état du projet.</td></tr>
<tr><td><span class="badge" style="color:var(--teal)">Teal</span></td><td>Organisation, guide</td><td>Arborescence, lancement.</td></tr>
<tr><td><span class="badge" style="color:var(--green)">Vert</span></td><td>Carte, assets naturels</td><td><code>map.py</code>, forêt.</td></tr>
<tr><td><span class="badge" style="color:var(--violet)">Violet</span></td><td>Mécaniques, animation</td><td>Boucle, déplacement.</td></tr>
<tr><td><span class="badge" style="color:var(--red)">Rouge</span></td><td>Limites, qualité</td><td>Bugs, erreurs.</td></tr>
<tr><td><span class="badge" style="color:var(--lime)">Lime</span></td><td>Feuille de route</td><td>Plan d’action.</td></tr>
</tbody></table></div>
<p>Le bandeau supérieur contient la recherche, la progression, le niveau de profondeur, le thème et le bouton <strong>Données</strong>. Le bandeau inférieur affiche le nombre de modules, nœuds, méthodes et assets.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Progression :</strong> l’anneau compte les fiches ouvertes. Il ne se réinitialise pas automatiquement ; utilisez <strong>Données → Réinitialiser</strong> pour repartir de zéro.</div></div>`,
            links: ['guide-shortcuts', 'guide-edit-ui', 'overview']
          },
          {
            id: 'guide-shortcuts',
            title: 'Raccourcis',
            subtitle: 'Clavier, souris et profondeur',
            icon: 'gamepad',
            accent: 'violet',
            tags: ['Raccourcis'],
            summary: 'Recherche avec /, navigation aux flèches, Entrée pour ouvrir, Espace pour replier, F pour ajuster, +/- pour zoomer.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Touche</th><th>Action</th></tr></thead>
<tbody>
<tr><td><kbd>/</kbd></td><td>Ouvrir la recherche.</td></tr>
<tr><td><kbd>←</kbd></td><td>Replier le nœud sélectionné.</td></tr>
<tr><td><kbd>→</kbd></td><td>Déplier le nœud sélectionné.</td></tr>
<tr><td><kbd>↑</kbd> / <kbd>↓</kbd></td><td>Frère précédent / suivant.</td></tr>
<tr><td><kbd>Entrée</kbd></td><td>Ouvrir la fiche.</td></tr>
<tr><td><kbd>Espace</kbd></td><td>Replier / déplier.</td></tr>
<tr><td><kbd>F</kbd></td><td>Ajuster la vue.</td></tr>
<tr><td><kbd>+</kbd> / <kbd>−</kbd></td><td>Zoomer / dézoomer.</td></tr>
<tr><td><kbd>0</kbd></td><td>Zoom à 100 %.</td></tr>
<tr><td><kbd>E</kbd></td><td>Modifier le nœud sélectionné.</td></tr>
<tr><td><kbd>C</kbd></td><td>Copier le lien du nœud.</td></tr>
<tr><td><kbd>?</kbd></td><td>Ouvrir l’aide.</td></tr>
<tr><td><kbd>Échap</kbd></td><td>Fermer la fiche, la recherche ou la modale.</td></tr>
</tbody></table></div>
<div class="table-wrap"><table>
<thead><tr><th>Souris</th><th>Action</th></tr></thead>
<tbody>
<tr><td>Clic</td><td>Ouvrir une fiche.</td></tr>
<tr><td>Molette</td><td>Zoomer autour du curseur.</td></tr>
<tr><td>Glisser</td><td>Déplacer la carte.</td></tr>
<tr><td>Double-clic</td><td>Replier / déplier.</td></tr>
<tr><td>Chevron</td><td>Déplier les enfants.</td></tr>
</tbody></table></div>
<p>Le bouton <strong>Niv. 1 / 2 / 3 / Tout</strong> règle le nombre de niveaux visibles. <strong>Niv. 1</strong> montre la racine et les branches ; <strong>Tout</strong> déplie l’intégralité de la carte, ce qui peut être dense.</p>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Les raccourcis sont ignorés quand le curseur est dans un champ de texte, pour ne pas gêner la saisie.</div></div>`,
            links: ['guide-reading', 'guide-edit-ui', 'quality-accessibility']
          },
          {
            id: 'guide-edit-ui',
            title: 'Modifier une fiche',
            subtitle: 'Bouton Modifier, formulaire, localStorage',
            icon: 'edit',
            accent: 'amber',
            tags: ['Édition'],
            summary: 'Le bouton Modifier ouvre un formulaire pour le titre, le sous-titre, les tags, le résumé, le corps HTML et les codes. Les changements sont stockés localement.',
            body: `<p>Pour modifier une fiche :</p>
<ol>
  <li>Cliquez sur une carte pour ouvrir le panneau de détail.</li>
  <li>Cliquez sur <strong>Modifier</strong> (ou appuyez sur <kbd>E</kbd>).</li>
  <li>Modifiez les champs : titre, sous-titre, icône, accent, tags, résumé, corps HTML.</li>
  <li>Ajoutez ou supprimez des blocs de code.</li>
  <li>Enregistrez.</li>
</ol>
<p>Les modifications sont conservées dans <code>localStorage</code>, sous la clé <code>lumen.mindmap.data.v1</code>. Elles survivent au rechargement de la page, mais restent propres à ce navigateur et à ce profil.</p>
<div class="table-wrap"><table>
<thead><tr><th>Champ</th><th>Type</th><th>Remarque</th></tr></thead>
<tbody>
<tr><td>Titre</td><td>Texte</td><td>Affiché sur la carte.</td></tr>
<tr><td>Sous-titre</td><td>Texte</td><td>Affiché sous le titre.</td></tr>
<tr><td>Icône</td><td>Liste</td><td>Une des icônes disponibles.</td></tr>
<tr><td>Accent</td><td>Liste</td><td>Couleur de la carte.</td></tr>
<tr><td>Tags</td><td>Texte séparé par des virgules</td><td>Affichés en badges.</td></tr>
<tr><td>Résumé</td><td>Texte court</td><td>Visible dans la fiche et la recherche.</td></tr>
<tr><td>Corps</td><td>HTML</td><td>Nettoyé avant affichage.</td></tr>
<tr><td>Code</td><td>Blocs titre / langage / source</td><td>Colorés par le surligneur intégré.</td></tr>
</tbody></table></div>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Pour rendre les changements permanents :</strong> ouvrez <strong>Données → Télécharger data.js</strong>, puis remplacez <code>mindmap/data.js</code> par le fichier téléchargé. Sinon, un autre navigateur ne verra pas vos modifications.</div></div>`,
            links: ['guide-edit-data', 'guide-import-export', 'guide-json']
          },
          {
            id: 'guide-edit-data',
            title: 'Modifier data.js',
            subtitle: 'La source de vérité, éditable à la main',
            icon: 'code',
            accent: 'lime',
            tags: ['Édition', 'Code'],
            summary: 'data.js est un objet JavaScript window.LUMEN_MINDMAP = { meta, root }. Chaque nœud peut avoir des enfants, du HTML, des méthodes, du code et des assets.',
            body: `<p><code>data.js</code> est la source par défaut. Il contient un seul objet :</p>
<pre class="tree">window.LUMEN_MINDMAP = {
  meta: { title, subtitle, version, ... },
  root: { id, title, children: [ ... ] }
};</pre>
<p>Pour ajouter une fiche, dupliquez un nœud existant et changez son <code>id</code> (unique), son titre et son contenu. Placez-le dans le tableau <code>children</code> du parent voulu.</p>
<div class="table-wrap"><table>
<thead><tr><th>Règle</th><th>Détail</th></tr></thead>
<tbody>
<tr><td><code>id</code> unique</td><td>Utilisé par les liens, la recherche et le rendu.</td></tr>
<tr><td>Guillemets</td><td>Les textes français utilisent des apostrophes typographiques (’), pas des quotes droites.</td></tr>
<tr><td>Template literals</td><td>Le corps HTML est entre backticks. Les backticks internes doivent être échappés.</td></tr>
<tr><td>Code Python</td><td>Chaînes avec <code>\\n</code> pour les retours à la ligne, quotes simples échappées.</td></tr>
<tr><td>Liens</td><td><code>links: ['autre-id']</code> pointe vers des fiches existantes.</td></tr>
</tbody></table></div>
<p>Après une modification manuelle, rechargez la page. Si <code>localStorage</code> contient une ancienne version, elle peut masquer le fichier : cliquez sur <strong>Réinitialiser</strong> ou videz le stockage du site.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Validez la syntaxe :</strong> une virgule manquante ou un backtick non fermé empêche tout le fichier de se charger. Utilisez <code>node --check data.js</code> après chaque édition.</div></div>`,
            code: [{
              title: 'Squelette d’un nœud',
              lang: 'javascript',
              source: '{\n  id: "ma-fiche",\n  title: "Ma fiche",\n  subtitle: "Un sous-titre court",\n  icon: "info",\n  accent: "teal",\n  tags: ["Exemple"],\n  summary: "Résumé affiché dans la recherche et la fiche.",\n  body: `<p>Contenu HTML de la fiche.</p>`,\n  code: [{\n    title: "Exemple",\n    lang: "python",\n    source: "print(\\"bonjour\\")"\n  }],\n  links: ["modules-main"],\n  children: []\n}'
            }],
            links: ['guide-json', 'guide-import-export', 'quality-security']
          },
          {
            id: 'guide-json',
            title: 'Structure des données',
            subtitle: 'Tous les champs d’un nœud',
            icon: 'database',
            accent: 'indigo',
            tags: ['Schéma', 'JSON'],
            summary: 'Un nœud accepte id, title, subtitle, icon, accent, tags, summary, body, method, code, assets, links et children.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Champ</th><th>Type</th><th>Requis</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>id</code></td><td>string</td><td>Oui</td><td>Identifiant unique, utilisé par les liens.</td></tr>
<tr><td><code>title</code></td><td>string</td><td>Oui</td><td>Titre de la carte.</td></tr>
<tr><td><code>subtitle</code></td><td>string</td><td>Non</td><td>Sous-titre.</td></tr>
<tr><td><code>icon</code></td><td>string</td><td>Non</td><td>Nom d’icône (<code>book</code>, <code>code</code>, <code>map</code>…).</td></tr>
<tr><td><code>accent</code></td><td>string</td><td>Non</td><td><code>gold</code>, <code>teal</code>, <code>violet</code>, <code>red</code>, <code>green</code>, <code>lime</code>, <code>sky</code>, <code>rose</code>, <code>amber</code>, <code>indigo</code>, <code>orange</code>, <code>slate</code>.</td></tr>
<tr><td><code>tags</code></td><td>string[]</td><td>Non</td><td>Badges affichés dans la fiche.</td></tr>
<tr><td><code>summary</code></td><td>string</td><td>Non</td><td>Résumé court, indexé par la recherche.</td></tr>
<tr><td><code>body</code></td><td>string HTML</td><td>Non</td><td>Contenu de la fiche.</td></tr>
<tr><td><code>method</code></td><td>object</td><td>Non</td><td><code>sig</code>, <code>params</code>, <code>returns</code>.</td></tr>
<tr><td><code>code</code></td><td>array</td><td>Non</td><td><code>{ title, lang, source }</code>.</td></tr>
<tr><td><code>assets</code></td><td>array</td><td>Non</td><td><code>{ src, caption, wide }</code>.</td></tr>
<tr><td><code>links</code></td><td>string[]</td><td>Non</td><td>IDs de fiches liées.</td></tr>
<tr><td><code>children</code></td><td>node[]</td><td>Non</td><td>Sous-fiches.</td></tr>
</tbody></table></div>
<h4>Exemple de méthode</h4>
<pre class="tree">method: {
  sig: "Player.UpdatePlayer(self, dt, tmxData, collisions)",
  params: [
    ["dt", "float", "Temps écoulé en secondes."],
    ["tmxData", "TiledMap", "Carte pytmx."],
    ["collisions", "list[Rect]", "Rectangles solides."]
  ],
  returns: "None — met à jour position, animation et hitbox."
}</pre>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>HTML autorisé :</strong> titres, paragraphes, listes, tableaux, <code>pre</code>, <code>code</code>, <code>kbd</code>, badges et callouts. Les scripts, iframes et attributs <code>on*</code> sont supprimés.</div></div>`,
            links: ['guide-edit-data', 'guide-import-export', 'quality-security']
          },
          {
            id: 'guide-import-export',
            title: 'Importer & exporter',
            subtitle: 'data.js, JSON, Markdown, réinitialisation',
            icon: 'download',
            accent: 'teal',
            tags: ['Export', 'Import'],
            summary: 'Le menu Données permet de télécharger data.js, un JSON ou un Markdown, d’importer un fichier et de réinitialiser.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Action</th><th>Résultat</th><th>Usage</th></tr></thead>
<tbody>
<tr><td><strong>Télécharger data.js</strong></td><td>Fichier JavaScript avec <code>window.LUMEN_MINDMAP = {...};</code></td><td>Remplacer la source.</td></tr>
<tr><td><strong>JSON</strong></td><td>Objet <code>{ meta, root }</code>.</td><td>Archiver, versionner, réutiliser.</td></tr>
<tr><td><strong>Markdown</strong></td><td>Plan textuel de la carte.</td><td>Documentation, relecture, impression.</td></tr>
<tr><td><strong>Importer un fichier</strong></td><td>Charge un <code>.json</code>, <code>.js</code> ou <code>.txt</code>.</td><td>Restaurer une sauvegarde.</td></tr>
<tr><td><strong>Réinitialiser</strong></td><td>Supprime <code>localStorage</code> et recharge <code>data.js</code>.</td><td>Revenir à la source.</td></tr>
</tbody></table></div>
<p>L’import accepte un JSON complet ou un fichier <code>data.js</code>. Le parseur détecte le préfixe <code>window.LUMEN_MINDMAP =</code> et extrait l’objet. Si le fichier est invalide, un message d’erreur s’affiche et les données actuelles sont conservées.</p>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Sauvegardez avant d’importer :</strong> l’import remplace la carte courante. Téléchargez d’abord un <code>data.js</code> si vous avez des modifications non exportées.</div></div>`,
            code: [{
              title: 'Format exporté',
              lang: 'javascript',
              source: 'window.LUMEN_MINDMAP = {\n  meta: {\n    title: "LUMEN — Carte mentale",\n    subtitle: "Code, mécaniques et assets",\n    version: "1.0"\n  },\n  root: {\n    id: "root",\n    title: "LUMEN",\n    children: [ /* ... */ ]\n  }\n};'
            }],
            links: ['guide-edit-ui', 'guide-json', 'quality-security']
          },
          {
            id: 'guide-troubleshooting',
            title: 'Dépannage',
            subtitle: 'Page blanche, images manquantes, modifications perdues',
            icon: 'warning',
            accent: 'red',
            tags: ['Dépannage'],
            summary: 'Les problèmes courants : erreur JavaScript dans data.js, images absentes, localStorage prioritaire, zoom perdu, thème.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Symptôme</th><th>Cause probable</th><th>Solution</th></tr></thead>
<tbody>
<tr><td>Page blanche</td><td>Erreur de syntaxe dans <code>data.js</code>.</td><td>Ouvrir la console (F12) et lire l’erreur ; <code>node --check data.js</code>.</td></tr>
<tr><td>« LUMEN_MINDMAP is not defined »</td><td><code>data.js</code> n’est pas chargé ou plante avant la fin.</td><td>Vérifier l’ordre des scripts et la syntaxe.</td></tr>
<tr><td>Images cassées</td><td>Chemins relatifs ou dossier <code>previews/</code> déplacé.</td><td>Conserver la structure du dossier.</td></tr>
<tr><td>Modifications absentes</td><td><code>localStorage</code> contient une ancienne version.</td><td><strong>Données → Réinitialiser</strong>.</td></tr>
<tr><td>Modifications perdues</td><td>Navigation privée ou nettoyage du stockage.</td><td>Exporter <code>data.js</code> régulièrement.</td></tr>
<tr><td>Recherche vide</td><td>Accents ou casse.</td><td>La recherche est insensible à la casse et aux accents.</td></tr>
<tr><td>Zoom étrange</td><td>Vue déplacée.</td><td><kbd>F</kbd> pour ajuster, <kbd>0</kbd> pour 100 %.</td></tr>
<tr><td>Thème clair illisible</td><td>Contraste local.</td><td>Basculer le thème ; vérifier les couleurs personnalisées.</td></tr>
<tr><td>Impression incomplète</td><td>Profondeur repliée.</td><td>Choisir <strong>Tout</strong> avant d’imprimer.</td></tr>
</tbody></table></div>
<h4>Vérifier data.js</h4>
<pre class="tree">node --check C:\\Users\\ocabe\\Desktop\\LUMEN\\mindmap\\data.js</pre>
<p>Pour un contrôle plus complet, chargez le fichier dans Node avec un objet <code>window</code> factice et vérifiez que la racine existe :</p>
<pre class="tree">node -e "global.window={}; require('./data.js'); console.log(window.LUMEN_MINDMAP.root.title)"</pre>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>En cas de doute, ouvrez la console du navigateur : les erreurs indiquent la ligne exacte du fichier fautif.</div></div>`,
            links: ['guide-start', 'guide-edit-data', 'quality-errors']
          },
          {
            id: 'guide-faq',
            title: 'Questions fréquentes',
            subtitle: 'Ce que les gens demandent en premier',
            icon: 'info',
            accent: 'slate',
            tags: ['FAQ'],
            summary: 'Faut-il un serveur ? Comment ajouter une branche ? Peut-on imprimer ? La carte fonctionne-t-elle hors ligne ?',
            body: `<h4>Faut-il un serveur ?</h4>
<p>Non. <code>index.html</code> fonctionne en <code>file://</code>. Un serveur local est utile si le navigateur bloque <code>localStorage</code> ou les images.</p>
<h4>Comment ajouter une branche ?</h4>
<p>Ajoutez un nœud dans <code>root.children</code> de <code>data.js</code>, avec un <code>id</code> unique et un tableau <code>children</code>. Rechargez la page.</p>
<h4>Comment ajouter une méthode ?</h4>
<p>Ajoutez un enfant au nœud du module, avec un champ <code>method</code> et éventuellement un bloc <code>code</code>. Le panneau de détail affichera la signature et les paramètres.</p>
<h4>Peut-on imprimer la carte ?</h4>
<p>Oui. La feuille de style contient des règles d’impression. Dépliez la profondeur voulue, puis <kbd>Ctrl</kbd> + <kbd>P</kbd>. Les cartes et les connecteurs sont simplifiés pour le papier.</p>
<h4>La carte fonctionne-t-elle hors ligne ?</h4>
<p>Oui, tout est local : aucun CDN, aucune police distante, aucune requête réseau. Les polices sont celles du système.</p>
<h4>Puis-je réutiliser la carte pour un autre projet ?</h4>
<p>Oui. Remplacez le contenu de <code>data.js</code> et les aperçus. L’interface est générique. Vérifiez seulement les licences des images que vous ajoutez.</p>
<h4>Pourquoi les modifications ne sont-elles pas dans le fichier ?</h4>
<p>L’édition intégrée écrit dans <code>localStorage</code>, pas dans <code>data.js</code> (un navigateur ne peut pas écrire sur le disque). Exportez puis remplacez le fichier.</p>
<div class="callout info"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span><div><strong>Données personnelles :</strong> la carte ne collecte rien. Tout reste dans le navigateur et dans les fichiers locaux.</div></div>`,
            links: ['guide-start', 'guide-edit-data', 'guide-troubleshooting']
          }
        ]
      },

      /* ============================================================
         BRANCHE 9 — RÉFÉRENCE
         ============================================================ */
      {
        id: 'reference',
        title: 'Référence',
        subtitle: 'Glossaire, aide-mémoire, API, fichiers, ressources',
        icon: 'database',
        accent: 'slate',
        tags: ['Référence', 'Annexes'],
        summary: 'Les annexes : vocabulaire, aide-mémoire Pygame, tableau de toutes les méthodes, index des fichiers, ressources externes et crédits.',
        body: `<p>Cette branche est conçue pour être consultée rapidement, sans relire les fiches détaillées. Elle rassemble le vocabulaire, les signatures, les formules et les liens utiles.</p>
<div class="table-wrap"><table>
<thead><tr><th>Fiche</th><th>Contenu</th><th>Quand l’utiliser</th></tr></thead>
<tbody>
<tr><td>Glossaire</td><td>Définitions des termes techniques.</td><td>Un mot inconnu dans une fiche.</td></tr>
<tr><td>Aide-mémoire</td><td>Formules et appels Pygame courants.</td><td>Écrire du code rapidement.</td></tr>
<tr><td>API</td><td>Toutes les classes et méthodes.</td><td>Retrouver une signature.</td></tr>
<tr><td>Fichiers</td><td>Index des sources et assets.</td><td>Savoir où chercher.</td></tr>
<tr><td>Ressources</td><td>Documentation et outils externes.</td><td>Approfondir.</td></tr>
<tr><td>Crédits</td><td>Auteurs, licences, aperçus.</td><td>Publier ou partager.</td></tr>
</tbody></table></div>`,
        children: [
          {
            id: 'reference-glossary',
            title: 'Glossaire',
            subtitle: 'Les termes du projet, définis simplement',
            icon: 'book',
            accent: 'slate',
            tags: ['Vocabulaire'],
            summary: 'AABB, blit, convert_alpha, delta time, GID, hitbox, lerp, mapScaling, pytmx, surface, tile, TMX, Y-sorting et autres.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Terme</th><th>Définition</th></tr></thead>
<tbody>
<tr><td><strong>AABB</strong></td><td>Rectangle aligné sur les axes (<em>axis-aligned bounding box</em>). Toutes les collisions du jeu sont des AABB.</td></tr>
<tr><td><strong>Alpha</strong></td><td>Canal de transparence d’une image. 0 = invisible, 255 = opaque.</td></tr>
<tr><td><strong>Blit</strong></td><td>Copier une surface sur une autre. C’est l’opération de dessin de base de Pygame.</td></tr>
<tr><td><strong>convert / convert_alpha</strong></td><td>Convertit une surface au format de l’écran pour accélérer les blits. <code>convert_alpha</code> conserve la transparence.</td></tr>
<tr><td><strong>Delta time (dt)</strong></td><td>Temps écoulé depuis la frame précédente, en secondes. Permet un mouvement indépendant du framerate.</td></tr>
<tr><td><strong>Framerate (FPS)</strong></td><td>Nombre d’images par seconde. Le jeu vise 60 FPS.</td></tr>
<tr><td><strong>GID</strong></td><td>Identifiant global d’une tuile dans Tiled. Il encode le tileset et l’index local.</td></tr>
<tr><td><strong>Hitbox</strong></td><td>Rectangle de collision, plus petit que le sprite. Ici 32 × 18 px, aux pieds du personnage.</td></tr>
<tr><td><strong>Lerp</strong></td><td>Interpolation linéaire : <code>a + (b - a) * t</code>. Utilisée pour la caméra.</td></tr>
<tr><td><strong>mapScaling</strong></td><td>Facteur 3 appliqué à la carte et aux collisions, mais pas au joueur.</td></tr>
<tr><td><strong>Nearest-neighbor</strong></td><td>Redimensionnement qui duplique les pixels, adapté au pixel art. C’est ce que fait <code>pygame.transform.scale</code>.</td></tr>
<tr><td><strong>Offset</strong></td><td>Coin supérieur gauche de la vue caméra dans l’espace monde.</td></tr>
<tr><td><strong>One-shot</strong></td><td>Animation jouée une seule fois, puis arrêtée. L’inverse d’une boucle.</td></tr>
<tr><td><strong>Pixel art</strong></td><td>Style graphique à gros pixels, sans lissage.</td></tr>
<tr><td><strong>pytmx</strong></td><td>Bibliothèque Python qui charge les cartes Tiled (TMX) et leurs tilesets (TSX).</td></tr>
<tr><td><strong>Rect</strong></td><td>Rectangle Pygame avec <code>x</code>, <code>y</code>, <code>width</code>, <code>height</code> et des propriétés comme <code>bottom</code>, <code>center</code>.</td></tr>
<tr><td><strong>Row-major</strong></td><td>Lecture de gauche à droite puis de haut en bas. C’est l’ordre de découpage des feuilles.</td></tr>
<tr><td><strong>Surface</strong></td><td>Image en mémoire dans Pygame. L’écran est une surface spéciale.</td></tr>
<tr><td><strong>Tile</strong></td><td>Une case de la carte. Ici 32 × 32 px.</td></tr>
<tr><td><strong>Tileset</strong></td><td>Collection de tuiles et d’objets, décrite par un fichier TSX.</td></tr>
<tr><td><strong>TMX</strong></td><td>Format de carte Tiled (XML).</td></tr>
<tr><td><strong>TSX</strong></td><td>Format de tileset Tiled (XML).</td></tr>
<tr><td><strong>Tunneling</strong></td><td>Traversée d’un mur due à un déplacement par frame plus grand que l’obstacle.</td></tr>
<tr><td><strong>Viewport</strong></td><td>Zone visible de la scène, ici 800 × 600 px.</td></tr>
<tr><td><strong>Y-sorting</strong></td><td>Trier les objets par leur bas de sprite pour simuler la profondeur.</td></tr>
<tr><td><strong>Zoom</strong></td><td>Facteur d’agrandissement de la caméra. Ici 1,4.</td></tr>
</tbody></table></div>`,
            links: ['reference-cheatsheet', 'mechanics-coordinate-spaces']
          },
          {
            id: 'reference-cheatsheet',
            title: 'Aide-mémoire Pygame',
            subtitle: 'Les appels et formules à connaître',
            icon: 'terminal',
            accent: 'teal',
            tags: ['Pygame', 'Formules'],
            summary: 'Initialisation, boucle, surfaces, Rect, transformations, dessin, clavier, formules de normalisation, lerp et clamp.',
            body: `<h4>Initialisation</h4>
<pre class="tree">import pygame
pygame.init()
screen = pygame.display.set_mode((800, 600))
clock = pygame.time.Clock()</pre>
<h4>Boucle</h4>
<pre class="tree">running = True
while running:
    dt = min(clock.tick(60) / 1000, 0.05)
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    screen.fill((0, 0, 0))
    # update + draw
    pygame.display.flip()
pygame.quit()</pre>
<h4>Images</h4>
<pre class="tree">image = pygame.image.load("sprite.png").convert_alpha()
scaled = pygame.transform.scale(image, (w, h))
rect = image.get_rect()
sub = sheet.subsurface(pygame.Rect(x, y, w, h))</pre>
<h4>Rect</h4>
<pre class="tree">r = pygame.Rect(x, y, w, h)
r.colliderect(other)
r.collidepoint(mouse)
r.collidelist(list_of_rects)
r.center, r.bottom, r.topleft</pre>
<h4>Dessin</h4>
<pre class="tree">pygame.draw.rect(screen, (0, 0, 255), rect, 2)
pygame.draw.circle(screen, color, center, radius)
screen.blit(image, (x, y))
screen.blit(light, pos, special_flags=pygame.BLEND_RGBA_ADD)</pre>
<h4>Clavier</h4>
<pre class="tree">keys = pygame.key.get_pressed()
if keys[pygame.K_z]:
    ...

if event.type == pygame.KEYDOWN and event.key == pygame.K_e:
    ...</pre>
<h4>Formules</h4>
<pre class="tree"># Normalisation
length = math.sqrt(dx*dx + dy*dy)
dx, dy = dx / length, dy / length

# Lerp
value = a + (b - a) * t

# Lerp indépendant du framerate
t = 1 - math.exp(-k * dt)

# Clamp
value = min(max(value, lo), hi)

# Écran
sx = (wx - offset.x) * zoom
sy = (wy - offset.y) * zoom</pre>
<div class="callout tip"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.5 1.5-1.5 2.5h-4c0-1-.7-1.7-1.5-2.5Z"/></svg></span><div>Pour le pixel art, toujours <code>transform.scale</code> (nearest), jamais <code>smoothscale</code>.</div></div>`,
            links: ['reference-api', 'reference-glossary', 'quality-tests']
          },
          {
            id: 'reference-api',
            title: 'API du projet',
            subtitle: 'Toutes les classes et méthodes, en un tableau',
            icon: 'code',
            accent: 'indigo',
            tags: ['API', 'Signatures'],
            summary: 'Les 13 méthodes documentées : Player, Animation, SpriteSheetCutter, Camera, Map et Inventory, avec leur signature et leur rôle.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Classe</th><th>Méthode</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>Player</code></td><td><code>__init__(x, y)</code></td><td>Charge les animations, crée le rect, initialise l’état.</td></tr>
<tr><td><code>Player</code></td><td><code>UpdatePlayer(dt, tmxData, collisions)</code></td><td>Entrées, mouvement, collisions, animation.</td></tr>
<tr><td><code>Player</code></td><td><code>DrawPlayer(screen, camera)</code></td><td>Applique la caméra et blitte la frame courante.</td></tr>
<tr><td><code>Animation</code></td><td><code>__init__(animationList)</code></td><td>Construit la structure animations → directions → frames.</td></tr>
<tr><td><code>SpriteSheetCutter</code></td><td><code>__init__(path, width, height, frameNumber=8)</code></td><td>Découpe une feuille en frames row-major.</td></tr>
<tr><td><code>Camera</code></td><td><code>__init__(width, height)</code></td><td>Offset, zoom, centre, lissage.</td></tr>
<tr><td><code>Camera</code></td><td><code>UpdateCamera(target)</code></td><td>Calcule la cible et lisse l’offset.</td></tr>
<tr><td><code>Camera</code></td><td><code>Apply(position, image=None)</code></td><td>Transforme Rect, position ou image vers l’écran.</td></tr>
<tr><td><code>Map</code></td><td><code>__init__(tmxMapPath)</code></td><td>Charge le TMX, compose la surface, extrait les collisions.</td></tr>
<tr><td><code>Map</code></td><td><code>DrawMap(screen, camera)</code></td><td>Met à l’échelle si besoin et blitte la carte.</td></tr>
<tr><td><code>Map</code></td><td><code>DrawCollisions(screen, camera)</code></td><td>Dessine les rectangles de collision (debug).</td></tr>
<tr><td><code>Inventory</code></td><td><code>__init__(x, y, slotWidth, slotHeight)</code></td><td>Charge et réduit le panneau.</td></tr>
<tr><td><code>Inventory</code></td><td><code>DrawInventory(screen)</code></td><td>Blitte le panneau à position fixe.</td></tr>
</tbody></table></div>
<h4>Constantes et valeurs</h4>
<div class="table-wrap"><table>
<thead><tr><th>Nom</th><th>Valeur</th><th>Fichier</th></tr></thead>
<tbody>
<tr><td>Fenêtre</td><td>800 × 600</td><td><code>main.py</code></td></tr>
<tr><td>Vitesse</td><td>350 px/s</td><td><code>player.py</code></td></tr>
<tr><td>Sprite</td><td>84 × 84</td><td><code>player.py</code></td></tr>
<tr><td>Hitbox</td><td>32 × 18, offset (26, 56)</td><td><code>player.py</code></td></tr>
<tr><td>Animation</td><td>10 FPS</td><td><code>player.py</code></td></tr>
<tr><td>Frames chargées</td><td>8</td><td><code>player.py</code></td></tr>
<tr><td>Zoom</td><td>1,4</td><td><code>camera.py</code></td></tr>
<tr><td>Lissage</td><td>0,10 / frame</td><td><code>camera.py</code></td></tr>
<tr><td>mapScaling</td><td>3</td><td><code>map.py</code></td></tr>
<tr><td>Inventaire</td><td>0,3</td><td><code>inventory.py</code></td></tr>
<tr><td>Carte</td><td>24 × 16, tuiles 32</td><td><code>forest_path_map.tmx</code></td></tr>
</tbody></table></div>`,
            links: ['reference-files', 'modules', 'reference-cheatsheet']
          },
          {
            id: 'reference-files',
            title: 'Index des fichiers',
            subtitle: 'Où trouver quoi, avec la taille',
            icon: 'folder',
            accent: 'amber',
            tags: ['Fichiers'],
            summary: 'Tous les fichiers du projet : 9 modules Python, 4 fichiers de carte mentale, 3 cartes Tiled, 4 tilesets, 24 sprites et 3 images d’inventaire.',
            body: `<h4>Code du jeu</h4>
<div class="table-wrap"><table>
<thead><tr><th>Fichier</th><th>Lignes</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>modules/settings.py</code></td><td>10</td><td>Chemins et horloge.</td></tr>
<tr><td><code>modules/main.py</code></td><td>68</td><td>Boucle, événements, rendu.</td></tr>
<tr><td><code>modules/player.py</code></td><td>98</td><td>Joueur, mouvement, collisions, animation.</td></tr>
<tr><td><code>modules/animation.py</code></td><td>45</td><td>Chargement des animations.</td></tr>
<tr><td><code>modules/spriteSheetCutter.py</code></td><td>15</td><td>Découpage des feuilles.</td></tr>
<tr><td><code>modules/camera.py</code></td><td>43</td><td>Suivi, zoom, transformation.</td></tr>
<tr><td><code>modules/map.py</code></td><td>60</td><td>Chargement et rendu de la carte.</td></tr>
<tr><td><code>modules/inventory.py</code></td><td>15</td><td>Panneau d’inventaire.</td></tr>
<tr><td><code>modules/lantern.py</code></td><td>0</td><td>Vide.</td></tr>
</tbody></table></div>
<h4>Carte mentale</h4>
<div class="table-wrap"><table>
<thead><tr><th>Fichier</th><th>Lignes</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><code>mindmap/index.html</code></td><td>127</td><td>Structure de l’interface.</td></tr>
<tr><td><code>mindmap/styles.css</code></td><td>1 908</td><td>Design, thèmes, responsive, impression.</td></tr>
<tr><td><code>mindmap/app.js</code></td><td>1 874</td><td>Moteur de rendu et d’édition.</td></tr>
<tr><td><code>mindmap/data.js</code></td><td>3 688</td><td>Contenu de la carte.</td></tr>
<tr><td><code>mindmap/previews/</code></td><td>15 PNG</td><td>Aperçus d’assets.</td></tr>
</tbody></table></div>
<h4>Assets</h4>
<div class="table-wrap"><table>
<thead><tr><th>Dossier</th><th>Contenu</th><th>Utilisé</th></tr></thead>
<tbody>
<tr><td><code>assets/animations/idle/</code></td><td>8 directions × 1 PNG</td><td>Oui.</td></tr>
<tr><td><code>assets/animations/run/</code></td><td>8 directions × 1 PNG</td><td>Oui.</td></tr>
<tr><td><code>assets/animations/lantern_taking/</code></td><td>8 directions × 1 PNG (identiques)</td><td>Oui, tronqué.</td></tr>
<tr><td><code>assets/inventory/</code></td><td>3 PNG</td><td>1 seul.</td></tr>
<tr><td><code>assets/maps/</code></td><td>3 TMX, 1 TSX, 1 PNG</td><td>Partiel.</td></tr>
<tr><td><code>assets/maps/placeholder_test_zone/</code></td><td>TMX, TSX, PNG, licences</td><td>Oui, carte actuelle.</td></tr>
</tbody></table></div>`,
            links: ['org-tree', 'assets-tree', 'reference-api']
          },
          {
            id: 'reference-links',
            title: 'Ressources externes',
            subtitle: 'Documentation et outils pour aller plus loin',
            icon: 'link',
            accent: 'sky',
            tags: ['Liens', 'Documentation'],
            summary: 'Pygame, pytmx, Tiled, Python, pixel art, outils de profiling et de build.',
            body: `<div class="table-wrap"><table>
<thead><tr><th>Ressource</th><th>URL</th><th>Usage</th></tr></thead>
<tbody>
<tr><td>Pygame</td><td><code>pygame.org/docs</code></td><td>Référence des surfaces, rects, événements, transformations.</td></tr>
<tr><td>pytmx</td><td><code>github.com/bitcraft/pytmx</code></td><td>Chargement des cartes Tiled.</td></tr>
<tr><td>Tiled</td><td><code>mapeditor.org</code></td><td>Édition des cartes, tilesets, collisions.</td></tr>
<tr><td>Python</td><td><code>docs.python.org/3</code></td><td>Langage, <code>pathlib</code>, <code>math</code>.</td></tr>
<tr><td>Real Python — Pygame</td><td><code>realpython.com/pygame-a-primer</code></td><td>Introduction aux boucles et surfaces.</td></tr>
<tr><td>Lospec</td><td><code>lospec.com/palette-list</code></td><td>Palettes de pixel art.</td></tr>
<tr><td>Kenney</td><td><code>kenney.nl/assets</code></td><td>Assets libres pour prototyper.</td></tr>
<tr><td>itch.io</td><td><code>itch.io/game-assets/free</code></td><td>Packs gratuits, vérifier les licences.</td></tr>
<tr><td>PyInstaller</td><td><code>pyinstaller.org</code></td><td>Créer un exécutable.</td></tr>
<tr><td>Ruff</td><td><code>docs.astral.sh/ruff</code></td><td>Lint et formatage Python.</td></tr>
<tr><td>cProfile</td><td><code>docs.python.org/3/library/profile.html</code></td><td>Profiler la boucle.</td></tr>
</tbody></table></div>
<div class="callout warn"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Licences des assets :</strong> un asset gratuit n’est pas forcément libre de redistribution. Vérifiez toujours le fichier de licence avant de publier un dépôt ou un build.</div></div>`,
            links: ['reference-credits', 'assets-licenses']
          },
          {
            id: 'reference-credits',
            title: 'Crédits',
            subtitle: 'Auteurs, licences et génération de la carte',
            icon: 'sparkles',
            accent: 'gold',
            tags: ['Crédits', 'Licences'],
            summary: 'Le code du jeu, les packs graphiques, les outils et la présente carte mentale.',
            body: `<h4>Code du jeu</h4>
<p>Projet <strong>LUMEN</strong>, dépôt <code>github.com/Cabelmax83/LUMEN---WORK</code>. Le code Python est un prototype personnel.</p>
<h4>Graphismes</h4>
<div class="table-wrap"><table>
<thead><tr><th>Pack</th><th>Auteur</th><th>Licence</th></tr></thead>
<tbody>
<tr><td>Forest Ground Lite 32 px</td><td>judgemon21 — <code>judgemon21.itch.io</code></td><td>Usage libre, commercial inclus ; redistribution des fichiers et entraînement d’IA interdits.</td></tr>
<tr><td>Harvest Summer Forest 16 px</td><td>SnowHexi — <code>snowhex.itch.io</code></td><td>Gratuit non commercial ; modification autorisée ; redistribution et revente interdites.</td></tr>
</tbody></table></div>
<h4>Outils</h4>
<ul>
  <li><strong>Python 3.12.7</strong> et <strong>Pygame 2.6.1</strong>.</li>
  <li><strong>pytmx 3.32</strong> pour les cartes Tiled.</li>
  <li><strong>Tiled 1.10 / 1.12</strong> pour l’édition des cartes.</li>
</ul>
<h4>Carte mentale</h4>
<p>Application HTML/CSS/JS autonome, sans dépendance ni CDN. Les aperçus de <code>mindmap/previews/</code> sont générés à partir des assets du projet pour illustrer les fiches. Ils ne sont pas chargés par le jeu.</p>
<div class="callout danger"><span class="callout-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 9 16H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></svg></span><div><strong>Publication :</strong> si vous rendez ce dépôt public, retirez les assets des packs externes et leurs aperçus, ou vérifiez que leur présence est autorisée. Le code seul peut être publié sans risque.</div></div>`,
            links: ['assets-licenses', 'reference-links', 'org-status']
          }
        ]
      }
    ]
  }
};
