<script setup lang="ts">
import RedigeraInlineStallningstagnaInkomster from "./RedigeraInlineStallningstagnaInkomster.vue";
import RedigeraModalStallningstagnaInkomster from "./RedigeraModalStallningstagnaInkomster.vue";
import VisaStallningstagnaInkomster from "./VisaStallningstagnaInkomster.vue";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst.ts";

/**
 * Tvåvägs-bindning för raderna i tabellen
 */
const inkomster = defineModel<StallningstagenInkomst[]>({ required: true });

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<StallningstagenInkomst[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar flera ställningstagna inkomster i en tabell.
 *
 * Används när handläggaren behöver se, ändra, ta bort eller lägga till ställningstagna inkomster.
 * Använd `readonly` för kundens inkomster och en redigerbar instans för inkomsterna i handläggningen.
 */
const {
    rubrik = "Ställningstagna inkomster",
    inline,
    selectable = undefined,
    sortable,
    readonly,
} = defineProps<{
    /** Ange egen rubrik på modulen. Default är "Ställningstagna inkomster" */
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
</script>

<template>
    <div v-if="readonly">
        <visa-stallningstagna-inkomster
            v-model:selected-rows="selectedRows"
            :inkomster
            :rubrik
            :selectable
            :sortable
        ></visa-stallningstagna-inkomster>
    </div>
    <div v-else>
        <redigera-inline-stallningstagna-inkomster
            v-if="inline"
            v-model="inkomster"
            v-model:selected-rows="selectedRows"
            :rubrik
            :sortable
            :selectable
        ></redigera-inline-stallningstagna-inkomster>
        <redigera-modal-stallningstagna-inkomster
            v-else
            v-model="inkomster"
            v-model:selected-rows="selectedRows"
            :rubrik
            :sortable
            :selectable
        ></redigera-modal-stallningstagna-inkomster>
    </div>
</template>
