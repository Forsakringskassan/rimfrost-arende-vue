<script setup lang="ts">
import RedigeraRollerIYrkande from "./RedigeraRollerIYrkande.vue";
import VisaRollerIYrkande from "./VisaRollerIYrkande.vue";
import { type RollIYrkande } from "./model/roll-i-yrkande";

/**
 * Tvåvägs-bindning för kopplingarna i tabellen
 */
const roller = defineModel<RollIYrkande[]>({ required: true });

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<RollIYrkande[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar de personer och organisationer som är kopplade till ett yrkande och deras roller.
 *
 * Handläggaren kan lägga till personer och organisationer via personnummer eller organisationsnummer,
 * ändra roll och ta bort kopplingar. Använd `readonly` när kopplingarna bara ska visas.
 */
const {
    rubrik = "Personer och organisationer i yrkandet",
    selectable = undefined,
    readonly,
} = defineProps<{
    /** Ange egen rubrik på modulen. Default är "Personer och organisationer i yrkandet" */
    rubrik?: string;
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
        <visa-roller-i-yrkande v-model:selected-rows="selectedRows" :roller :rubrik :selectable></visa-roller-i-yrkande>
    </div>
    <div v-else>
        <redigera-roller-i-yrkande
            v-model="roller"
            v-model:selected-rows="selectedRows"
            :rubrik
            :selectable
        ></redigera-roller-i-yrkande>
    </div>
</template>
