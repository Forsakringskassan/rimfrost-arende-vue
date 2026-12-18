import { describe, expect, it } from "vitest";
import { KOSTNADSTYP_ETIKETT } from "./stallningstagna-kostnadstyper";

describe("KOSTNADSTYP_ETIKETT", () => {
    it.each([
        ["boendekostnad", "Boendekostnad"],
        ["forsorjningskostnad", "Försörjningskostnad"],
    ])("ska visa rätt etikett för %s", (key, expected) => {
        expect.assertions(1);
        expect(
            KOSTNADSTYP_ETIKETT[key as keyof typeof KOSTNADSTYP_ETIKETT],
        ).toBe(expected);
    });
});
