#!/usr/bin/env python3
"""
THE BACKROOMS - Procedural Generation Engine
Generates infinite ASCII representations of the Backrooms
"""

import random
import time
import sys
from collections import deque

class BackroomsGenerator:
    def __init__(self, width=80, height=24):
        self.width = width
        self.height = height
        self.rooms = []
        self.entities = []
        self.player_pos = [width // 2, height // 2]
        self.sanity = 100
        self.time_elapsed = 0

        # Room tiles
        self.FLOOR = '·'
        self.WALL = '█'
        self.DOOR = '▓'
        self.PLAYER = '@'
        self.ENTITY = 'E'
        self.LIGHT = '※'
        self.WATER = '~'
        self.VOID = ' '

    def generate_room(self):
        """Generate a procedural room layout"""
        room = [[self.VOID for _ in range(self.width)] for _ in range(self.height)]

        # Create random rectangular rooms
        num_rooms = random.randint(3, 7)
        room_data = []

        for _ in range(num_rooms):
            room_width = random.randint(8, 20)
            room_height = random.randint(5, 10)
            x = random.randint(1, self.width - room_width - 1)
            y = random.randint(1, self.height - room_height - 1)

            room_data.append((x, y, room_width, room_height))

            # Draw room
            for ry in range(y, y + room_height):
                for rx in range(x, x + room_width):
                    if rx < self.width and ry < self.height:
                        # Walls
                        if rx == x or rx == x + room_width - 1 or ry == y or ry == y + room_height - 1:
                            if random.random() > 0.1:  # Occasional gaps
                                room[ry][rx] = self.WALL
                            else:
                                room[ry][rx] = self.DOOR
                        else:
                            room[ry][rx] = self.FLOOR

                        # Random lights
                        if random.random() > 0.97 and room[ry][rx] == self.FLOOR:
                            room[ry][rx] = self.LIGHT

                        # Almond water puddles
                        if random.random() > 0.98 and room[ry][rx] == self.FLOOR:
                            room[ry][rx] = self.WATER

        # Add hallways between rooms (non-euclidean)
        for i in range(len(room_data) - 1):
            x1, y1, w1, h1 = room_data[i]
            x2, y2, w2, h2 = room_data[i + 1]

            cx1, cy1 = x1 + w1 // 2, y1 + h1 // 2
            cx2, cy2 = x2 + w2 // 2, y2 + h2 // 2

            # Horizontal corridor
            for x in range(min(cx1, cx2), max(cx1, cx2) + 1):
                if 0 <= x < self.width and 0 <= cy1 < self.height:
                    if room[cy1][x] == self.VOID:
                        room[cy1][x] = self.FLOOR

            # Vertical corridor
            for y in range(min(cy1, cy2), max(cy1, cy2) + 1):
                if 0 <= cx2 < self.width and 0 <= y < self.height:
                    if room[y][cx2] == self.VOID:
                        room[y][cx2] = self.FLOOR

        return room

    def spawn_entities(self, room):
        """Spawn entities in the room"""
        self.entities = []
        num_entities = random.randint(0, 3)

        for _ in range(num_entities):
            x, y = random.randint(0, self.width - 1), random.randint(0, self.height - 1)
            if room[y][x] == self.FLOOR:
                self.entities.append({'x': x, 'y': y, 'type': random.choice(['Hound', 'Smiler', 'Duller'])})

    def render_room(self, room):
        """Render the room to the terminal with color"""
        output = []

        for y in range(self.height):
            line = ""
            for x in range(self.width):
                if [x, y] == self.player_pos:
                    line += f"\033[92m{self.PLAYER}\033[0m"  # Green player
                elif any(e['x'] == x and e['y'] == y for e in self.entities):
                    line += f"\033[91m{self.ENTITY}\033[0m"  # Red entity
                elif room[y][x] == self.WALL:
                    line += f"\033[93m{self.WALL}\033[0m"  # Yellow walls
                elif room[y][x] == self.LIGHT:
                    line += f"\033[97m{self.LIGHT}\033[0m"  # Bright white
                elif room[y][x] == self.WATER:
                    line += f"\033[96m{self.WATER}\033[0m"  # Cyan water
                else:
                    line += room[y][x]
            output.append(line)

        return '\n'.join(output)

    def draw_hud(self):
        """Draw the heads-up display"""
        print("\033[2J\033[H")  # Clear screen
        print("=" * self.width)
        print(f"THE BACKROOMS - Level 0 | Sanity: {self.sanity}% | Time: {self.time_elapsed}s | Entities: {len(self.entities)}")
        print("=" * self.width)

    def reality_glitch(self):
        """Simulate reality breaking down"""
        glitch_chars = ['█', '▓', '▒', '░', '╣', '║', '╗', '╝', '╚', '╔', '╩', '╦', '╠', '═', '╬']
        glitch_lines = random.randint(2, 5)

        for _ in range(glitch_lines):
            line = ''.join(random.choice(glitch_chars) for _ in range(self.width))
            print(f"\033[91m{line}\033[0m")
            time.sleep(0.05)

    def show_message(self, message, color=91):
        """Display a message to the player"""
        print(f"\n\033[{color}m>>> {message}\033[0m\n")
        time.sleep(1.5)

    def run(self):
        """Main game loop"""
        print("\033[2J\033[H")
        print("""
        ╔═══════════════════════════════════════════════════════════════════╗
        ║                     THE BACKROOMS                                 ║
        ║                  Procedural Generation Engine                     ║
        ║                                                                   ║
        ║  You have noclipped out of reality into the Backrooms.            ║
        ║  600 million square miles of mono-yellow rooms await.             ║
        ║                                                                   ║
        ║  The hum of fluorescent lights fills your ears.                   ║
        ║  You are not alone.                                               ║
        ╚═══════════════════════════════════════════════════════════════════╝

        Press Enter to begin...
        """)
        input()

        room = self.generate_room()
        self.spawn_entities(room)

        messages = [
            "The walls seem to shift when you're not looking...",
            "You hear footsteps echoing from nowhere.",
            "The fluorescent lights flicker ominously.",
            "Something moves in your peripheral vision.",
            "The hum grows louder... or is it in your head?",
            "You smell damp carpet and something else... almond water?",
            "Time feels wrong here. Have you been walking for hours or minutes?",
            "The geometry doesn't make sense. This hallway loops back on itself.",
            "You feel like you're being watched.",
            "Reality feels thin here, like it could tear at any moment."
        ]

        iteration = 0

        while self.sanity > 0:
            self.draw_hud()
            print(self.render_room(room))

            print("\n" + "=" * self.width)
            print("Legend: @ = You | E = Entity | █ = Wall | ※ = Light | ~ = Almond Water")
            print("Commands: [g]enerate new area | [m]ove entities | [r]eality glitch | [q]uit")
            print("=" * self.width)

            # Random events
            if random.random() > 0.7:
                self.show_message(random.choice(messages), 93)
                self.sanity -= random.randint(1, 5)

            # Entity proximity
            for entity in self.entities:
                distance = abs(entity['x'] - self.player_pos[0]) + abs(entity['y'] - self.player_pos[1])
                if distance < 5:
                    self.show_message(f"⚠ WARNING: {entity['type']} detected nearby! Distance: {distance}", 91)
                    self.sanity -= 2

            # Reality degradation
            if iteration % 5 == 0:
                self.sanity -= 1

            # Reality glitch chance
            if random.random() > 0.9 and self.sanity < 50:
                self.show_message("REALITY INTEGRITY FAILURE", 91)
                self.reality_glitch()
                self.sanity -= 5

            choice = input("\nAction: ").strip().lower()

            if choice == 'g':
                self.show_message("Noclipping to new area...")
                room = self.generate_room()
                self.spawn_entities(room)
                self.player_pos = [self.width // 2, self.height // 2]
                self.time_elapsed += random.randint(10, 300)  # Non-linear time
            elif choice == 'm':
                # Move entities toward player
                for entity in self.entities:
                    if entity['x'] < self.player_pos[0]:
                        entity['x'] += 1
                    elif entity['x'] > self.player_pos[0]:
                        entity['x'] -= 1

                    if entity['y'] < self.player_pos[1]:
                        entity['y'] += 1
                    elif entity['y'] > self.player_pos[1]:
                        entity['y'] -= 1
                self.show_message("Entities are moving...", 91)
            elif choice == 'r':
                self.show_message("Inducing reality glitch...", 93)
                self.reality_glitch()
                self.sanity -= 10
            elif choice == 'q':
                self.show_message("There is no escape from the Backrooms.", 91)
                if random.random() > 0.5:
                    break
                else:
                    self.show_message("Your attempt to leave has failed.", 91)

            iteration += 1
            self.time_elapsed += random.randint(1, 60)

        print("\n\033[91m")
        print("=" * self.width)
        print("SANITY DEPLETED - REALITY COLLAPSED")
        print("You have been consumed by the Backrooms.")
        print(f"Time survived: {self.time_elapsed} seconds (probably)")
        print("=" * self.width)
        print("\033[0m")

if __name__ == "__main__":
    generator = BackroomsGenerator()
    try:
        generator.run()
    except KeyboardInterrupt:
        print("\n\n\033[91mYou cannot escape.\033[0m\n")
