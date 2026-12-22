import { type Periodisering } from "./periodisering";
import { type StallningstagnaInkomsttyper } from "./stallningstagna-inkomsttyper";

/**
 * Ställningstagen inkomst enligt Mimer-modellen. Alla fält är obligatoriska.
 *
 * @public
 */
export interface StallningstagenInkomst {
    bedomdInkomstTyp: StallningstagnaInkomsttyper;
    bedomdInkomstBelopp: number;
    bedomdInkomstFrom: string;
    bedomdInkomstTom: string;
    periodisering: Periodisering;
    bedomdInkomstDatum: string;
}
