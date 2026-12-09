import { describe, expect, it } from "vitest";
import { compare, emission, total, validate, EMPTY } from "./emissions";

describe("emissions", () => {
  it("10 km car × 0.1 = 1 kg CO2e", () => {
    expect(emission(10, 0.1)).toBe(1);
    expect(total({ ...EMPTY, car: 10 })).toBe(1);
  });
  it("sums all activities with demo factors", () => {
    expect(total({ electricity: 10, car: 10, publicTransport: 10, waste: 10 })).toBe(13.4);
  });
  it("rejects negative and invalid input", () => {
    expect(validate("-5")).toBe("Value cannot be negative");
    expect(validate("abc")).toBe("Enter a valid number");
    expect(emission(-5, 0.7)).toBe(0);
  });
  it("computes scenario reduction", () => {
    expect(compare(10, 8)).toEqual({ diff: -2, pct: -20, reduces: true });
  });
});
