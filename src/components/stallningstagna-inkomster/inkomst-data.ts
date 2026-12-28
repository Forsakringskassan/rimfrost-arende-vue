import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";

/**
 * Mock-data för ställningstagna inkomster
 */
export const stallningstagnaInkomster: StallningstagenInkomst[] = [
    {
        bedomdInkomstTyp: "pgi",
        bedomdInkomstBelopp: 420_000,
        bedomdInkomstFrom: "2026-01-01",
        bedomdInkomstTom: "2026-12-31",
        periodisering: "ar",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "bgi",
        bedomdInkomstBelopp: 35_000,
        bedomdInkomstFrom: "2026-06-01",
        bedomdInkomstTom: "2026-12-31",
        periodisering: "manad",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "hushallsinkomst",
        bedomdInkomstBelopp: 52_000,
        bedomdInkomstFrom: "2026-01-01",
        bedomdInkomstTom: "2026-06-30",
        periodisering: "manad",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "inkomstformaga-fore-skatt",
        bedomdInkomstBelopp: 1800,
        bedomdInkomstFrom: "2025-01-01",
        bedomdInkomstTom: "2025-12-31",
        periodisering: "dag",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "antagandeinkomst",
        bedomdInkomstBelopp: 25_000,
        bedomdInkomstFrom: "2025-03-01",
        bedomdInkomstTom: "2025-03-01",
        periodisering: "engangs",
        bedomdInkomstDatum: "2026-11-24",
    },
];
