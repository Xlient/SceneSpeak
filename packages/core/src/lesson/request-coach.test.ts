import { describe, expect, it } from "vitest";
import { coachLessonRequest, composeLessonRequest } from "./request-coach";

const done = (text: string) => Object.fromEntries(coachLessonRequest(text).map((c) => [c.part, c.done]));

describe("coachLessonRequest", () => {
  it("flags everything missing in a vague request", () => {
    expect(done("money")).toEqual({ place: false, person: false, goal: false, detail: false });
  });

  it("passes a specific request", () => {
    expect(done("At the bank, asking the cashier to exchange 100 dollars into euros")).toEqual({ place: true, person: true, goal: true, detail: true });
  });

  it("matches plurals and -ing forms", () => {
    expect(done("ordering from waiters")).toMatchObject({ person: true, goal: true });
  });

  it("counts any 'at the …' phrase as a place", () => {
    expect(done("at the laundromat")).toMatchObject({ place: true });
  });

  it("doesn't match a term inside another word", () => {
    expect(done("a barbecue")).toMatchObject({ place: false });
  });

  it("gives a tip for every part", () => {
    for (const check of coachLessonRequest("")) expect(check.tip.length).toBeGreaterThan(10);
  });
});

describe("composeLessonRequest", () => {
  it("joins the three answers into one request", () => {
    expect(composeLessonRequest({ place: "the hotel", person: "the receptionist", goal: "ask for more towels." })).toBe(
      "At the hotel, talking to the receptionist: ask for more towels",
    );
  });

  it("drops a repeated 'at' or 'to'", () => {
    expect(composeLessonRequest({ place: "at the bank", person: "to a teller", goal: "open an account" })).toBe(
      "At the bank, talking to a teller: open an account",
    );
  });

  it("leaves out blank answers", () => {
    expect(composeLessonRequest({ place: "", person: "", goal: "order a coffee" })).toBe("Order a coffee");
    expect(composeLessonRequest({ place: "a market", person: " ", goal: "" })).toBe("At a market");
  });
});
