<script setup lang="ts">
import { FSortFilterDataset, FTable, defineTableColumns } from "@fkui/vue";
import { PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";
import { KOSTNADSTYP_ETIKETT } from "./model/stallningstagna-kostnadstyper";

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<StallningstagenKostnad[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar flera ställningstagna kostnader i en tabell.
 *
 * Används när handläggaren behöver se eller välja en eller flera
 * ställningstagna kostnader.
 */
const {
    selectable = undefined,
    rubrik = "Ställningstagna kostnader",
    sortable,
} = defineProps<{
    /** De ställningstagna kostnader som ska visas i tabellen. */
    kostnader: StallningstagenKostnad[];
    /**
     * Gör raderna valbara.
     * - `"single"` — endast en rad
     * - `"multi"` — flera rader
     * - undefined — avstängt
     */
    selectable?: "single" | "multi";
    /** Ange egen rubrik på modulen. Default är "Ställningstagna kostnader" */
    rubrik?: string;
    /** Aktiverar FSortFilterDataset (sökruta + sortering). */
    sortable?: boolean;
}>();

const columns = defineTableColumns<StallningstagenKostnad>([
    {
        key: "bedomdIKostnadTyp",
        header: "Kostnadstyp",
        type: "text",
        value: (row: StallningstagenKostnad) => KOSTNADSTYP_ETIKETT[row.bedomdIKostnadTyp],
    },
    {
        key: "bedomdKostnadBelopp",
        header: "Belopp",
        type: "text:currency",
    },
    {
        key: "bedomdKostnadFrom",
        header: "Från och med",
        type: "text:date",
    },
    {
        key: "bedomdkostnadTom",
        header: "Till och med",
        type: "text:date",
    },
    {
        key: "periodisering",
        header: "Periodisering",
        type: "text",
        value: (row: StallningstagenKostnad) => PERIODISERING_ETIKETT[row.periodisering],
    },
    {
        key: "bedomdKostnadDatum",
        header: "Datum",
        type: "text:date",
    },
]);
// attgora: Låt konsumenten välja vilka attribut som ska vara sorterbara
const sortableAttributes = {
    bedomdKostnadBelopp: "Belopp",
    bedomdKostnadFrom: "Från och med",
    bedomdkostnadTom: "Till och med",
    bedomdKostnadDatum: "Datum",
};
</script>

<template>
    <div data-test="kostnader-container">
        <h2 id="rubrik">{{ rubrik }}</h2>
        <f-sort-filter-dataset v-if="sortable" :data="kostnader" :sortable-attributes show-sort show-filter>
            <template #default="{ sortFilterResult }">
                <f-table
                    v-model:selected-rows="selectedRows"
                    :rows="sortFilterResult"
                    :columns
                    :selectable
                    aria-labelledby="rubrik"
                    data-test="kostnader-tabell"
                ></f-table>
            </template>
        </f-sort-filter-dataset>
        <f-table
            v-else
            v-model:selected-rows="selectedRows"
            :rows="kostnader"
            :columns
            :selectable
            aria-labelledby="rubrik"
            data-test="kostnader-tabell"
        ></f-table>
    </div>
</template>
