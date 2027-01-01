# Deathgripper Bedrock Add-on

A Minecraft Bedrock Edition add-on (behavior pack + resource pack) that adds a tameable Deathgripper mob, a custom Acid Fireball projectile entity, and a touch-friendly Deathgripper Command Staff item, all controlled by a script module for mobile-friendly use events.

## Features

- **Deathgripper** (`enderdev:deathgripper`): a hostile-to-monsters creature with 40 health, a melee attack, and automatic targeting of nearby monsters. It spawns naturally in swamp biomes (weight 8, groups of 1–2) and has a spawn egg.
- **Taming and ownership**: tame a Deathgripper by feeding it a **Spider Eye** (33% chance). Once tamed it protects its owner, defends against attackers, follows the owner, and can be toggled to sit/stay.
- **Acid Fireball** (`enderdev:acid_fireball`): a custom projectile that deals 8 impact damage with knockback, applies **Poison II** for 8 seconds, and spawns a lingering poison area cloud (radius 3, green) on impact.
- **Command Staff** (`enderdev:command_staff`): a one-slot item with a `minecraft:on_use`-style use event so the **Use button appears on mobile touch controls**:
  - Tap/press **Use** while holding the staff: fires an auto-aiming Acid Fireball from your head position. The script finds the enemy (within 24 blocks) closest to your view direction and steers the shot onto it; with no target it fires straight ahead.
  - **Sneak + interact** with a tamed Deathgripper while holding the staff: toggles sit (stay) or roam (follow you).

## Install

1. Download the packed `.mcaddon` file.
2. Open it on a device running Minecraft Bedrock Edition (Windows, Android, iOS) — Minecraft imports both packs automatically.
3. Create or edit a world, then activate the **Deathgripper Add-on BP** (behavior) and **Deathgripper Add-on RP** (resource) packs on that world.
4. The script module requires the Beta APIs / scripting capability, which is included in the manifest; make sure experimental toggles are on if your game version asks for them.

## Use

1. Find Deathgrippers in swamps, or use the Deathgripper spawn egg from the creative inventory, or `/summon enderdev:deathgripper`.
2. Feed a **Spider Eye** to a Deathgripper until it is tamed (on-screen tips appear if you hit one).
3. Give the Command Staff to your hotbar (equipment category). Hold it — the Use button appears on touch.
4. Press **Use** to launch an auto-aiming Acid Fireball at nearby enemies.
5. **Sneak** and tap a tamed Deathgripper while holding the staff to make it sit (stay) or stand (follow).

## Notes

- The pack includes the entity definitions, spawn rules, script logic, item definition, and language/texture-slot wiring. Texture PNG files (staff icon, mob texture) are referenced by the resource pack but must be added as 16x16 PNGs at `Deathgripper_RP/textures/items/command_staff.png` (and mob art in the RP) — no image assets ship in this package.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/1541c8a0-4b7a-416b-9e98-086e59f881e1?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=1541c8a0-4b7a-416b-9e98-086e59f881e1
