<script setup lang="ts">
import { useId } from "vue";
import { FTable, defineTableColumns } from "@fkui/vue";
import { visaVarde } from "./model/individ";
import { type RollIYrkande, IDTYP_ETIKETT } from "./model/roll-i-yrkande";
import { YRKANDEROLL_ETIKETT } from "./model/yrkanderoll-typer";

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<RollIYrkande[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar de personer och organisationer som är kopplade till ett yrkande och deras roller.
 *
 * En person eller organisation med flera roller visas som en rad per roll.
 */
const { selectable = undefined, rubrik = "Personer och organisationer i yrkandet" } = defineProps<{
    /** Kopplingarna som ska visas i tabellen. */
    roller: RollIYrkande[];
    /**
     * Gör raderna valbara.
     * - `"single"` — endast en rad
     * - `"multi"` — flera rader
     * - undefined — avstängt
     */
    selectable?: "single" | "multi";
    /** Ange egen rubrik på modulen. Default är "Personer och organisationer i yrkandet" */
    rubrik?: string;
}>();

const columns = defineTableColumns<RollIYrkande>([
    {
        header: "Typ",
        type: "text",
        value: (row: RollIYrkande) => IDTYP_ETIKETT[row.individ.idTyp],
    },
    {
        header: "Personnummer/organisationsnummer",
        type: "text",
        value: (row: RollIYrkande) => visaVarde(row.individ),
    },
    {
        header: "Namn",
        type: "text",
        value: (row: RollIYrkande) => row.namn ?? "",
    },
    {
        header: "Roll",
        type: "text",
        value: (row: RollIYrkande) => YRKANDEROLL_ETIKETT[row.yrkanderoll],
    },
]);
const rubrikId = useId();
</script>

<template>
    <div data-test="roller-container">
        <h2 :id="rubrikId">{{ rubrik }}</h2>
        <f-table
            v-model:selected-rows="selectedRows"
            :rows="roller"
            :columns
            :selectable
            :aria-labelledby="rubrikId"
            key-attribute="id"
            data-test="roller-tabell"
        ></f-table>
    </div>
</template>
