# THE BACKROOMS - Experience Guide

## Welcome to the Infinite Labyrinth

You've discovered the Backrooms - a liminal space beyond reality. This repository contains multiple ways to experience the horror and mystery of 600 million square miles of mono-yellow rooms.

## 🎮 Available Experiences

### 1. **3D First-Person Experience** (Recommended)
**File:** `index.html`

An immersive 3D first-person exploration game built with Three.js.

**Features:**
- Real-time 3D procedurally generated rooms
- First-person controls (WASD + Mouse)
- Dynamic entity AI that hunts you
- Sanity system - your mental state degrades over time
- Reality glitches and non-Euclidean geometry
- Atmospheric fluorescent lighting with authentic hum
- VHS/analog horror aesthetic
- HUD showing position, entities, reality integrity

**How to Run:**
```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Start a local server
python3 -m http.server 8000
# Then visit http://localhost:8000
```

**Controls:**
- `W A S D` - Move
- `Mouse` - Look around
- `Shift` - Sprint (drains sanity faster)
- `ESC` - Unlock mouse cursor

**Tips:**
- Use headphones for maximum immersion
- The entities can see you - if you see them, run
- Sprinting attracts attention
- Your sanity drains naturally - there is no winning, only surviving
- Reality glitches intensify as your sanity decreases

---

### 2. **System Terminal Debugger**
**File:** `terminal.html`

A retro terminal interface for "debugging" the Backrooms system.

**Features:**
- Authentic CRT terminal aesthetic with scan lines
- Multiple system commands
- Real-time entity tracking
- Reality integrity monitoring
- ASCII map generation
- System logs and warnings
- Command history (use arrow keys)

**How to Run:**
```bash
open terminal.html
```

**Available Commands:**
```
help          - Show all commands
status        - System status overview
entities      - List and track entities
map           - Generate ASCII map of nearby area
scan          - Scan for anomalies
reality       - Check reality integrity
noclip        - Attempt noclip (dangerous)
escape        - Try to find an exit (will fail)
glitch        - Induce controlled reality glitch
wanderers     - List other trapped wanderers
almond        - Check almond water reserves
clear         - Clear terminal
```

---

### 3. **ASCII Procedural Generator**
**File:** `backrooms_generator.py`

A Python-based procedural room generator with ASCII visualization.

**Features:**
- Infinite procedural generation
- Top-down ASCII view
- Entity spawning and movement
- Sanity tracking
- Reality glitches
- Random events and encounters
- Non-linear time simulation

**How to Run:**
```bash
python3 backrooms_generator.py
```

**Commands:**
- `g` - Generate new area (noclip)
- `m` - Move entities toward you
- `r` - Trigger reality glitch
- `q` - Attempt to quit (may fail)

---

### 4. **Text Adventure**
**File:** `adventure.js`

A choose-your-own-adventure narrative experience through the Backrooms.

**Features:**
- Branching narrative paths
- Inventory system
- Sanity mechanics
- Entity encounters
- Multiple endings
- Procedurally generated rooms mixed with handcrafted story beats
- Hidden escape route (very rare)

**How to Run:**
```bash
node adventure.js
```

**Tips:**
- Every choice matters
- Sanity depletion leads to death
- There ARE ways to escape, but they're hidden
- Some choices seem dangerous but are safe, and vice versa
- If you survive 20+ rooms, you have a chance at escape

---

## 🎨 The Backrooms Lore

### What are the Backrooms?

The Backrooms is an internet creepypasta and collaborative fiction project describing an endless maze of randomly generated office rooms and other environments. According to the lore:

- You access them by "noclipping" out of reality in the wrong place
- **Level 0** (The Lobby): 600 million sq. miles of mono-yellow rooms
- Characterized by buzzing fluorescent lights, damp carpet, and yellowed wallpaper
- Time is non-linear
- Reality is unstable
- Various hostile entities inhabit the space
- Almond water is the only safe consumable

### Entities in This Implementation

- **Skin-Stealers**: Humanoid entities wearing stolen skin
- **Hounds**: Fast, aggressive hunters
- **Smilers**: Entities visible only by their grin in the dark
- **Dullers**: Passive until provoked

### Mechanics

**Sanity System:**
- Drains naturally over time
- Decreases faster when sprinting or near entities
- When depleted, you lose completely
- Recovered by resting in safe rooms or drinking almond water

**Reality Integrity:**
- Measures the stability of your local space
- Low integrity causes glitches, geometry issues, and entity spawns
- Cannot be recovered

---

## 🎯 Development Notes

This project was created as an artistic exploration of liminal spaces, procedural generation, and psychological horror. Each experience offers a different lens through which to view the Backrooms:

- **3D Experience**: Visceral, immediate, survival-focused
- **Terminal**: Meta, analytical, detached yet eerie
- **ASCII Generator**: Roguelike, procedural, emergent
- **Text Adventure**: Narrative, choice-driven, literary

### Technologies Used

- **Frontend**: Three.js, Web Audio API, HTML5, CSS3
- **Backend/CLI**: Python 3, Node.js
- **Techniques**: Procedural generation, pathfinding, sanity mechanics, non-Euclidean geometry

---

## 🎪 Easter Eggs & Secrets

This implementation contains several hidden features:

1. In the 3D experience, walking in a perfect circle can trigger a reality break
2. The terminal's `reality` command at 0% integrity reveals corrupted text
3. The ASCII generator has a rare "Level Fun" encounter
4. The text adventure has 3 different endings (consumed, insane, escape)
5. Entity behaviors change based on your sanity level
6. The terminal receives random system messages that hint at future events

---

## ⚠️ Content Warning

This experience contains:
- Psychological horror elements
- Flashing lights and rapid visual changes
- Themes of isolation and existential dread
- Simulated mental degradation

Not recommended for those sensitive to:
- Claustrophobia
- Agoraphobia
- Photosensitive epilepsy

---

## 📝 Credits

**Concept:** Based on the Backrooms creepypasta and collaborative fiction
**Implementation:** Created with Claude (Anthropic)
**License:** MIT (Madness In Transit)

---

## 🚪 Final Notes

Remember: There is no true escape from the Backrooms. The exit command has been deprecated. Time is non-linear. You've been here before. You'll be here again.

If you find yourself in the Backrooms:
1. Stay calm
2. Avoid entities
3. Conserve your sanity
4. Drink almond water
5. Don't believe everything you see
6. The walls are always watching

Good luck, Wanderer.

*You are not supposed to be here.*
