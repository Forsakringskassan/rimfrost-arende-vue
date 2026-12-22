const ISO_DATUM = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Lägsta tillåtna datum när fr.o.m saknas eller är ogiltigt.
 */
const RESERVDATUM = "1900-01-01";

/**
 * Valideringsregel för "Till och med": datumet får inte vara tidigare än
 * "Från och med". Används med FKUI:s `minDate`-validator.
 *
 * @internal
 */
export function tomMinDate(from: string | undefined): {
    limit: string;
    errorMessage: string;
} {
    return {
        limit: from && ISO_DATUM.test(from) ? from : RESERVDATUM,
        errorMessage: "Till och med kan inte vara tidigare än från och med.",
    };
}
