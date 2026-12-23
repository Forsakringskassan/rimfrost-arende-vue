/**
 * Roller i yrkande enligt Mimers referensdata `YrkanderollTyper`. Värdet är enumvärdet i Mimer.
 *
 * Bara de gemensamma BAS-rollerna ingår. SJP-rollerna gäller sjukpenning.
 *
 * @public
 */
export type YrkanderollTyper =
    | "BAS_SOKANDE"
    | "BAS_DEN_SOM_INITIERAR_SAKFRAGAN"
    | "BAS_DEN_SOM_SAKFRAGAN_AVSER"
    | "BAS_DEN_SOM_VARDAS"
    | "BAS_OMBUD"
    | "BAS_STALLFORETRADARE";

/**
 * Visningstext för YrkanderollTyper. Mimer har inga svenska namn för rollerna, så de definieras här.
 *
 * @public
 */
export const YRKANDEROLL_ETIKETT: Record<YrkanderollTyper, string> = {
    BAS_SOKANDE: "Sökande",
    BAS_DEN_SOM_INITIERAR_SAKFRAGAN: "Den som initierar sakfrågan",
    BAS_DEN_SOM_SAKFRAGAN_AVSER: "Den som sakfrågan avser",
    BAS_DEN_SOM_VARDAS: "Den som vårdas",
    BAS_OMBUD: "Ombud",
    BAS_STALLFORETRADARE: "Ställföreträdare",
};
