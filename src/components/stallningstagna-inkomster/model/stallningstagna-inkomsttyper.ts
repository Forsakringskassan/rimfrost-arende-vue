/**
 * StallningstagnaInkomsttyper enligt Mimer-modellen. Värdet är typens kod.
 *
 * @public
 */
export type StallningstagnaInkomsttyper =
    | "pgi"
    | "bgi"
    | "hushallsinkomst"
    | "inkomstformaga-fore-skatt"
    | "inkomstformaga-efter-skatt"
    | "livranteunderlag"
    | "antagandeinkomst"
    | "berakningsunderlag-for-dagpenning-till-totalforsvarspliktiga";

/**
 * Visningstext för StallningstagnaInkomsttyper (namn enligt Mimer-modellen).
 *
 * @public
 */
export const INKOMSTTYP_ETIKETT: Record<StallningstagnaInkomsttyper, string> = {
    pgi: "PGI",
    bgi: "BGI",
    hushallsinkomst: "Hushållsinkomst",
    "inkomstformaga-fore-skatt": "Inkomstförmåga före skatt",
    "inkomstformaga-efter-skatt": "Inkomstförmåga efter skatt",
    livranteunderlag: "Livränteunderlag",
    antagandeinkomst: "Antagandeinkomst",
    "berakningsunderlag-for-dagpenning-till-totalforsvarspliktiga":
        "Beräkningsunderlag för dagpenning till totalförsvarspliktiga",
};
