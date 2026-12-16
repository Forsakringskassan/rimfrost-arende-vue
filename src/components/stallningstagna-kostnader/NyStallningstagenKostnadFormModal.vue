<script setup lang="ts">
import { ref } from "vue";
import { FCurrencyTextField, FDatepickerField, FFormModal, FSelectField } from "@fkui/vue";
import { PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";
import { KOSTNADSTYP_ETIKETT } from "./model/stallningstagna-kostnadstyper";

const { datum } = defineProps<{ datum: string }>();
const emit = defineEmits<{
    close: [payload: { reason: string; data?: StallningstagenKostnad }];
}>();

/* Eget interface baserat på StallningstagenKostnad så att fälten renderas opopulerade. */
interface KostnadInputObjekt {
    bedomdIKostnadTyp?: string;
    bedomdKostnadBelopp?: number;
    bedomdKostnadFrom?: string;
    bedomdkostnadTom?: string;
    periodisering?: string;
    bedomdKostnadDatum: string;
}

const kostnad = ref<KostnadInputObjekt>({ bedomdKostnadDatum: datum });
</script>

<template>
    <f-form-modal :value="kostnad" @close="(event) => emit('close', event)">
        <template #header> Lägg till kostnad </template>
        <template #input-text-fields>
            <f-select-field v-model="kostnad.bedomdIKostnadTyp" v-validation.required>
                <template #label> Kostnadstyp </template>
                <option value="boendekostnad">{{ KOSTNADSTYP_ETIKETT.boendekostnad }}</option>
                <option value="forsorjningskostnad">{{ KOSTNADSTYP_ETIKETT.forsorjningskostnad }}</option>
            </f-select-field>
            <f-currency-text-field v-model="kostnad.bedomdKostnadBelopp" v-validation.required>
                Belopp (kr)
            </f-currency-text-field>
            <f-datepicker-field v-model="kostnad.bedomdKostnadFrom" v-validation.required>
                Från och med
            </f-datepicker-field>
            <f-datepicker-field v-model="kostnad.bedomdkostnadTom"> Till och med (valfri)</f-datepicker-field>
            <f-select-field v-model="kostnad.periodisering" v-validation.required>
                <template #label> Periodisering </template>
                <option value="manad">{{ PERIODISERING_ETIKETT.manad }}</option>
                <option value="vecka">{{ PERIODISERING_ETIKETT.vecka }}</option>
                <option value="dag">{{ PERIODISERING_ETIKETT.dag }}</option>
                <option value="engangs">{{ PERIODISERING_ETIKETT.engangs }}</option>
            </f-select-field>
        </template>
    </f-form-modal>
</template>
