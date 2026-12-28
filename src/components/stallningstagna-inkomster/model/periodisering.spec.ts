import { describe, expect, it } from "vitest";
import { PERIODISERING_ETIKETT } from "./periodisering";

describe("PERIODISERING_ETIKETT", () => {
    it.each([
        ["dag", "Dag"],
        ["vecka", "Vecka"],
        ["manad", "Månad"],
        ["ar", "År"],
        ["engangs", "Engångs"],
    ])("ska visa rätt etikett för %s", (key, expected) => {
        expect.assertions(1);
        expect(
            PERIODISERING_ETIKETT[key as keyof typeof PERIODISERING_ETIKETT],
        ).toBe(expected);
    });

    it("ska ha exakt de fem värdena i Mimer-modellen", () => {
        expect.assertions(1);
        expect(Object.keys(PERIODISERING_ETIKETT)).toHaveLength(5);
    });
});
