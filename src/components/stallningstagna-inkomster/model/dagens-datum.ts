/**
 * Dagens datum i lokal tid som `YYYY-MM-DD`.
 *
 * `toISOString()` ger UTC-datumet, som är gårdagens datum strax efter midnatt svensk tid.
 *
 * @internal
 */
export function dagensDatum(nu: Date = new Date()): string {
    const ar = String(nu.getFullYear());
    const manad = String(nu.getMonth() + 1).padStart(2, "0");
    const dag = String(nu.getDate()).padStart(2, "0");
    return `${ar}-${manad}-${dag}`;
}
