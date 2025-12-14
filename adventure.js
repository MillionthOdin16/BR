#!/usr/bin/env node
/**
 * THE BACKROOMS - Text Adventure
 * A choose-your-own-adventure experience through the Backrooms
 */

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class BackroomsAdventure {
    constructor() {
        this.currentRoom = 'start';
        this.inventory = [];
        this.sanity = 100;
        this.stats = {
            roomsVisited: 0,
            entitiesEncountered: 0,
            timeElapsed: 0
        };
        this.gameOver = false;

        this.rooms = {
            start: {
                description: `You blink and find yourself in an unfamiliar place.\n\nThe walls are covered in yellowed, water-stained wallpaper. Fluorescent lights hum overhead, casting a sickly glow. The carpet beneath your feet squelches slightly - it's damp, but you don't know with what.\n\nThe air smells of mold and something vaguely sweet... almond water?\n\nYou have no memory of how you got here.`,
                choices: [
                    { text: 'Walk down the hallway to the left', next: 'hallway_left', sanity: -2 },
                    { text: 'Walk down the hallway to the right', next: 'hallway_right', sanity: -2 },
                    { text: 'Examine the walls more closely', next: 'examine_walls' },
                    { text: 'Call out for help', next: 'call_out', sanity: -5 }
                ]
            },

            hallway_left: {
                description: `You walk down the left hallway. Your footsteps echo strangely, as if the corridor is much longer than it appears.\n\nAfter what feels like hours but might only be minutes, you reach a junction. Three identical hallways branch off in different directions. You swear one of them is the hallway you just came from... but it looks different somehow.`,
                choices: [
                    { text: 'Take the leftmost hallway', next: 'deeper_left', sanity: -3 },
                    { text: 'Take the middle hallway', next: 'office_area' },
                    { text: 'Take the rightmost hallway', next: 'entity_encounter', sanity: -10 },
                    { text: 'Turn back', next: 'start', sanity: -5 }
                ]
            },

            hallway_right: {
                description: `You turn right and walk. The hallway seems to stretch endlessly. The fluorescent lights flicker periodically, plunging you into momentary darkness.\n\nIn one of these flickers, you see something at the end of the hall. When the lights come back on, it's gone.`,
                choices: [
                    { text: 'Run toward where you saw the figure', next: 'entity_chase', sanity: -15 },
                    { text: 'Walk slowly and carefully', next: 'careful_room' },
                    { text: 'Stop and listen', next: 'listen', sanity: -3 },
                    { text: 'Turn back immediately', next: 'start', sanity: -7 }
                ]
            },

            examine_walls: {
                description: `You press your hand against the wall. The wallpaper is peeling in places, revealing water damage underneath. The pattern on the wallpaper seems random at first, but the longer you look, the more you think you see... patterns. Meanings.\n\nYou pull your hand away quickly. Your palm is damp.\n\nSomewhere in the distance, you hear the sound of footsteps that aren't yours.`,
                choices: [
                    { text: 'Follow the sound of footsteps', next: 'follow_sound', sanity: -8 },
                    { text: 'Go the opposite direction of the sound', next: 'hallway_left' },
                    { text: 'Stay perfectly still', next: 'hide_still', sanity: -5 }
                ]
            },

            call_out: {
                description: `"HELLO?" you shout. "IS ANYONE THERE?"\n\nYour voice echoes strangely, as if the space is both too large and too small. The echoes don't fade properly - they distort, twist, until they don't sound like your voice anymore.\n\nIn the silence that follows, you hear something move. Multiple somethings.\n\nYou shouldn't have done that.`,
                choices: [
                    { text: 'RUN', next: 'run_random', sanity: -15 },
                    { text: 'Hide in a corner', next: 'hide_corner', sanity: -10 },
                    { text: 'Stand your ground', next: 'stand_ground', sanity: -20 }
                ]
            },

            office_area: {
                description: `You emerge into what looks like an abandoned office space. Desks are scattered about, covered in a thick layer of dust. Old CRT monitors sit dark and dead.\n\nOn one of the desks, you see a bottle of clear liquid with a faint almond smell. Almond water - supposedly safe to drink in the Backrooms.`,
                item: 'almond_water',
                choices: [
                    { text: 'Take the almond water', next: 'take_water', sanity: 5 },
                    { text: 'Search the desks', next: 'search_desks' },
                    { text: 'Leave through the far door', next: 'deeper_left', sanity: -3 },
                    { text: 'Rest here for a moment', next: 'rest', sanity: 10 }
                ]
            },

            entity_encounter: {
                description: `You round the corner and freeze.\n\nThere's something there.\n\nIt's humanoid, but wrong. Too tall. Too thin. Its skin looks like it was stolen from someone else - hanging loose, stitched together poorly. A Skin-Stealer.\n\nIt hasn't seen you yet. It's facing away, standing perfectly still in the middle of the corridor.`,
                choices: [
                    { text: 'Back away slowly', next: 'escape_entity', sanity: -8 },
                    { text: 'Throw something to distract it', next: 'distract_entity', sanity: -5 },
                    { text: 'Run past it', next: 'entity_chase', sanity: -20 },
                    { text: 'Try to communicate', next: 'communicate_entity', sanity: -15 }
                ]
            },

            entity_chase: {
                description: `It sees you.\n\nYou run. Your footsteps pound against the wet carpet. Behind you, you hear IT following. The sound isn't footsteps - it's more like something being dragged.\n\nYou turn corner after corner, but the hallways all look the same. You're getting tired. It's not.\n\nAhead, you see a door slightly ajar.`,
                choices: [
                    { text: 'Dive through the door', next: this.randomOutcome(['safe_room', 'trap_room', 'deeper_level']), sanity: -10 },
                    { text: 'Keep running', next: 'exhaustion', sanity: -15 },
                    { text: 'Turn and fight', next: 'fight_entity', sanity: -25 }
                ]
            },

            safe_room: {
                description: `You slam the door behind you and lean against it, panting.\n\nThis room is different. Smaller. The lights are steadier. There's no sound except your own breathing.\n\nYou've found a safe room - a rare pocket of relative safety in the Backrooms.\n\nYou can rest here.`,
                choices: [
                    { text: 'Rest and recover', next: 'rest', sanity: 20 },
                    { text: 'Search the room', next: 'search_safe_room' },
                    { text: 'Leave immediately', next: 'deeper_left', sanity: -5 }
                ]
            },

            deeper_level: {
                description: `You tumble through the door and fall.\n\nAnd fall.\n\nAnd fall.\n\nYou've noclipped again. When you land, the walls are darker. The hum is louder. This isn't Level 0 anymore.\n\nWelcome to Level 1.`,
                choices: [
                    { text: 'Explore this new level', next: 'level_one', sanity: -15 },
                    { text: 'Try to find a way back up', next: 'search_exit', sanity: -10 }
                ]
            },

            game_over_consumed: {
                description: `The entity is upon you.\n\nThe last thing you see is its stolen face smiling with teeth that don't belong to it.\n\n= GAME OVER =\nYou have been consumed by the Backrooms.`,
                choices: []
            },

            game_over_insane: {
                description: `Reality bends and breaks around you. You can't tell what's real anymore. The walls breathe. The ceiling is the floor. You are the Backrooms and the Backrooms are you.\n\nYour mind fractures completely.\n\n= GAME OVER =\nSanity depleted. You are lost forever.`,
                choices: []
            },

            escape: {
                description: `Through a combination of luck, determination, and something you can't quite explain, you find it.\n\nA door. Unlike all the others. It has a glow to it - warm, inviting, real.\n\nYou open it and see... outside. The real world. Trees. Sky. Freedom.\n\nYou step through.\n\n= CONGRATULATIONS =\nYou have escaped the Backrooms.\n\nBut sometimes, in your dreams, you still hear the hum of fluorescent lights...`,
                choices: []
            }
        };

        // Add more procedurally generated rooms
        this.generateProceduralRooms();
    }

    randomOutcome(outcomes) {
        return outcomes[Math.floor(Math.random() * outcomes.length)];
    }

    generateProceduralRooms() {
        const descriptors = ['dark', 'narrow', 'vast', 'twisting', 'endless', 'maze-like'];
        const features = ['pillars', 'water damage', 'flickering lights', 'strange sounds', 'moving shadows'];
        const feelings = ['dread', 'confusion', 'hopelessness', 'paranoia', 'exhaustion'];

        const procedural = ['run_random', 'follow_sound', 'hide_still', 'careful_room', 'listen',
                           'escape_entity', 'distract_entity', 'communicate_entity', 'search_desks',
                           'take_water', 'rest', 'search_safe_room', 'level_one', 'search_exit',
                           'trap_room', 'exhaustion', 'fight_entity', 'stand_ground', 'hide_corner'];

        procedural.forEach(roomName => {
            if (!this.rooms[roomName]) {
                const descriptor = this.randomOutcome(descriptors);
                const feature = this.randomOutcome(features);
                const feeling = this.randomOutcome(feelings);

                this.rooms[roomName] = {
                    description: `You find yourself in a ${descriptor} corridor with ${feature}. A sense of ${feeling} washes over you.`,
                    choices: [
                        { text: 'Continue forward', next: this.randomOutcome(procedural), sanity: -Math.floor(Math.random() * 10) },
                        { text: 'Look for another path', next: this.randomOutcome(procedural), sanity: -Math.floor(Math.random() * 5) },
                        { text: 'Try to find a safe place', next: 'safe_room', sanity: -Math.floor(Math.random() * 8) }
                    ]
                };
            }
        });
    }

    displayRoom() {
        const room = this.rooms[this.currentRoom];

        console.clear();
        console.log('\n' + '='.repeat(70));
        console.log(`THE BACKROOMS - ${this.currentRoom.toUpperCase().replace(/_/g, ' ')}`);
        console.log('='.repeat(70));
        console.log(`\nSanity: ${this.sanity}% | Rooms Visited: ${this.stats.roomsVisited} | Time: ${this.stats.timeElapsed}m`);
        console.log('\n' + room.description);
        console.log('\n' + '─'.repeat(70) + '\n');

        if (room.choices.length === 0) {
            this.gameOver = true;
            return;
        }

        room.choices.forEach((choice, index) => {
            console.log(`${index + 1}. ${choice.text}`);
        });

        console.log('\n' + '─'.repeat(70));
    }

    makeChoice(choiceIndex) {
        const room = this.rooms[this.currentRoom];
        const choice = room.choices[choiceIndex];

        if (!choice) {
            console.log('\nInvalid choice. Try again.');
            return;
        }

        // Update sanity
        if (choice.sanity) {
            this.sanity += choice.sanity;
            this.sanity = Math.max(0, Math.min(100, this.sanity));
        }

        // Update stats
        this.stats.roomsVisited++;
        this.stats.timeElapsed += Math.floor(Math.random() * 30) + 5;

        // Check sanity
        if (this.sanity <= 0) {
            this.currentRoom = 'game_over_insane';
        } else {
            this.currentRoom = choice.next;
        }

        // Random escape chance if you survive long enough
        if (this.stats.roomsVisited > 20 && Math.random() > 0.95) {
            this.currentRoom = 'escape';
        }
    }

    async play() {
        console.clear();
        console.log(`
╔═══════════════════════════════════════════════════════════════════╗
║                     THE BACKROOMS                                 ║
║                    Text Adventure Edition                         ║
║                                                                   ║
║  You have noclipped out of reality.                               ║
║  Survive. Maintain your sanity. Find a way out.                   ║
║  Or be consumed by the endless yellow corridors.                  ║
╚═══════════════════════════════════════════════════════════════════╝

Press Enter to begin...
        `);

        await new Promise(resolve => rl.question('', resolve));

        while (!this.gameOver) {
            this.displayRoom();

            const answer = await new Promise(resolve => {
                rl.question('\nYour choice: ', resolve);
            });

            const choiceNum = parseInt(answer) - 1;
            this.makeChoice(choiceNum);
        }

        console.log('\n\nThank you for playing THE BACKROOMS.\n');
        rl.close();
    }
}

// Run the game
const game = new BackroomsAdventure();
game.play();
