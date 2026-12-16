/**
 * Periodisering
 *
 * @public
 */
export type Periodisering = "manad" | "vecka" | "dag" | "engangs";

/**
 * Visningstext för periodisering.
 *
 * @public
 */
export const PERIODISERING_ETIKETT: Record<Periodisering, string> = {
    manad: "Månad",
    vecka: "Vecka",
    dag: "Dag",
    engangs: "Engångs",
};
