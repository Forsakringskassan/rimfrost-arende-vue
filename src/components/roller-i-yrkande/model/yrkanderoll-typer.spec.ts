import { describe, expect, it } from "vitest";
import { YRKANDEROLL_ETIKETT } from "./yrkanderoll-typer";

describe("YRKANDEROLL_ETIKETT", () => {
    it.each([
        ["BAS_SOKANDE", "Sökande"],
        ["BAS_DEN_SOM_INITIERAR_SAKFRAGAN", "Den som initierar sakfrågan"],
        ["BAS_DEN_SOM_SAKFRAGAN_AVSER", "Den som sakfrågan avser"],
        ["BAS_DEN_SOM_VARDAS", "Den som vårdas"],
        ["BAS_OMBUD", "Ombud"],
        ["BAS_STALLFORETRADARE", "Ställföreträdare"],
    ])("ska visa rätt etikett för %s", (kod, expected) => {
        expect.assertions(1);
        expect(
            YRKANDEROLL_ETIKETT[kod as keyof typeof YRKANDEROLL_ETIKETT],
        ).toBe(expected);
    });

    it("ska ha exakt de sex BAS-rollerna i Mimer-modellen", () => {
        expect.assertions(1);
        expect(Object.keys(YRKANDEROLL_ETIKETT)).toHaveLength(6);
    });
});
