import {
    formatPersonnummer,
    parseOrganisationsnummer,
    parsePersonnummer,
} from "@fkui/logic";
import { type Individ, type RollIYrkande } from "./roll-i-yrkande";
import { type YrkanderollTyper } from "./yrkanderoll-typer";

/**
 * Normaliserar numret så att samma person eller organisation jämförs lika oavsett hur numret skrevs.
 *
 * @internal
 */
export function normaliseraVarde(individ: Individ): string {
    const tolkat =
        individ.idTyp === "PERSONNUMMER"
            ? parsePersonnummer(individ.varde)
            : parseOrganisationsnummer(individ.varde);
    return tolkat ?? individ.varde.trim();
}

/**
 * Numret som det visas i tabellen. FKUI:s formatPersonnummer väljer + utifrån årtalet,
 * så samma visning som i FKUI:s fält. Det sparade värdet har alltid 12 siffror.
 *
 * Numret som det visas i tabellen: personnummer med 10 siffror (som i FKUI:s fält),
 * organisationsnummer som NNNNNN-NNNN.
 *
 * @internal
 */
export function visaVarde(individ: Individ): string {
    if (individ.idTyp === "PERSONNUMMER") {
        return (
            formatPersonnummer(parsePersonnummer(individ.varde)) ??
            individ.varde
        );
    }
    return parseOrganisationsnummer(individ.varde) ?? individ.varde;
}

/**
 * De roller som personen eller organisationen redan har i yrkandet.
 * Används för att stoppa dubbletter (samma nummer med samma roll).
 *
 * @internal
 * @param kopplingar - alla kopplingar i yrkandet
 * @param individ - personen eller organisationen som läggs till eller ändras
 * @param exkluderaId - kopplingen som ändras, som inte ska räknas som dubblett
 */
export function upptagnaRoller(
    kopplingar: RollIYrkande[],
    individ: Partial<Individ>,
    exkluderaId?: string,
): YrkanderollTyper[] {
    const { idTyp, varde } = individ;
    if (!idTyp || !varde) {
        return [];
    }
    const nummer = normaliseraVarde({ idTyp, varde });
    return kopplingar
        .filter((koppling) => koppling.id !== exkluderaId)
        .filter((koppling) => koppling.individ.idTyp === idTyp)
        .filter((koppling) => normaliseraVarde(koppling.individ) === nummer)
        .map((koppling) => koppling.yrkanderoll);
}

/**
 * Skapar ett nytt id (UUID) för en koppling.
 *
 * @internal
 */
export function nyttId(): string {
    if (typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    /* randomUUID finns bara i säkra kontexter (https/localhost). getRandomValues finns alltid. */
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) =>
        byte.toString(16).padStart(2, "0"),
    ).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
