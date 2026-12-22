import { describe, expect, it } from "vitest";
import { dagensDatum } from "./dagens-datum";

describe("dagensDatum", () => {
    it("ska ge datumet i lokal tid som YYYY-MM-DD", () => {
        expect.assertions(1);
        expect(dagensDatum(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
    });

    it("ska använda dagens datum som standard", () => {
        expect.assertions(1);
        expect(dagensDatum()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
});
