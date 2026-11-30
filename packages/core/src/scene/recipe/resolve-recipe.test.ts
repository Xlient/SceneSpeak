import { describe, expect, it } from "vitest";
import { ORDERING_AT_THE_BAKERY } from "../../lesson/featured/ordering-at-the-bakery";
import { CATALOG } from "../catalog/catalog";
import { applyPoses, parseSceneRecipe, resolveRecipe, withRoomDefaults } from "./resolve-recipe";
import { composeScene } from "../composer/compose-scene";

describe("resolveRecipe", () => {
  it("resolves known IDs with no issues", () => {
    const { resolved, issues } = resolveRecipe(
      { room: "bakery", character: "baker", props: [{ item: "counter", slot: "counter" }], poses: [] },
      CATALOG,
    );
    expect(issues).toEqual([]);
    expect(resolved.room.id).toBe("bakery");
    expect(resolved.character.id).toBe("baker");
    expect(resolved.props.filter((p) => p.slot === "counter").map((p) => p.item.id)).toEqual(["counter"]);
  });

  it("falls back for an unknown room and character", () => {
    const { resolved, issues } = resolveRecipe({ room: "moon-base", character: "astronaut", props: [], poses: [] }, CATALOG);
    expect(resolved.room.id).toBe(CATALOG.fallbackRoomId);
    expect(resolved.character.id).toBe(CATALOG.fallbackCharacterId);
    expect(issues.map((i) => i.code)).toEqual(["unknown-room", "unknown-character"]);
  });

  it("drops unknown props and props in slots they don't fit", () => {
    const { resolved, issues } = resolveRecipe(
      {
        room: "bakery",
        character: "baker",
        props: [
          { item: "spaceship", slot: "back" },
          { item: "oven", slot: "counter-top" },
          { item: "jar", slot: "counter-top" },
        ],
        poses: [],
      },
      CATALOG,
    );
    expect(resolved.props.filter((p) => p.slot === "counter-top").map((p) => p.item.id)).toEqual(["jar"]);
    expect(resolved.props.some((p) => p.item.id === "spaceship" || p.item.id === "oven" && p.slot === "counter-top")).toBe(false);
    expect(issues.map((i) => i.code)).toEqual(["unknown-prop", "prop-does-not-fit-slot"]);
  });

  it("drops poses for lines the scenario doesn't have", () => {
    const { resolved, issues } = resolveRecipe(
      { room: "bakery", character: "baker", props: [], poses: [{ lineId: "l1", animation: "nod" }, { lineId: "l99", animation: "wave" }] },
      CATALOG,
      ORDERING_AT_THE_BAKERY,
    );
    expect([...resolved.poses]).toEqual([["l1", "nod"]]);
    expect(issues.map((i) => i.code)).toEqual(["unknown-line"]);
  });
});

describe("parseSceneRecipe", () => {
  it("reports a shape error for non-recipes", () => {
    expect(parseSceneRecipe("a bakery please", CATALOG).ok).toBe(false);
  });

  it("parses and resolves raw model output", () => {
    const result = parseSceneRecipe({ room: "bakery", character: "baker", props: [{ item: "jar", slot: "counter-top" }] }, CATALOG);
    expect(result.ok && result.resolved.props.filter((p) => p.slot === "counter-top").map((p) => p.item.id)).toEqual(["jar"]);
  });
});

describe("applyPoses", () => {
  it("overrides only the posed lines", () => {
    const posed = applyPoses(ORDERING_AT_THE_BAKERY, new Map([["l3", "think" as const]]));
    expect(posed.lines.find((l) => l.id === "l3")?.animation).toBe("think");
    expect(posed.lines.find((l) => l.id === "l1")?.animation).toBe("wave");
  });
});

describe("withRoomDefaults", () => {
  const ids = (props: readonly { item: { id: string }; slot: string }[]) => props.map((p) => `${p.item.id}@${p.slot}`);

  it("fills a bare room with its default set", () => {
    const { resolved, issues } = resolveRecipe({ room: "living-room", character: "clerk", props: [], poses: [] }, CATALOG);
    expect(issues).toEqual([]);
    expect(ids(resolved.props)).toEqual(ids(withRoomDefaults([], resolved.room, CATALOG)));
    expect(resolved.props.length).toBeGreaterThan(3);
  });

  it("fills only the slots a sparse recipe left empty", () => {
    const { resolved } = resolveRecipe(
      { room: "living-room", character: "clerk", props: [{ item: "photo-frame", slot: "counter-top" }], poses: [] },
      CATALOG,
    );
    expect(ids(resolved.props)).toEqual(["coffee-table@counter", "couch@back", "armchair@floor-left", "floor-lamp@floor-right", "photo-frame@counter-top"]);
  });

  it("leaves a recipe that fills every slot unchanged", () => {
    const props = [
      { item: "counter", slot: "counter" as const },
      { item: "menu", slot: "counter-top" as const },
      { item: "oven", slot: "back" as const },
      { item: "stool", slot: "floor-left" as const },
      { item: "chair", slot: "floor-right" as const },
    ];
    const { resolved } = resolveRecipe({ room: "bakery", character: "baker", props, poses: [] }, CATALOG);
    expect(ids(resolved.props)).toEqual(props.map((p) => `${p.item}@${p.slot}`));
  });

  it("gives every room a default for every slot", () => {
    for (const room of CATALOG.rooms) {
      for (const slot of room.slots) expect(room.defaultProps.some((p) => p.slot === slot.kind), `${room.id}/${slot.kind}`).toBe(true);
    }
  });

  it("gives every room defaults that resolve and place without issues", () => {
    for (const room of CATALOG.rooms) {
      const { resolved, issues } = resolveRecipe({ room: room.id, character: "clerk", props: [], poses: [] }, CATALOG);
      expect(issues, room.id).toEqual([]);
      expect(resolved.props.length, room.id).toBe(room.defaultProps.length);
      const composed = composeScene(resolved, { id: room.id });
      expect(composed.issues, room.id).toEqual([]);
      expect(composed.manifest.props.length, room.id).toBe(room.defaultProps.length);
    }
  });
});
