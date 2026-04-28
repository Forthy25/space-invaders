# 👽 Space Invaders

> **📚 My First JavaScript Project** - Built as part of a coding course / bootcamp

A classic Space Invaders game implemented in Vanilla JavaScript with HTML5 Canvas.

## 🎮 Features

- **Dynamic Gameplay**: Difficulty increases progressively with each wave
- **Power-Ups**: 
  - Double Shot (7 seconds)
  - Attack Speed Boost (permanent buff)
- **High Score System**: Saves your top 5 scores locally
- **Smooth Controls**: Mouse-based movement with LERP interpolation
- **Visual Effects**: Particle system for explosions and background
- **Multiple Enemy Types**: Different enemies with varying health points
- **Responsive Canvas**: 1300x1000px game field

## 🚀 How to Start the Game

1. Clone or download the repository
2. Open `index.html` in your browser
3. Enter a player name (optional)
4. Click **START**

Done! 🎯

## 🎮 Controls

| Action | Input |
|--------|-------|
| Move ship | **Mouse X Position** |
| Shoot | **Hold Mouse Click** |

## 🛠️ Technology

- **HTML5 Canvas** - Graphics rendering
- **Vanilla JavaScript** - No frameworks
- **LocalStorage** - Persistent high scores
- **OOP Classes** - Player, Invader, Laser, PowerUp, Particle

## 📁 Project Structure

```
space_invaders/
├── index.html        # Main HTML
├── style.css         # Styling
├── js/
│   ├── classes.js    # All classes (Player, Invader, etc.)
│   ├── game.js       # Game loop & collision detection
│   └── script.js     # UI & event handling
└── img/              # Graphics (spaceship, aliens, power-ups)
```

## 🎯 Game Mechanics

- **Waves**: New enemy wave appears every 500-800 frames
- **Difficulty Scaling**: Invaders get faster with each wave
- **Enemy HP**: Higher waves have stronger enemies (up to 4 HP)
- **Score**: +100 points per destroyed enemy
- **Game Over**: Collision with enemy or enemy laser

## 💾 High Scores

Your top 5 high scores are automatically saved in your browser. Clear your browser cache to reset them.

---

**Have fun playing! 🚀👾**

---

## Deutsch / German

> **📚 Mein erstes JavaScript Projekt** - Entstanden im Rahmen eines Coding-Lehrgangs

# 👽 Space Invaders

Ein klassisches Space Invaders Spiel, implementiert in Vanilla JavaScript mit HTML5 Canvas.

## 🎮 Features

- **Dynamisches Gameplay**: Schwierigkeit nimmt mit jeder Wave progressiv zu
- **Power-Ups**: 
  - Double Shot (7 Sekunden)
  - Attack Speed Boost (permanenter Buff)
- **High Score System**: Speichert deine Top 5 Scores lokal
- **Smooth Controls**: Maus-basierte Bewegung mit LERP-Interpolation
- **Visuelle Effekte**: Particle-System für Explosionen und Hintergrund
- **Mehrere Enemy-Typen**: Unterschiedliche Gegner mit verschiedenen Health-Points
- **Responsive Canvas**: 1300x1000px Spielfeld

## 🚀 Wie man das Spiel startet

1. Repository clonen oder herunterladen
2. `index.html` im Browser öffnen
3. Spieler-Namen eingeben (optional)
4. **START** klicken

Fertig! 🎯

## 🎮 Steuerung

| Aktion | Taste/Maus |
|--------|-----------|
| Schiff bewegen | **Maus X-Position** |
| Schießen | **Maus-Klick halten** |

## 🛠️ Technologie

- **HTML5 Canvas** - Grafik-Rendering
- **Vanilla JavaScript** - Keine Frameworks
- **LocalStorage** - Persistente High Scores
- **OOP-Classes** - Player, Invader, Laser, PowerUp, Particle

## 📁 Projektstruktur

```
space_invaders/
├── index.html        # Haupt-HTML
├── style.css         # Styling
├── js/
│   ├── classes.js    # Alle Klassen (Player, Invader, etc.)
│   ├── game.js       # Game Loop & Collision Detection
│   └── script.js     # UI & Event-Handling
└── img/              # Grafiken (Schiff, Aliens, Power-Ups)
```

## 🎯 Spielmechaniken

- **Waves**: Alle 500-800 Frames erscheint eine neue Enemy-Welle
- **Difficulty Scaling**: Invader werden schneller mit jeder Wave
- **Enemy HP**: Je höher die Wave, desto stärker die Gegner (bis 4 HP)
- **Score**: +100 Punkte pro zerstörtem Gegner
- **Game Over**: Kollision mit Gegner oder gegnerischem Laser

## 💾 High Scores

Deine Top 5 High Scores werden automatisch im Browser gespeichert. Leere deinen Browser-Cache, um sie zurückzusetzen.

---

**Viel Spaß beim Spielen! 🚀👾**
