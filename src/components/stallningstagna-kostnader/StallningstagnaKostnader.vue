<script setup lang="ts">
import RedigeraInlineStallningstagnaKostnader from "./RedigeraInlineStallningstagnaKostnader.vue";
import RedigeraModalStallningstagnaKostnader from "./RedigeraModalStallningstagnaKostnader.vue";
import VisaStallningstagnaKostnader from "./VisaStallningstagnaKostnader.vue";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad.ts";

/**
 * Tvåvägs-bindning för raderna i tabellen
 */
const kostnader = defineModel<StallningstagenKostnad[]>({ required: true });

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<StallningstagenKostnad[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar flera ställningstagna kostnader i en tabell.
 *
 * Används när handläggaren behöver ändra, ta bort eller lägga till ställningstagna kostnader.
 */
const {
    rubrik = "Ställningstagna kostnader",
    inline,
    selectable = undefined,
    sortable,
    readonly,
} = defineProps<{
    /** Ange egen rubrik på modulen. Default är "Ställningstagna kostnader" */
    rubrik?: string;
    /** Aktiverar inline-redigering i tabellen. */
    inline?: boolean;
    /** Aktiverar FSortFilterDataset (sökruta + sortering). */
    sortable?: boolean;
    /**
     * Gör raderna valbara.
     * - `"single"` — endast en rad
     * - `"multi"` — flera rader
     * - undefined — avstängt
     */
    selectable?: "single" | "multi" | undefined;
    /** Låser tabellen i visningsläge. */
    readonly?: boolean;
}>();
// attgora: låt konsumenten dölja kolumner och välja vilka attribut som är sorterbara.
</script>

<template>
    <div v-if="readonly">
        <visa-stallningstagna-kostnader
            v-model:selected-rows="selectedRows"
            :kostnader
            :rubrik
            :selectable
            :sortable
        ></visa-stallningstagna-kostnader>
    </div>
    <div v-else>
        <redigera-inline-stallningstagna-kostnader
            v-if="inline"
            v-model="kostnader"
            v-model:selected-rows="selectedRows"
            :rubrik
            :sortable
            :selectable
        ></redigera-inline-stallningstagna-kostnader>
        <redigera-modal-stallningstagna-kostnader
            v-else
            v-model="kostnader"
            v-model:selected-rows="selectedRows"
            :rubrik
            :sortable
            :selectable
        ></redigera-modal-stallningstagna-kostnader>
    </div>
</template>
