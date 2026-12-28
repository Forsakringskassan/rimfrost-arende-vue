import { describe, expect, it } from "vitest";
import { INKOMSTTYP_ETIKETT } from "./stallningstagna-inkomsttyper";

describe("INKOMSTTYP_ETIKETT", () => {
    it.each([
        ["pgi", "PGI"],
        ["bgi", "BGI"],
        ["hushallsinkomst", "Hushållsinkomst"],
        ["inkomstformaga-fore-skatt", "Inkomstförmåga före skatt"],
        ["inkomstformaga-efter-skatt", "Inkomstförmåga efter skatt"],
        ["livranteunderlag", "Livränteunderlag"],
        ["antagandeinkomst", "Antagandeinkomst"],
        [
            "berakningsunderlag-for-dagpenning-till-totalforsvarspliktiga",
            "Beräkningsunderlag för dagpenning till totalförsvarspliktiga",
        ],
    ])("ska visa rätt etikett för %s", (kod, expected) => {
        expect.assertions(1);
        expect(INKOMSTTYP_ETIKETT[kod as keyof typeof INKOMSTTYP_ETIKETT]).toBe(
            expected,
        );
    });

    it("ska ha exakt de åtta värdena i Mimer-modellen", () => {
        expect.assertions(1);
        expect(Object.keys(INKOMSTTYP_ETIKETT)).toHaveLength(8);
    });
});
