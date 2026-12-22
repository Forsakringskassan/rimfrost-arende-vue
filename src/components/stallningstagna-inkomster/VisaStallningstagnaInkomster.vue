<script setup lang="ts">
import { useId } from "vue";
import { FSortFilterDataset, FTable, defineTableColumns } from "@fkui/vue";
import { PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";
import { INKOMSTTYP_ETIKETT } from "./model/stallningstagna-inkomsttyper";

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<StallningstagenInkomst[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar flera ställningstagna inkomster i en tabell.
 *
 * Används när handläggaren behöver se eller välja en eller flera
 * ställningstagna inkomster.
 */
const {
    selectable = undefined,
    rubrik = "Ställningstagna inkomster",
    sortable,
} = defineProps<{
    /** De ställningstagna inkomster som ska visas i tabellen. */
    inkomster: StallningstagenInkomst[];
    /**
     * Gör raderna valbara.
     * - `"single"` — endast en rad
     * - `"multi"` — flera rader
     * - undefined — avstängt
     */
    selectable?: "single" | "multi";
    /** Ange egen rubrik på modulen. Default är "Ställningstagna inkomster" */
    rubrik?: string;
    /** Aktiverar FSortFilterDataset (sökruta + sortering). */
    sortable?: boolean;
}>();

const columns = defineTableColumns<StallningstagenInkomst>([
    {
        key: "bedomdInkomstTyp",
        header: "Inkomsttyp",
        type: "text",
        value: (row: StallningstagenInkomst) => INKOMSTTYP_ETIKETT[row.bedomdInkomstTyp],
    },
    {
        key: "bedomdInkomstBelopp",
        header: "Belopp",
        type: "text:currency",
    },
    {
        key: "bedomdInkomstFrom",
        header: "Från och med",
        type: "text:date",
    },
    {
        key: "bedomdInkomstTom",
        header: "Till och med",
        type: "text:date",
    },
    {
        key: "periodisering",
        header: "Periodisering",
        type: "text",
        value: (row: StallningstagenInkomst) => PERIODISERING_ETIKETT[row.periodisering],
    },
    {
        key: "bedomdInkomstDatum",
        header: "Datum",
        type: "text:date",
    },
]);
const rubrikId = useId();

// attgora: Låt konsumenten välja vilka attribut som ska vara sorterbara
const sortableAttributes = {
    bedomdInkomstBelopp: "Belopp",
    bedomdInkomstFrom: "Från och med",
    bedomdInkomstTom: "Till och med",
    bedomdInkomstDatum: "Datum",
};
</script>

<template>
    <div data-test="inkomster-container">
        <h2 :id="rubrikId">{{ rubrik }}</h2>
        <f-sort-filter-dataset v-if="sortable" :data="inkomster" :sortable-attributes show-sort show-filter>
            <template #default="{ sortFilterResult }">
                <f-table
                    v-model:selected-rows="selectedRows"
                    :rows="sortFilterResult"
                    :columns
                    :selectable
                    :aria-labelledby="rubrikId"
                    data-test="inkomster-tabell"
                ></f-table>
            </template>
        </f-sort-filter-dataset>
        <f-table
            v-else
            v-model:selected-rows="selectedRows"
            :rows="inkomster"
            :columns
            :selectable
            :aria-labelledby="rubrikId"
            data-test="inkomster-tabell"
        ></f-table>
    </div>
</template>
