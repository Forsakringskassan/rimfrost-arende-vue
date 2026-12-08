import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";

/**
 * Mock kostnader data
 */

export const stallningstagnaKostnader: StallningstagenKostnad[] = [
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 3500,
        bedomdKostnadFrom: "2027-03-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "månad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 3000,
        bedomdKostnadFrom: "2026-12-01",
        bedomdkostnadTom: "2027-03-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "månad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 2500,
        bedomdKostnadFrom: "2026-06-01",
        bedomdkostnadTom: "2026-12-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "månad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 2000,
        bedomdKostnadFrom: "2025-01-01",
        bedomdkostnadTom: "2026-06-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "månad",
    },
    {
        bedomdIKostnadTyp: "forsorjningskostnad",
        bedomdKostnadBelopp: 5321,
        bedomdKostnadFrom: "2025-01-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "månad",
    },
];
