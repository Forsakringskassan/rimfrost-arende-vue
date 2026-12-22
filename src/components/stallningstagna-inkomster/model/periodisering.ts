/**
 * Periodisering enligt Mimer-modellen.
 *
 * @public
 */
export type Periodisering = "dag" | "vecka" | "manad" | "ar" | "engangs";

/**
 * Visningstext för periodisering.
 *
 * @public
 */
export const PERIODISERING_ETIKETT: Record<Periodisering, string> = {
    dag: "Dag",
    vecka: "Vecka",
    manad: "Månad",
    ar: "År",
    engangs: "Engångs",
};
