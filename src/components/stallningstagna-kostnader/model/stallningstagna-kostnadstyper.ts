/**
 * StallningstagnaKostnadstyper
 *
 * @public
 */
export type StallningstagnaKostnadstyper =
    "boendekostnad" | "forsorjningskostnad";

/**
 * Visningstext för StallningstagnaKostnadstyper.
 *
 * @public
 */
export const KOSTNADSTYP_ETIKETT: Record<StallningstagnaKostnadstyper, string> =
    {
        boendekostnad: "Boendekostnad",
        forsorjningskostnad: "Försörjningskostnad",
    };
