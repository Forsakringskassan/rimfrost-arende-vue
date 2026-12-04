/**
 * Periodisering (Mimer: StallningstagnaPeriodiseringer)
 *
 * @public
 */
export type Periodisering = "månad" | "vecka" | "dag" | "engångs";

/**
 * Visningstext för periodisering.
 *
 * @public
 */
export const PERIODISERING_ETIKETT: Record<Periodisering, string> = {
    månad: "Månad",
    vecka: "Vecka",
    dag: "Dag",
    engångs: "Engångskostnad",
};

/**
 * Visningstext för periodisering som en lista av strängar.
 * Används främst för att definiera 'options' för periodisering-
 * kolumnens dropplista.
 *
 * @public
 */
export const PeriodiseringEtiketter = [
    "Månad",
    "Vecka",
    "Dag",
    "Engångskostnad",
];
