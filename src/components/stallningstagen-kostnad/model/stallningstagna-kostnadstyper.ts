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

/**
 * Visningstext för StallningstagnaKostnadstyper som en lista av strängar.
 * Används främst för att definiera 'options' för kostnadstyp-
 * kolumnens dropplista.
 *
 * @public
 */

export const StallningstagnaKostnadstypetiketter = [
    "Boendekostnad",
    "Försörjningskostnad",
];
