import { describe, expect, it } from "vitest";
import { PERIODISERING_ETIKETT } from "./periodisering";

describe("PERIODISERING_ETIKETT", () => {
    it.each([
        ["manad", "Månad"],
        ["vecka", "Vecka"],
        ["dag", "Dag"],
        ["engangs", "Engångs"],
    ])("ska visa rätt etikett för %s", (key, expected) => {
        expect.assertions(1);
        expect(
            PERIODISERING_ETIKETT[key as keyof typeof PERIODISERING_ETIKETT],
        ).toBe(expected);
    });
});
