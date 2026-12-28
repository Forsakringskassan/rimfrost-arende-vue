import { describe, expect, it } from "vitest";
import { tomMinDate } from "./tom-validering";

describe("tomMinDate", () => {
    it("ska använda fr.o.m som lägsta datum", () => {
        expect.assertions(1);
        expect(tomMinDate("2026-03-01").limit).toBe("2026-03-01");
    });

    it.each([[undefined], [""], ["2026-3-1"], ["inte ett datum"]])(
        "ska använda ett reservdatum när fr.o.m är %j",
        (from) => {
            expect.assertions(1);
            expect(tomMinDate(from).limit).toBe("1900-01-01");
        },
    );

    it("ska ha ett felmeddelande som förklarar regeln", () => {
        expect.assertions(1);
        expect(tomMinDate("2026-03-01").errorMessage).toBe(
            "Till och med kan inte vara tidigare än från och med.",
        );
    });
});
