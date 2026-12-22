import { describe, expect, it } from "vitest";
import { normaliseraVarde, nyttId, upptagnaRoller, visaVarde } from "./individ";
import { type RollIYrkande } from "./roll-i-yrkande";

const kopplingar: RollIYrkande[] = [
    {
        id: "a",
        individ: { idTyp: "PERSONNUMMER", varde: "19850101-1236" },
        yrkanderoll: "BAS_SOKANDE",
    },
    {
        id: "b",
        individ: { idTyp: "PERSONNUMMER", varde: "19850101-1236" },
        yrkanderoll: "BAS_DEN_SOM_VARDAS",
    },
    {
        id: "c",
        individ: { idTyp: "ORGANISATIONSNUMMER", varde: "556677-8899" },
        yrkanderoll: "BAS_OMBUD",
    },
];

describe("normaliseraVarde", () => {
    it("ska tolka personnummer med 10 och 12 siffror lika", () => {
        expect.assertions(2);
        expect(
            normaliseraVarde({ idTyp: "PERSONNUMMER", varde: "850101-1236" }),
        ).toBe("19850101-1236");
        expect(
            normaliseraVarde({ idTyp: "PERSONNUMMER", varde: "198501011236" }),
        ).toBe("19850101-1236");
    });

    it("ska tolka organisationsnummer med och utan bindestreck lika", () => {
        expect.assertions(1);
        expect(
            normaliseraVarde({
                idTyp: "ORGANISATIONSNUMMER",
                varde: "5566778899",
            }),
        ).toBe("556677-8899");
    });

    it("ska behålla värdet om det inte går att tolka", () => {
        expect.assertions(1);
        expect(
            normaliseraVarde({ idTyp: "PERSONNUMMER", varde: " abc " }),
        ).toBe("abc");
    });
});

describe("visaVarde", () => {
    it("ska visa personnummer med 10 siffror", () => {
        expect.assertions(1);
        expect(
            visaVarde({ idTyp: "PERSONNUMMER", varde: "19850101-1236" }),
        ).toBe("850101-1236");
    });

    it("ska visa plustecken för personer över 100 år, som FKUI", () => {
        expect.assertions(1);
        expect(
            visaVarde({ idTyp: "PERSONNUMMER", varde: "19121212-1212" }),
        ).toBe("121212+1212");
    });

    it("ska visa organisationsnummer med bindestreck", () => {
        expect.assertions(1);
        expect(
            visaVarde({ idTyp: "ORGANISATIONSNUMMER", varde: "5566778899" }),
        ).toBe("556677-8899");
    });
});

describe("upptagnaRoller", () => {
    it("ska ge de roller som numret redan har", () => {
        expect.assertions(1);
        expect(
            upptagnaRoller(kopplingar, {
                idTyp: "PERSONNUMMER",
                varde: "850101-1236",
            }),
        ).toStrictEqual(["BAS_SOKANDE", "BAS_DEN_SOM_VARDAS"]);
    });

    it("ska inte räkna kopplingen som ändras", () => {
        expect.assertions(1);
        expect(
            upptagnaRoller(
                kopplingar,
                { idTyp: "PERSONNUMMER", varde: "19850101-1236" },
                "a",
            ),
        ).toStrictEqual(["BAS_DEN_SOM_VARDAS"]);
    });

    it("ska skilja på personnummer och organisationsnummer", () => {
        expect.assertions(1);
        expect(
            upptagnaRoller(kopplingar, {
                idTyp: "PERSONNUMMER",
                varde: "556677-8899",
            }),
        ).toStrictEqual([]);
    });

    it("ska ge en tom lista när numret saknas", () => {
        expect.assertions(2);
        expect(
            upptagnaRoller(kopplingar, { idTyp: "PERSONNUMMER" }),
        ).toStrictEqual([]);
        expect(upptagnaRoller(kopplingar, {})).toStrictEqual([]);
    });
});

describe("nyttId", () => {
    it("ska skapa ett UUID även utan crypto.randomUUID", () => {
        expect.assertions(1);
        Object.defineProperty(crypto, "randomUUID", {
            value: undefined,
            configurable: true,
        });
        try {
            expect(nyttId()).toMatch(
                /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/,
            );
        } finally {
            Reflect.deleteProperty(crypto, "randomUUID");
        }
    });

    it("ska ge ett nytt UUID varje gång", () => {
        expect.assertions(2);
        const id = nyttId();
        expect(id).toMatch(
            /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/,
        );
        expect(nyttId()).not.toBe(id);
    });
});
