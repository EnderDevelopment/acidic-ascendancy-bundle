import { world, system, EquipmentSlot } from "@minecraft/server";

const STAFF_ID = "enderdev:command_staff";
const PROJECTILE_ID = "enderdev:acid_fireball";
const TARGET_RADIUS = 24;

function sendMessage(player, text) {
  player.onScreenDisplay.setActionBar(text);
}

// Find the best enemy target in front of / near the player
function findTarget(player) {
  const dim = player.dimension;
  const loc = player.location;
  const view = player.getViewDirection();
  let best = null;
  let bestScore = -Infinity;
  for (const entity of dim.getEntities({
    location: loc,
    maxDistance: TARGET_RADIUS,
    excludeFamilies: ["player", "deathgripper", "projectile", "inanimate"],
    excludeTypes: ["minecraft:player", "minecraft:item", "minecraft:xp_orb"]
  })) {
    if (!entity?.isValid() || !entity.typeId.startsWith("minecraft:")) continue;
    const t = entity.location;
    const dx = t.x - loc.x, dy = t.y - loc.y, dz = t.z - loc.z;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist < 2) continue;
    const flat = Math.sqrt(dx * dx + dz * dz) || 0.001;
    // dot with view direction for preference to what player is aiming at
    const dot = (dx * view.x + dy * view.y + dz * view.z) / (dist || 1);
    const score = dot * 10 - dist * 0.1;
    if (score > bestScore) {
      bestScore = score;
      best = entity;
    }
  }
  return best;
}

function aimAt(from, target) {
  const t = target.location;
  // lead the target slightly and aim above the feet
  const dest = { x: t.x, y: t.y + 0.5, z: t.z };
  const dx = dest.x - from.x, dy = dest.y - from.y, dz = dest.z - from.z;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
  return { x: dx / len, y: dy / len + 0.15, z: dz / len };
}

function launch(player) {
  const target = findTarget(player);
  const head = player.getHeadLocation();
  const dir = target?.isValid()
    ? aimAt(head, target)
    : player.getViewDirection();
  try {
    const proj = player.dimension.spawnEntity(PROJECTILE_ID, head);
    const comp = proj.getComponent("minecraft:projectile");
    if (comp) {
      comp.shoot(dir, { power: 2.2 });
    }
    sendMessage(player, target?.isValid() ? "§aStaff: locked on target!" : "§7Staff: no target, firing straight.");
  } catch (e) {
    sendMessage(player, "§cStaff failed: " + e);
  }
}

// Touch-friendly: long press / use of the staff fires the fireball.
world.beforeEvents.worldItemUse.subscribe((event) => {
  const player = event.source;
  if (!player || event.itemStack?.typeId !== STAFF_ID) return;
  system.run(() => launch(player));
});

// Sneak + use staff: command nearby tamed Deathgrippers to sit / stand.
world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
  const player = event.player;
  system.run(() => {
    const held = player.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Mainhand);
    if (held?.typeId !== STAFF_ID) return;
    if (!event.targetEntity?.isValid()) return;
    const mob = event.targetEntity;
    if (mob.typeId !== "enderdev:deathgripper") return;
    const tameable = mob.getComponent("minecraft:tameable");
    if (!tameable || !tameable.isTamed) return;
    if (!player.isSneaking) return;
    const sittable = mob.getComponent("minecraft:sittable");
    if (sittable) {
      sittable.setSitting(!sittable.isSitting);
      sendMessage(player, sittable.isSitting ? "§bDeathgripper: staying." : "§bDeathgripper: roaming with you.");
    }
  });
});

// Untamed deathgrippers retaliate; give a small hint on tame attempt
world.afterEvents.entityHitEntity.subscribe((event) => {
  const { damagingEntity, hitEntity } = event;
  system.run(() => {
    if (hitEntity?.typeId === "enderdev:deathgripper" && damagingEntity?.typeId === "minecraft:player") {
      sendMessage(damagingEntity, "§6Tip: feed Spider Eyes to tame the Deathgripper.");
    }
  });
});

world.afterEvents.worldInitialize.subscribe(() => {
  console.log("[Deathgripper] Add-on loaded.");
});
