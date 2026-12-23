<script setup lang="ts">
import { computed, ref } from "vue";
import { FFormModal, FSelectField, FStaticField } from "@fkui/vue";
import { upptagnaRoller, visaVarde } from "./model/individ";
import { type RollIYrkande, IDTYP_ETIKETT } from "./model/roll-i-yrkande";
import { YRKANDEROLL_ETIKETT } from "./model/yrkanderoll-typer";

const { value: koppling, kopplingar } = defineProps<{
    /** Kopplingen som ändras. */
    value: RollIYrkande;
    /** Befintliga kopplingar i yrkandet. Används för att stoppa dubbletter. */
    kopplingar: RollIYrkande[];
}>();
const emit = defineEmits<{
    close: [payload: { reason: string; data?: RollIYrkande }];
}>();

/* Bara rollen går att ändra. Id och nummer följer med oförändrade. */
const kopplingKopia = ref<RollIYrkande>({ ...koppling, individ: { ...koppling.individ } });

const rollValidering = computed(() => ({
    blacklist: {
        values: upptagnaRoller(kopplingar, koppling.individ, koppling.id),
        errorMessage: "Personen eller organisationen har redan den här rollen.",
    },
}));
</script>

<template>
    <f-form-modal :value="kopplingKopia" @close="(event) => emit('close', event)">
        <template #header> Ändra roll </template>
        <template #input-text-fields>
            <f-static-field data-test="individ-static">
                <template #label> {{ IDTYP_ETIKETT[koppling.individ.idTyp] }} </template>
                <template #default>
                    {{ visaVarde(koppling.individ) }}<template v-if="koppling.namn">, {{ koppling.namn }}</template>
                </template>
            </f-static-field>
            <f-select-field
                v-model="kopplingKopia.yrkanderoll"
                v-validation.required.blacklist="rollValidering"
                data-test="roll-select"
            >
                <template #label> Roll i yrkandet </template>
                <option v-for="(etikett, kod) in YRKANDEROLL_ETIKETT" :key="kod" :value="kod">{{ etikett }}</option>
            </f-select-field>
        </template>
    </f-form-modal>
</template>
