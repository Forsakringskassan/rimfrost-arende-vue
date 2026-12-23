import { type YrkanderollTyper } from "./yrkanderoll-typer";

/**
 * Typ av identitet enligt Mimers referensdata `IDTyper`. Bara personnummer och organisationsnummer ingår.
 *
 * @public
 */
export type IdTyp = "PERSONNUMMER" | "ORGANISATIONSNUMMER";

/**
 * Visningstext för IdTyp.
 *
 * @public
 */
export const IDTYP_ETIKETT: Record<IdTyp, string> = {
    PERSONNUMMER: "Person",
    ORGANISATIONSNUMMER: "Organisation",
};

/**
 * Den person eller organisation som kopplas till yrkandet, enligt Mimers `IDTyp`.
 *
 * @public
 */
export interface Individ {
    /** Personnummer eller organisationsnummer. */
    idTyp: IdTyp;
    /**
     * Numret i det format som FKUI:s fält ger: personnummer med 12 siffror
     * (ÅÅÅÅMMDD-NNNN) och organisationsnummer som NNNNNN-NNNN.
     */
    varde: string;
}

/**
 * En persons eller organisations roll i ett yrkande, enligt Mimers `RollIYrkande`.
 *
 * `avserYrkande` och `avserPersontyp` ingår inte. Värdapplikationen vet vilket yrkande det gäller.
 * En person eller organisation med flera roller har en koppling per roll.
 *
 * @public
 */
export interface RollIYrkande {
    /** Kopplingens id (UUID). Behålls när rollen ändras. */
    id: string;
    /** Personen eller organisationen. */
    individ: Individ;
    /** Rollen i yrkandet. */
    yrkanderoll: YrkanderollTyper;
    /** Namn att visa. Modulen slår inte upp namn själv. */
    namn?: string;
}
