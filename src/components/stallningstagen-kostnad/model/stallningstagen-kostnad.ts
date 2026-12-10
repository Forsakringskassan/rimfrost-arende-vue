import { type Periodisering } from "./periodisering";
import { type StallningstagnaKostnadstyper } from "./stallningstagna-kostnadstyper";

/**
 * * @public
 *
 * Type definitions for ställningstagen kostnad
 */
export interface StallningstagenKostnad {
    bedomdIKostnadTyp: StallningstagnaKostnadstyper;
    bedomdKostnadBelopp: number;
    bedomdKostnadFrom: string;
    bedomdkostnadTom?: string;
    periodisering: Periodisering;
    bedomdKostnadDatum: string;
}
